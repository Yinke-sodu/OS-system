export type AppIconName = 'folder' | 'trash' | 'sparkles' | 'image' | 'smartphone'

export interface AppWindowConfig {
  width: number
  height: number
  minWidth: number
  minHeight: number
}

export interface AppManifest {
  id: string
  name: string
  icon: AppIconName
  /** 设计稿导出的应用图标图片；配置后优先使用图片，未配置时用 icon 的 Lucide 占位图形 */
  iconSrc?: string
  iconBackground?: string
  /** 外部应用地址：配置后在 OS 窗口内通过 iframe 加载该页面 */
  externalUrl?: string
  description?: string
  window: AppWindowConfig
  showOnDesktop: boolean
}

export type WindowStatus = 'normal' | 'minimized' | 'maximized'

export interface WindowState {
  id: string
  appId: string
  title: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  status: WindowStatus
}

/** 应用启动器中的条目（设计稿 4359:13178 的 21 个应用） */
export interface LauncherApp {
  id: string
  name: string
  icon: string
  /** 已接入 OS 的应用 id；未接入的占位应用不触发打开 */
  appId?: string
}
