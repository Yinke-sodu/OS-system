import { Trash2 } from 'lucide-react'

/**
 * 桌面右下角回收站（按 Figma 固定在桌面区域右下角，130×130）。
 * TODO(app): 回收站暂未接入应用逻辑，仅还原视觉占位。
 */
export function DesktopRecycleBin() {
  return (
    <div
      title="回收站"
      className="absolute bottom-0 right-0 flex h-[130px] w-[130px] flex-col items-center justify-center gap-3"
    >
      <span className="flex h-16 w-16 items-center justify-center">
        <Trash2
          size={50}
          strokeWidth={1.5}
          className="text-white/95 drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]"
        />
      </span>
      <span className="w-20 text-center text-[12px] font-medium leading-[15.912px] tracking-[0.19px] text-white">
        回收站
      </span>
    </div>
  )
}
