import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { useWindowStore } from '@/store/windowStore'
import type { WindowState } from '@/types/os'

const TITLE_BAR_HEIGHT = 44

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/**
 * 窗口拖拽：仅在顶部标题栏按下时触发，坐标约束在窗口层（桌面区域）内。
 * 最大化的窗口不响应拖拽。
 */
export function useWindowDrag(windowState: WindowState, disabled: boolean) {
  const moveWindow = useWindowStore((state) => state.moveWindow)
  const frameRef = useRef<HTMLElement>(null)
  const dragRef = useRef<{ pointerId: number; offsetX: number; offsetY: number } | null>(null)

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (disabled || event.button !== 0) return
    const frame = frameRef.current
    const parent = frame?.parentElement
    if (!frame || !parent) return
    const frameRect = frame.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - frameRect.left,
      offsetY: event.clientY - frameRect.top,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const frame = frameRef.current
    const parent = frame?.parentElement
    if (!frame || !parent) return
    const parentRect = parent.getBoundingClientRect()
    const maxX = Math.max(0, parent.clientWidth - frame.offsetWidth)
    const maxY = Math.max(0, parent.clientHeight - TITLE_BAR_HEIGHT)
    const nextX = clamp(event.clientX - parentRect.left - drag.offsetX, 0, maxX)
    const nextY = clamp(event.clientY - parentRect.top - drag.offsetY, 0, maxY)
    moveWindow(windowState.id, Math.round(nextX), Math.round(nextY))
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = null
  }

  return {
    frameRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  }
}
