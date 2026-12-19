import fileManagerIcon from '@/assets/apps/file-manager.webp'
import type { AppManifest } from '@/types/os'

/**
 * 应用统一配置：新增 App 时在此登记元数据，并在 src/apps/index.ts 注册入口组件。
 */
export const APP_CONFIGS: AppManifest[] = [
  {
    id: 'file-manager',
    name: '文件管理',
    icon: 'folder',
    iconSrc: fileManagerIcon,
    description: '文件管理',
    window: {
      width: 900,
      height: 650,
      minWidth: 640,
      minHeight: 420,
    },
    showOnDesktop: true,
  },
]

export function getAppConfig(appId: string): AppManifest | undefined {
  return APP_CONFIGS.find((app) => app.id === appId)
}
