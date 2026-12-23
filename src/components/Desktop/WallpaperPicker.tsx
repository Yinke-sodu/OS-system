import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { WallpaperOption } from '@/mock/wallpapers'

interface WallpaperPickerProps {
  options: WallpaperOption[]
  selectedId: string
  onSelect: (id: string) => void
  onClose: () => void
}

/**
 * 更换壁纸弹窗：3×3 壁纸网格，点击立即应用并显示 2px 蓝色选中描边。
 */
export function WallpaperPicker({ options, selectedId, onSelect, onClose }: WallpaperPickerProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-6"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="更换壁纸"
        className="flex max-h-full w-[1212px] max-w-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_24px_80px_rgba(9,9,12,0.28)]"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className="relative flex h-9 shrink-0 items-center justify-center border-b border-[#f4f4f7] px-3">
          <span className="font-inter text-[15px] font-semibold leading-5 text-[#4C4C4C]">
            更换壁纸
          </span>
          <button
            type="button"
            title="关闭"
            aria-label="关闭"
            onClick={onClose}
            className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] text-[#484849] transition-colors hover:bg-black/5"
          >
            <X size={14} strokeWidth={2} />
          </button>
        </header>
        <div className="overflow-y-auto p-6">
          <div className="grid w-full grid-cols-3 gap-6">
            {options.map((option) => {
              const selected = option.id === selectedId
              return (
                <button
                  key={option.id}
                  type="button"
                  title={option.name}
                  aria-label={option.name}
                  aria-pressed={selected}
                  onClick={() => onSelect(option.id)}
                  className="relative aspect-[361.3/216] w-full cursor-pointer overflow-hidden rounded-[8px] bg-[#D9D9D9] outline-none transition-transform hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3379FF]"
                >
                  <img
                    src={option.src}
                    alt=""
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[8px] shadow-[inset_0_0_0_2px_#3379FF]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
