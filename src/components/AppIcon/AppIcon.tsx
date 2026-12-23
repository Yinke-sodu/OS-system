import { Folder, Image, Smartphone, Sparkles, Trash2 } from 'lucide-react'
import type { AppIconName } from '@/types/os'
import { cn } from '@/utils/cn'

const ICONS: Record<AppIconName, typeof Folder> = {
  folder: Folder,
  trash: Trash2,
  sparkles: Sparkles,
  image: Image,
  smartphone: Smartphone,
}

interface AppIconProps {
  icon: AppIconName
  /** 设计稿应用图标图片，传入后优先展示图片 */
  src?: string
  background?: string
  size?: number
  className?: string
}

/**
 * 统一应用图标：优先使用设计稿导出的图标图片，缺失时用 Lucide 图形占位。
 * 尺寸遵循 Figma：桌面 52×52、圆角 13.74；顶部 Tab 20×20、圆角 4。
 */
export function AppIcon({ icon, src, background, size = 52, className }: AppIconProps) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        draggable={false}
        className={cn('shrink-0 object-contain', className)}
        style={{ width: size, height: size }}
      />
    )
  }

  const Icon = ICONS[icon]
  const glyphSize = Math.max(12, Math.round(size * 0.5))
  const radius = size <= 20 ? 4 : Math.round(size * 0.2641 * 100) / 100

  return (
    <span
      className={cn('flex shrink-0 items-center justify-center', className)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: background ?? 'rgba(255, 255, 255, 0.18)',
        boxShadow:
          icon === 'trash'
            ? 'none'
            : 'inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 2px 6px rgba(9, 9, 12, 0.18)',
      }}
    >
      <Icon
        size={icon === 'trash' ? Math.round(size * 0.86) : glyphSize}
        strokeWidth={icon === 'trash' ? 1.6 : 1.8}
        className={cn(
          'text-white',
          icon === 'trash' && 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]',
        )}
      />
    </span>
  )
}
