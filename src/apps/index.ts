import type { ComponentType } from 'react'
import { FileManager } from './file-manager'

/**
 * 应用入口注册表：appId -> 入口组件。
 * 每个 App 独立成模块，窗口容器通过该注册表挂载对应页面。
 */
const APP_COMPONENTS: Record<string, ComponentType> = {
  'file-manager': FileManager,
}

export function getAppComponent(appId: string): ComponentType | undefined {
  return APP_COMPONENTS[appId]
}
