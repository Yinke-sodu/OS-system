import { ArrowUpDown, Bell, Layers, LayoutGrid, Monitor, User, X } from 'lucide-react'
import { AppIcon } from '@/components/AppIcon/AppIcon'
import { getAppConfig } from '@/config/apps'
import { useWindowStore } from '@/store/windowStore'

const iconButtonClass =
  'flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] text-[#F5F5F5] transition-colors hover:bg-white/10'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
const modKey = isMac ? '⌘' : 'Ctrl'

interface StatusBarProps {
  launcherOpen: boolean
  onToggleLauncher: () => void
}

/**
 * 顶部状态栏（Figma：StatusBar-Dark，原 1440×48，现压缩为 40px 高）：
 * - 左侧：显示桌面、应用启动器、分隔线、运行中应用 Tab（任务栏切换）
 * - 右侧：传输 / 后台任务 / 消息 / 用户 占位入口
 * TODO(design): 右侧功能入口暂无业务逻辑，仅还原视觉占位。
 */
export function StatusBar({ launcherOpen, onToggleLauncher }: StatusBarProps) {
  const windows = useWindowStore((state) => state.windows)
  const activeWindowId = useWindowStore((state) => state.activeWindowId)
  const focusWindow = useWindowStore((state) => state.focusWindow)
  const closeWindow = useWindowStore((state) => state.closeWindow)
  const minimizeAllWindows = useWindowStore((state) => state.minimizeAllWindows)

  return (
    <header className="absolute inset-x-0 top-0 z-40 flex h-10 items-center justify-between bg-[rgba(22,22,22,0.1)] px-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] backdrop-blur-[80px]">
      {/* 左侧 */}
      <div className="flex h-10 items-center gap-1">
        <button
          type="button"
          title="显示桌面"
          aria-label="显示桌面"
          onClick={minimizeAllWindows}
          className={iconButtonClass}
        >
          <Monitor size={20} strokeWidth={1.67} />
        </button>
        <button
          type="button"
          title={`应用启动器 (${modKey}+K)`}
          aria-label="应用启动器"
          aria-haspopup="dialog"
          aria-expanded={launcherOpen}
          data-app-launcher-trigger
          onClick={onToggleLauncher}
          className={`${iconButtonClass}${launcherOpen ? ' bg-white/10' : ''}`}
        >
          <LayoutGrid size={20} strokeWidth={1.67} />
        </button>

        {windows.length > 0 && (
          <div className="ml-1 flex items-center gap-2">
            <span className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              {windows.map((win) => {
                const app = getAppConfig(win.appId)
                const active = win.id === activeWindowId && win.status !== 'minimized'
                return (
                  <div
                    key={win.id}
                    className={
                      active
                        ? 'group flex h-8 items-center rounded-[10px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.078)]'
                        : 'group flex h-8 items-center rounded-[10px] border border-transparent opacity-70 transition-colors hover:bg-white/5 hover:opacity-100'
                    }
                  >
                    <button
                      type="button"
                      title={win.title}
                      onClick={() => focusWindow(win.id)}
                      className="flex h-full cursor-pointer items-center gap-2 py-1.5 pl-3 pr-3 transition-[padding-right] duration-200 ease-out group-hover:pr-0 group-focus-within:pr-0"
                    >
                      {app && (
                        <AppIcon
                          icon={app.icon}
                          src={app.iconSrc}
                          background={app.iconBackground}
                          size={20}
                        />
                      )}
                      <span className="max-w-36 truncate font-inter text-[13px] font-semibold leading-[15.73px] text-[#F5F5F5]">
                        {win.title}
                      </span>
                    </button>
                    {/* 关闭按钮：宽度 0 → 36px 展开，ease-out（先快后慢）配合淡入 */}
                    <div className="flex w-0 shrink-0 items-center overflow-hidden opacity-0 transition-[width,opacity] duration-200 ease-out group-hover:w-9 group-hover:opacity-100 group-focus-within:w-9 group-focus-within:opacity-100">
                      <button
                        type="button"
                        title="关闭"
                        aria-label={`关闭 ${win.title}`}
                        onClick={() => closeWindow(win.id)}
                        className="ml-2 mr-3 flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F5F5F5] outline-none focus-visible:outline-2 focus-visible:outline-[#0a84ff]"
                      >
                        <X size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 右侧 */}
      <div className="flex h-10 items-center gap-1">
        <button type="button" title="传输" aria-label="传输" className={iconButtonClass}>
          <ArrowUpDown size={20} strokeWidth={1.67} />
        </button>
        <button type="button" title="后台任务" aria-label="后台任务" className={iconButtonClass}>
          <Layers size={20} strokeWidth={1.67} />
        </button>
        <button
          type="button"
          title="消息"
          aria-label="消息"
          className={`relative ${iconButtonClass}`}
        >
          <Bell size={20} strokeWidth={1.67} />
          <span className="absolute right-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-[#F22A1F]" />
        </button>
        <button type="button" title="用户" aria-label="用户" className={iconButtonClass}>
          <User size={20} strokeWidth={1.67} />
        </button>
      </div>
    </header>
  )
}
