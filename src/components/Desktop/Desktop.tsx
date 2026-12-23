import { useCallback, useEffect, useState } from 'react'
import wallpaper from '@/assets/wallpaper.webp'
import { AppIcon } from '@/components/AppIcon/AppIcon'
import { AppLauncher } from '@/components/AppLauncher/AppLauncher'
import { Dock } from '@/components/Dock/Dock'
import { fetchDesktopApps } from '@/services/appService'
import { useWindowStore } from '@/store/windowStore'
import type { AppManifest } from '@/types/os'
import { StatusBar } from './StatusBar'
import { WindowLayer } from '@/components/Window/WindowLayer'

/**
 * OS 桌面主容器：壁纸层 + 顶部状态栏 + 窗口层 + 底部 Dock + 应用启动器弹窗。
 */
export function Desktop() {
  const [apps, setApps] = useState<AppManifest[]>([])
  const [launcherOpen, setLauncherOpen] = useState(false)
  const windows = useWindowStore((state) => state.windows)
  const openApp = useWindowStore((state) => state.openApp)
  const hasMaximizedWindow = windows.some((win) => win.status === 'maximized')
  const closeLauncher = useCallback(() => setLauncherOpen(false), [])
  const toggleLauncher = useCallback(() => setLauncherOpen((open) => !open), [])

  useEffect(() => {
    let cancelled = false
    fetchDesktopApps().then((list) => {
      if (!cancelled) setApps(list)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // 全屏应用启动器快捷键：Cmd/Ctrl + K 打开/关闭
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        setLauncherOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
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

      <WindowLayer />
      <StatusBar launcherOpen={launcherOpen} onToggleLauncher={toggleLauncher} />
      {launcherOpen && <AppLauncher onClose={closeLauncher} />}
      {!launcherOpen && !hasMaximizedWindow && (
        <Dock
          tiles={false}
          items={apps.map((app) => ({
            id: app.id,
            label: app.name,
            active: windows.some((win) => win.appId === app.id),
            icon: (
              <AppIcon
                icon={app.icon}
                src={app.iconSrc}
                background={app.iconBackground}
                size={44}
              />
            ),
            onClick: () => openApp(app.id),
          }))}
        />
      )}
    </main>
  )
}
