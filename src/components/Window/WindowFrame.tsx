import type { ReactNode } from 'react'
import { Copy, Minus, Square, X } from 'lucide-react'
import { AppIcon } from '@/components/AppIcon/AppIcon'
import { getAppConfig } from '@/config/apps'
import { useWindowStore } from '@/store/windowStore'
import type { WindowState } from '@/types/os'
import { cn } from '@/utils/cn'
import { useWindowDrag } from './useWindowDrag'

interface WindowFrameProps {
  windowState: WindowState
  children: ReactNode
}

const controlButtonClass =
  'flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[#484849] transition-colors'

/**
 * 应用窗口容器：标题栏（44px，对齐 Figma 窗口草案）+ 应用内容区。
 * TODO(design): 设计稿仅提供居中窗口草案（900×650），标题栏与窗口控件视觉为占位实现，待 Window 视觉规范后替换。
 */
export function WindowFrame({ windowState, children }: WindowFrameProps) {
  const { id, appId, title, x, y, width, height, zIndex, status } = windowState
  const activeWindowId = useWindowStore((state) => state.activeWindowId)
  const focusWindow = useWindowStore((state) => state.focusWindow)
  const closeWindow = useWindowStore((state) => state.closeWindow)
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow)
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize)

  const app = getAppConfig(appId)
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
      {/* 标题栏 */}
      <header
        className={cn(
          'flex h-11 shrink-0 items-center gap-2 border-b border-[#f4f4f7] bg-[#f9f9f9]/90 px-3 backdrop-blur',
          maximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing',
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => toggleMaximize(id)}
      >
        {app && (
          <AppIcon icon={app.icon} src={app.iconSrc} background={app.iconBackground} size={20} />
        )}
        <span className="truncate font-inter text-[13px] font-semibold leading-[15.73px] text-[#161616]">
          {title}
        </span>

        <div
          className="ml-auto flex items-center gap-1"
          onPointerDown={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            title="最小化"
            aria-label="最小化"
            onClick={() => minimizeWindow(id)}
            className={cn(controlButtonClass, 'hover:bg-black/5')}
          >
            <Minus size={14} strokeWidth={2} />
          </button>
          <button
            type="button"
            title={maximized ? '还原' : '最大化'}
            aria-label={maximized ? '还原' : '最大化'}
            onClick={() => toggleMaximize(id)}
            className={cn(controlButtonClass, 'hover:bg-black/5')}
          >
            {maximized ? <Copy size={12} strokeWidth={2} /> : <Square size={12} strokeWidth={2} />}
          </button>
          <button
            type="button"
            title="关闭"
            aria-label="关闭"
            onClick={() => closeWindow(id)}
            className={cn(controlButtonClass, 'hover:bg-[#F22A1F] hover:text-white')}
          >
            <X size={14} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* 应用内容 */}
      <div className="min-h-0 flex-1 overflow-hidden bg-white">{children}</div>
    </section>
  )
}
