import { APP_CONFIGS } from '@/config/apps'
import { desktopAppIds } from '@/mock/apps'
import type { AppManifest } from '@/types/os'

/**
 * 应用数据服务：当前直接返回本地 mock 数据。
 * TODO(api): 后端接口就绪后，用真实 API 请求替换此实现，保持函数签名不变。
 */
export async function fetchDesktopApps(): Promise<AppManifest[]> {
  return desktopAppIds
    .map((id) => APP_CONFIGS.find((app) => app.id === id))
    .filter((app): app is AppManifest => Boolean(app && app.showOnDesktop))
}
