import { useEffect, useRef } from 'react'

interface DesktopContextMenuProps {
  x: number
  y: number
  onClose: () => void
  onRefresh: () => void
  onChangeWallpaper: () => void
}

const MENU_WIDTH = 160
const MENU_HEIGHT = 88
const VIEWPORT_MARGIN = 8

/**
 * 桌面右键菜单（Figma 3067:5468）：
 * - 160×88，圆角 12，白色 70% 背景 + 24px 背景模糊 + 投影
 * - 每项 152×40，圆角 8，图标 20 + 14px 文字，悬浮/聚焦白底
 */
export function DesktopContextMenu({
  x,
  y,
  onClose,
  onRefresh,
  onChangeWallpaper,
}: DesktopContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  const left = Math.min(
    Math.max(x, VIEWPORT_MARGIN),
    Math.max(VIEWPORT_MARGIN, window.innerWidth - MENU_WIDTH - VIEWPORT_MARGIN),
  )
  const top = Math.min(
    Math.max(y, VIEWPORT_MARGIN),
    Math.max(VIEWPORT_MARGIN, window.innerHeight - MENU_HEIGHT - VIEWPORT_MARGIN),
  )

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target instanceof Node ? event.target : null
      if (target && menuRef.current?.contains(target)) return
      onClose()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('blur', onClose)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('blur', onClose)
    }
  }, [onClose])

  const itemClass =
    'flex h-10 w-full cursor-pointer items-center rounded-[8px] px-3 text-left text-[14px] font-[330] leading-5 outline-none transition-colors hover:bg-white focus-visible:bg-white'

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="桌面菜单"
      className="fixed z-[60] flex w-[160px] flex-col rounded-[12px] bg-white/70 p-1 shadow-[0_12px_32px_rgba(26,33,39,0.22)] backdrop-blur-[24px]"
      style={{ left, top }}
      onContextMenu={(event) => event.preventDefault()}
    >
      <button
        type="button"
        role="menuitem"
        onClick={onRefresh}
        className={`${itemClass} text-[#181819]`}
      >
        <span>刷新</span>
      </button>
      <button
        type="button"
        role="menuitem"
        onClick={onChangeWallpaper}
        className={`${itemClass} text-[#06072D]`}
      >
        <span>更换壁纸</span>
      </button>
    </div>
  )
}
