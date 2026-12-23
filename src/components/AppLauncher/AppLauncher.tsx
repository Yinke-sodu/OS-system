import { useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { LAUNCHER_APPS } from '@/mock/launcherApps'
import { useWindowStore } from '@/store/windowStore'
import type { LauncherApp } from '@/types/os'

interface AppLauncherProps {
  onClose: () => void
}

/**
 * 全屏应用列表（Figma 3049:3894）：
 * - 全屏背景模糊：黑色 5% + blur 144px
 * - 顶部居中搜索框：592×48，圆角 12，白色 50% 描边 + 44px 背景模糊
 * - 应用网格：10 列 × 130px 单元，图标 52 圆角 13.74，标签 12px #FAFAFA
 * - 点击应用启动并关闭，点击空白处或按 Esc 关闭
 */
export function AppLauncher({ onClose }: AppLauncherProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const openApp = useWindowStore((state) => state.openApp)

  const apps = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return LAUNCHER_APPS
    return LAUNCHER_APPS.filter((app) => app.name.toLowerCase().includes(keyword))
  }, [query])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleLaunch = (app: LauncherApp) => {
    if (!app.appId) return
    openApp(app.appId)
    onClose()
  }

  return (
    <div
      data-app-launcher
      role="dialog"
      aria-label="全部应用"
      onPointerDown={(event) => {
        const target = event.target instanceof Element ? event.target : null
        if (target?.closest('button, input, [data-launcher-keep-open]')) return
        onClose()
      }}
      className="absolute inset-0 z-[35] overflow-y-auto bg-black/5 backdrop-blur-[144px]"
    >
      <div className="relative mx-auto h-full min-h-[720px] w-full max-w-[1440px]">
        {/* 搜索框（设计稿：592×48，居中，顶部 96） */}
        <div
          data-launcher-keep-open
          className="absolute left-1/2 top-[96px] flex h-12 w-[592px] max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-[12px] border border-white/50 px-3.5 backdrop-blur-[44px]"
        >
          <Search size={20} strokeWidth={1.8} className="shrink-0 text-white" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索文件"
            aria-label="搜索文件"
            className="min-w-0 flex-1 bg-transparent text-[14px] font-medium leading-5 text-white outline-none placeholder:font-medium placeholder:text-white/60"
          />
        </div>

        {/* 应用网格（设计稿：1300×650，10 列 × 5 行，单元 130×130） */}
        <div className="absolute left-1/2 top-[172px] -translate-x-1/2">
          <div className="grid w-[1300px] grid-cols-[repeat(10,130px)]">
            {apps.map((app) => (
              <button
                key={app.id}
                type="button"
                title={app.appId ? `打开 ${app.name}` : app.name}
                aria-disabled={app.appId ? undefined : true}
                onClick={() => handleLaunch(app)}
                className="group flex h-[130px] w-[130px] cursor-pointer flex-col items-center justify-center rounded-[24px] outline-none transition-colors hover:bg-white/20 focus-visible:bg-white/20"
              >
                <span className="flex flex-col items-center gap-3">
                  <img
                    src={app.icon}
                    alt=""
                    draggable={false}
                    className="h-[52px] w-[52px] rounded-[13.74px] object-contain transition-transform group-hover:scale-105"
                  />
                  <span className="w-20 truncate text-center text-[13px] font-medium leading-4 tracking-[0.19px] text-[#FAFAFA]">
                    {app.name}
                  </span>
                </span>
              </button>
            ))}
          </div>
          {apps.length === 0 && (
            <div className="pt-16 text-center text-[14px] leading-5 text-white/70">未找到相关应用</div>
          )}
        </div>
      </div>
    </div>
  )
}
