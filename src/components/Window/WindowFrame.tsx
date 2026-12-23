import type { ReactNode } from 'react'
import { useWindowStore } from '@/store/windowStore'
import type { WindowState } from '@/types/os'
import { cn } from '@/utils/cn'
import { useWindowDrag } from './useWindowDrag'

interface WindowFrameProps {
  windowState: WindowState
  children: ReactNode
}

const trafficLightClass =
  'h-3 w-3 cursor-pointer rounded-full border-[0.5px] border-black/10 transition-[filter] hover:brightness-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a84ff]'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
const modKey = isMac ? '⌘' : 'Ctrl'

/**
 * 应用窗口容器：标题栏（40px，基于 Figma 4357:8222 等比缩小）+ 应用内容区。
 * 标题栏：白色背景，左侧 macOS 风格交通灯按钮，标题居中。
 */
export function WindowFrame({ windowState, children }: WindowFrameProps) {
  const { id, title, x, y, width, height, zIndex, status } = windowState
  const activeWindowId = useWindowStore((state) => state.activeWindowId)
  const focusWindow = useWindowStore((state) => state.focusWindow)
  const closeWindow = useWindowStore((state) => state.closeWindow)
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow)
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize)

  const maximized = status === 'maximized'
  const active = activeWindowId === id

  const { frameRef, handlePointerDown, handlePointerMove, handlePointerUp } = useWindowDrag(
    windowState,
    maximized,
  )

  return (
    <section
      ref={frameRef}
      aria-label={title}
      className={cn(
        'pointer-events-auto absolute flex flex-col overflow-hidden bg-white',
        maximized ? 'inset-0 rounded-none' : 'rounded-[14px]',
        active
          ? 'shadow-[0_24px_64px_rgba(9,9,12,0.28),0_0_0_1px_rgba(255,255,255,0.35)]'
          : 'shadow-[0_12px_40px_rgba(9,9,12,0.2),0_0_0_1px_rgba(255,255,255,0.25)]',
      )}
      style={
        maximized
          ? { zIndex }
          : { left: x, top: y, width, height, zIndex }
      }
      onPointerDown={() => {
        if (!active) focusWindow(id)
      }}
    >
      {/* 标题栏（基于 Figma 4357:8222 等比缩小：白色 40px，交通灯左置，标题居中） */}
      <header
        className={cn(
          'relative flex h-10 shrink-0 items-center bg-white px-3',
          maximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing',
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => toggleMaximize(id)}
      >
        <div
          className="flex items-center gap-2"
          onPointerDown={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            title={`关闭 (${modKey}+W)`}
            aria-label={`关闭 (${modKey}+W)`}
            onClick={() => closeWindow(id)}
            className={cn(trafficLightClass, 'bg-[#FF736A]')}
          />
          <button
            type="button"
            title={`最小化 (${modKey}+M)`}
            aria-label={`最小化 (${modKey}+M)`}
            onClick={() => minimizeWindow(id)}
            className={cn(trafficLightClass, 'bg-[#FEBC2E]')}
          />
          <button
            type="button"
            title={`${maximized ? '还原' : '最大化'} (${modKey}+Shift+F)`}
            aria-label={`${maximized ? '还原' : '最大化'} (${modKey}+Shift+F)`}
            onClick={() => toggleMaximize(id)}
            className={cn(trafficLightClass, 'bg-[#19C332]')}
          />
        </div>

        <span className="pointer-events-none absolute left-1/2 top-1/2 max-w-[60%] -translate-x-1/2 -translate-y-1/2 truncate text-[15px] font-semibold leading-5 text-[#4C4C4C]">
          {title}
        </span>
      </header>

      {/* 应用内容 */}
      <div className="min-h-0 flex-1 overflow-hidden bg-white">{children}</div>
    </section>
  )
}
