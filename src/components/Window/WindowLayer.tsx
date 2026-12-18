import { getAppComponent } from '@/apps'
import { useWindowStore } from '@/store/windowStore'
import { WindowFrame } from './WindowFrame'

/**
 * 窗口层：位于顶部状态栏与底部信息栏之间的桌面区域，渲染所有未最小化的应用窗口。
 */
export function WindowLayer() {
  const windows = useWindowStore((state) => state.windows)

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-8 top-12 z-10 overflow-hidden">
      {windows.map((windowState) => {
        if (windowState.status === 'minimized') return null
        const AppComponent = getAppComponent(windowState.appId)
        if (!AppComponent) return null
        return (
          <WindowFrame key={windowState.id} windowState={windowState}>
            <AppComponent />
          </WindowFrame>
        )
      })}
    </div>
  )
}
