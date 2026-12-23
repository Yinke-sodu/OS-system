import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import './Dock.css'

const EDGE = 12
const HOP = 0.4
const HOP_TIME = 0.38

export interface DockItem {
  id: string
  label: string
  icon: ReactNode
  /** 应用是否正在运行（显示底部指示点） */
  active?: boolean
  onClick?: () => void
}

interface DockSpring {
  mass: number
  stiffness: number
  damping: number
}

interface DockProps {
  items: DockItem[]
  baseItemSize?: number
  magnification?: number
  distance?: number
  panelHeight?: number
  gap?: number
  roundness?: number
  spring?: DockSpring
  bounce?: boolean
  tiles?: boolean
  showLabels?: boolean
  showIndicators?: boolean
  className?: string
  style?: CSSProperties
}

interface MotionState {
  size: number
  velocity: number
  lift: number
  rise: number
  launch: number
  gravity: number
  hopping: boolean
  drawn: string
  node: HTMLButtonElement | null
}

interface DockSettings {
  items: DockItem[]
  base: number
  peak: number
  gap: number
  distance: number
  mass: number
  stiffness: number
  damping: number
  bounce: boolean
}

type DockStyle = CSSProperties & {
  '--dock-base': string
  '--dock-thickness': string
  '--dock-gap': string
  '--dock-pad': string
  '--dock-reach': string
  '--dock-round': number
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max))

const DEFAULT_SPRING: DockSpring = { mass: 0.1, stiffness: 150, damping: 12 }

/**
 * 底部 Dock：macOS 风格悬浮坞，支持鼠标靠近放大（弹簧）、点击回弹、运行态指示点与悬浮名称。
 * 交互与样式参考提供的 Dock 组件，保留核心动效并适配项目 TypeScript 与 App 模型。
 */
