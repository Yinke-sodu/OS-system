import albumIcon from '@/assets/apps/album.webp'
import fileManagerIcon from '@/assets/apps/file-manager.webp'
import mobileDesignSpecIcon from '@/assets/apps/mobile-design-spec.webp'
import veaMaterialIcon from '@/assets/apps/vea-material.webp'
import yinkeAiIcon from '@/assets/apps/yinke-ai.webp'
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
    externalUrl: 'https://37noaoll79dhjluxo5i.traesite.cn/',
    description: '文件管理',
    window: {
      width: 900,
      height: 650,
      minWidth: 640,
      minHeight: 420,
    },
    showOnDesktop: true,
  },
  {
    id: 'yinke-ai',
    name: 'Yinke AI',
    icon: 'sparkles',
    iconSrc: yinkeAiIcon,
    iconBackground: 'linear-gradient(135deg, #8B7CFF 0%, #5B4BFF 100%)',
    description: 'Yinke AI',
    externalUrl: 'https://37r9c7w0ygw0hofquml.traesite.cn/',
    window: {
      width: 900,
      height: 650,
      minWidth: 640,
      minHeight: 420,
    },
    showOnDesktop: true,
  },
  {
    id: 'album',
    name: '相册',
    icon: 'image',
    iconSrc: albumIcon,
    description: '相册',
    externalUrl: 'https://37p466j5gbv2f4s2i4p.traesite.cn/',
    window: {
      width: 900,
      height: 650,
      minWidth: 640,
      minHeight: 420,
    },
    showOnDesktop: true,
  },
  {
    id: 'vea-material',
    name: 'VEA 智能素材',
    icon: 'sparkles',
    iconSrc: veaMaterialIcon,
    description: 'VEA 智能素材工作台',
    externalUrl: 'https://37rpbaz3a4bgirj64e4.traesite.cn/',
    window: {
      width: 900,
      height: 650,
      minWidth: 640,
      minHeight: 420,
    },
    showOnDesktop: true,
  },
  {
    id: 'mobile-design-spec',
    name: '移动端设计规范',
    icon: 'smartphone',
    iconSrc: mobileDesignSpecIcon,
    description: '移动端设计规范',
    externalUrl: 'https://37p1qtw5ic7r832pi6o.traesite.cn/',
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
