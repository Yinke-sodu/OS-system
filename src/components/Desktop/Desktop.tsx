import { useEffect, useState } from 'react'
import wallpaper from '@/assets/wallpaper.webp'
import { fetchDesktopApps } from '@/services/appService'
import { useWindowStore } from '@/store/windowStore'
import type { AppManifest } from '@/types/os'
import { StatusBar } from './StatusBar'
import { Dock } from '@/components/Dock/Dock'
import { WindowLayer } from '@/components/Window/WindowLayer'
import { DesktopIcon } from './DesktopIcon'
import { DesktopRecycleBin } from './DesktopRecycleBin'

/**
 * OS 桌面主容器：壁纸层 + 顶部状态栏 + 桌面图标网格 + 窗口层 + 底部信息栏。
 * 视觉基准：Figma「OS Shell / 基本」1440×900（顶部 48，底部 32，图标网格 16/60 起步，130×130 单元）。
 */
export function Desktop() {
  const [apps, setApps] = useState<AppManifest[]>([])
  const openApp = useWindowStore((state) => state.openApp)

  useEffect(() => {
    let cancelled = false
    fetchDesktopApps().then((list) => {
      if (!cancelled) setApps(list)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#09090C] select-none">
      {/* 桌面壁纸 */}
      <img
        src={wallpaper}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* 桌面区域（顶部状态栏 48px 与底部信息栏 32px 之间） */}
      <div className="absolute inset-x-0 bottom-8 top-12 overflow-hidden">
        <div className="grid h-full grid-flow-col grid-rows-[repeat(6,130px)] auto-cols-[130px] content-start justify-start pl-4 pt-3">
          {apps.map((app) => (
            <DesktopIcon key={app.id} app={app} onOpen={openApp} />
          ))}
        </div>
        <DesktopRecycleBin />
      </div>

      <WindowLayer />
      <StatusBar />
      <Dock />
    </main>
  )
}
