import brandLogo from '@/assets/brand-logo.png'
import { deviceInfo, poweredByText } from '@/mock/apps'

const statusTextClass =
  'font-inter whitespace-nowrap text-[12px] font-medium leading-[19.2px] text-white/90 opacity-80'
const dividerClass = 'h-3 w-px bg-white/25'

/**
 * 底部信息栏（Figma：Group 2117131142，1440×32）：
 * - 左侧：品牌 Logo + "System Powered  By GEAK OS"
 * - 居中：设备状态胶囊（设备名 / IP / 网络状态）
 * 运行中应用切换由顶部状态栏 Tab 区承担，本栏按设计稿保持设备状态展示。
 * TODO(api): 设备信息当前来自 mock，后续接入设备状态接口。
 */
export function Dock() {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-40 flex h-8 items-center bg-[rgba(22,22,22,0.05)] px-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] backdrop-blur-[80px]">
      <div className="flex items-center gap-1.5">
        <img
          src={brandLogo}
          alt="天钡"
          draggable={false}
          className="h-6 w-[60px] object-contain opacity-70"
        />
        <span className="font-inter text-[12px] font-medium leading-[19.2px] text-white/90 opacity-70">
          ·
        </span>
        <span className="font-inter whitespace-nowrap text-[12px] font-medium leading-[19.2px] text-white/90 opacity-70">
          {poweredByText}
        </span>
      </div>

      <div className="absolute left-1/2 top-0 hidden h-8 -translate-x-1/2 items-center gap-2.5 bg-[rgba(255,255,255,0.1)] pb-[5px] pl-4 pr-[18px] pt-[7px] backdrop-blur-[80px] min-[1000px]:flex">
        <div className="flex h-5 items-center gap-2">
          <span className={statusTextClass}>{deviceInfo.name}</span>
          <span className={dividerClass} />
          <span className={statusTextClass}>{deviceInfo.ip}</span>
          <span className={dividerClass} />
          <span className={statusTextClass}>{deviceInfo.network}</span>
        </div>
      </div>
    </footer>
  )
}