export function Dock({
  items,
  baseItemSize = 50,
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  gap = 10,
  roundness = 0.5,
  spring = DEFAULT_SPRING,
  bounce = true,
  tiles = true,
  showLabels = true,
  showIndicators = true,
  className,
  style,
}: DockProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const wakeRef = useRef<(() => void) | null>(null)
  const actionsRef = useRef<{ hop: (index: number) => void; focus: (index: number) => void } | null>(
    null,
  )
  const [fit, setFit] = useState(1)

  const rawBase = Math.max(16, baseItemSize)
  const rawPeak = Math.max(rawBase, magnification)
  const rawThickness = Math.max(rawBase, panelHeight)
  const rawGap = Math.max(0, gap)
  const length =
    items.length * rawBase + rawGap * Math.max(0, items.length - 1) + rawThickness - rawBase

  const base = rawBase * fit
  const peak = rawPeak * fit
  const thickness = rawThickness * fit

  const settings: DockSettings = {
    items,
    base,
    peak,
    gap: rawGap * fit,
    distance: Math.max(1, distance) * fit,
    mass: Math.max(0.01, spring?.mass ?? 0.1),
    stiffness: Math.max(1, spring?.stiffness ?? 150),
    damping: Math.max(0, spring?.damping ?? 12),
    bounce,
  }
  const settingsRef = useRef(settings)

  useLayoutEffect(() => {
    settingsRef.current = settings
  })

  useEffect(() => {
    wakeRef.current?.()
  })

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const host = root.offsetParent ?? document.documentElement
    const measure = () => {
      const room = host.clientWidth - EDGE * 2
      const next = length > 0 ? Math.min(1, Math.max(0.4, room / length)) : 1
      setFit(Math.round(next * 1000) / 1000)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    return () => observer.disconnect()
  }, [length, rawPeak, rawBase])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const motion = new Map<number, MotionState>()
    const pointer = { x: 0, y: 0, inside: false }
    let focused = -1
    let lastBase = settingsRef.current.base
    let raf = 0
    let last = 0
    let alive = true

    const entry = (index: number) => {
      let state = motion.get(index)
      if (!state) {
        state = {
          size: settingsRef.current.base,
          velocity: 0,
          lift: 0,
          rise: 0,
          launch: 0,
          gravity: 0,
          hopping: false,
          drawn: '',
          node: null,
        }
        motion.set(index, state)
      }
      return state
    }

    const tick = (now: number) => {
      raf = 0
      if (!alive) return
      const s = settingsRef.current
      const dt = Math.min(1 / 30, Math.max(0.001, (now - last) / 1000))
      last = now
      if (s.base !== lastBase) {
        const ratio = s.base / lastBase
        motion.forEach((state) => {
          state.size *= ratio
          state.velocity *= ratio
        })
        lastBase = s.base
      }
      const rect = root.getBoundingClientRect()
      const center = rect.left + rect.width / 2
      // 与提供的 Dock 组件一致：按基础尺寸计算每个图标中心点
      const total = s.base * s.items.length + s.gap * Math.max(0, s.items.length - 1)
      let cursor = -total / 2
      const rest = s.items.map(() => {
        const middle = cursor + s.base / 2
        cursor += s.base + s.gap
        return middle
      })
      let focus: number | null = null
      if (pointer.inside) focus = pointer.x - center
      else if (rest[focused] !== undefined) focus = rest[focused]

      const steps = Math.max(1, Math.ceil(dt * 240))
      const h = dt / steps
      const k = s.stiffness / s.mass
      const c = s.damping / s.mass
      let moving = false

      s.items.forEach((_item, index) => {
        const node = itemRefs.current[index]
        if (!node) return
        const state = entry(index)
        const reach = focus === null ? 1 : Math.abs(focus - rest[index]) / s.distance
        const target = s.base + (s.peak - s.base) * (reach < 1 ? Math.cos((reach * Math.PI) / 2) ** 2 : 0)
        if (reduce) {
          state.size = target
          state.velocity = 0
        } else {
          for (let i = 0; i < steps; i++) {
            state.velocity = (state.velocity + h * k * (target - state.size)) / (1 + h * c + h * h * k)
            state.size += state.velocity * h
            if (!state.hopping) continue
            state.rise -= state.gravity * h
            state.lift += state.rise * h
            if (state.lift > 0) continue
            state.lift = 0
            state.rise *= -0.36
            if (state.rise < state.launch * 0.2) {
              state.rise = 0
              state.hopping = false
              node.removeAttribute('data-hop')
            }
          }
        }
        if (Math.abs(state.velocity) < 0.01 && Math.abs(target - state.size) < 0.01) {
          state.size = target
          state.velocity = 0
        } else {
          moving = true
        }
        if (state.hopping) moving = true
        const size = Math.max(1, state.size)
        const drawn = `${size.toFixed(2)} ${state.lift.toFixed(2)}`
        if (drawn === state.drawn && node === state.node) return
        state.drawn = drawn
        state.node = node
        const lift = -state.lift
        const tile = node.firstElementChild as HTMLElement | null
        node.style.width = `${size}px`
        node.style.height = `${size}px`
        if (tile) tile.style.transform = `translate(0, ${lift}px) scale(${size / s.base})`
      })

      if (moving) raf = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (raf || !alive) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }

    wakeRef.current = wake
    actionsRef.current = {
      hop: (index) => {
        const node = itemRefs.current[index]
        if (reduce || !settingsRef.current.bounce || !node) return
        const state = entry(index)
        if (state.hopping) return
        const height = state.size * HOP
        state.gravity = (8 * height) / (HOP_TIME * HOP_TIME)
        state.launch = (state.gravity * HOP_TIME) / 2
        state.rise = state.launch
        state.hopping = true
        node.setAttribute('data-hop', '')
        wake()
      },
      focus: (index) => {
        focused = index
        wake()
      },
    }

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.inside = true
      wake()
    }
    const onLeave = () => {
      pointer.inside = false
      wake()
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointercancel', onLeave)
    wake()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointercancel', onLeave)
      wakeRef.current = null
      actionsRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onItemKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const order = items.map((_, i) => i)
    const at = order.indexOf(index)
    let next: number | undefined
    if (event.key === 'ArrowLeft') next = order[(at - 1 + order.length) % order.length]
    else if (event.key === 'ArrowRight') next = order[(at + 1) % order.length]
    else if (event.key === 'Home') next = order[0]
    else if (event.key === 'End') next = order[order.length - 1]
    if (next === undefined) return
    event.preventDefault()
    itemRefs.current[next]?.focus()
  }

  const dockStyle: DockStyle = {
    ...style,
    '--dock-base': `${base}px`,
    '--dock-thickness': `${thickness}px`,
    '--dock-gap': `${rawGap * fit}px`,
    '--dock-pad': `${(thickness - base) / 2}px`,
    '--dock-reach': `${peak - base}px`,
    '--dock-round': clamp(roundness, 0, 1),
  }

  return (
    <div
      ref={rootRef}
      className={cn('dock', !tiles && 'dock--bare', className)}
      role="toolbar"
      aria-label="Dock"
      style={dockStyle}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          ref={(node) => {
            itemRefs.current[index] = node
          }}
          type="button"
          className="dock-item"
          aria-label={item.label}
          onClick={() => {
            actionsRef.current?.hop(index)
            item.onClick?.()
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) actionsRef.current?.focus(index)
          }}
          onBlur={() => actionsRef.current?.focus(-1)}
          onKeyDown={(event) => onItemKeyDown(event, index)}
        >
          <span className="dock-tile">
            <span className="dock-face">{item.icon}</span>
          </span>
          {showIndicators && item.active ? <span className="dock-dot" aria-hidden="true" /> : null}
          {showLabels ? (
            <span className="dock-label" aria-hidden="true">
              {item.label}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  )
}
