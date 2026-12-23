import { useEffect } from 'react'
import { getAppComponent } from '@/apps'
import { getAppConfig } from '@/config/apps'
import { useWindowStore } from '@/store/windowStore'
import { ExternalAppView } from './ExternalAppView'
import { WindowFrame } from './WindowFrame'

/**
 * 窗口层：位于顶部状态栏下方的桌面区域，渲染所有未最小化的应用窗口。
 * 同时监听当前激活窗口的常用快捷键：
 * - 关闭：Cmd/Ctrl + W
 * - 最小化：Cmd/Ctrl + M
 * - 最大化/还原：Cmd/Ctrl + Shift + F（macOS 亦支持 Ctrl + Cmd + F）
 */
export function WindowLayer() {
  const windows = useWindowStore((state) => state.windows)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const modifier = event.metaKey || event.ctrlKey
      if (!modifier || event.altKey) return
      const key = event.key.toLowerCase()
      const state = useWindowStore.getState()
      const activeWindowId = state.activeWindowId
      if (!activeWindowId) return

      if (key === 'w' && !event.shiftKey) {
        event.preventDefault()
        state.closeWindow(activeWindowId)
      } else if (key === 'm' && !event.shiftKey) {
        event.preventDefault()
        state.minimizeWindow(activeWindowId)
      } else if (key === 'f' && (event.shiftKey || (event.metaKey && event.ctrlKey))) {
        event.preventDefault()
        state.toggleMaximize(activeWindowId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-10 z-10 overflow-hidden">
      {windows.map((windowState) => {
        if (windowState.status === 'minimized') return null
        const app = getAppConfig(windowState.appId)
        const AppComponent = getAppComponent(windowState.appId)
        if (!app || (!app.externalUrl && !AppComponent)) return null
        return (
          <WindowFrame key={windowState.id} windowState={windowState}>
            {app.externalUrl ? (
              <ExternalAppView url={app.externalUrl} title={windowState.title} />
            ) : (
              AppComponent && <AppComponent />
            )}
          </WindowFrame>
        )
      })}
    </div>
  )
}
