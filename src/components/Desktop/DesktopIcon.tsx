import { AppIcon } from '@/components/AppIcon/AppIcon'
import type { AppManifest } from '@/types/os'

interface DesktopIconProps {
  app: AppManifest
  onOpen: (appId: string) => void
}

/**
 * 桌面应用图标：130×130 单元，52×52 图标 + 12px 间距 + 12px 标签。
 * 位置与间距遵循 Figma 桌面图标网格（列优先，每列 6 个）。
 */
export function DesktopIcon({ app, onOpen }: DesktopIconProps) {
  return (
    <button
      type="button"
      title={`打开 ${app.name}`}
      onClick={() => onOpen(app.id)}
      className="flex h-[130px] w-[130px] cursor-pointer flex-col items-center justify-center rounded-2xl outline-none transition-colors hover:bg-white/10 focus-visible:bg-white/10"
    >
      <span className="flex flex-col items-center gap-3">
        <AppIcon icon={app.icon} src={app.iconSrc} background={app.iconBackground} />
        <span className="w-20 truncate text-center text-[12px] font-medium leading-[15.912px] tracking-[0.19px] text-[#F9F9F9]">
          {app.name}
        </span>
      </span>
    </button>
  )
}
