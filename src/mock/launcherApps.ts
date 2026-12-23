import albumIcon from '@/assets/apps/album.webp'
import fileManagerIcon from '@/assets/apps/file-manager.webp'
import appCenterIcon from '@/assets/launcher/app-center.webp'
import backupIcon from '@/assets/launcher/backup.webp'
import downloadsIcon from '@/assets/launcher/downloads.webp'
import externalStorageIcon from '@/assets/launcher/external-storage.webp'
import favoritesIcon from '@/assets/launcher/favorites.webp'
import fileDedupeIcon from '@/assets/launcher/file-dedupe.webp'
import linkShareIcon from '@/assets/launcher/link-share.webp'
import mediaCenterIcon from '@/assets/launcher/media-center.webp'
import messagesLogsIcon from '@/assets/launcher/messages-logs.webp'
import networkServicesIcon from '@/assets/launcher/network-services.webp'
import onboardingIcon from '@/assets/launcher/onboarding.webp'
import recycleBinIcon from '@/assets/launcher/recycle-bin.webp'
import remoteMountIcon from '@/assets/launcher/remote-mount.webp'
import runtimeStatusIcon from '@/assets/launcher/runtime-status.webp'
import settingsIcon from '@/assets/launcher/settings.webp'
import sharingCenterIcon from '@/assets/launcher/sharing-center.webp'
import taskCenterIcon from '@/assets/launcher/task-center.webp'
import timeMachineIcon from '@/assets/launcher/time-machine.webp'
import userManagementIcon from '@/assets/launcher/user-management.webp'
import type { LauncherApp } from '@/types/os'

/**
 * 应用启动器网格（Figma 4359:13178，顺序与设计稿一致，7 列 × 3 行）。
 * 已接入的应用通过 appId 关联 windowStore；其余保持设计稿占位，暂不触发打开。
 */
export const LAUNCHER_APPS: LauncherApp[] = [
  { id: 'onboarding', name: '新手引导', icon: onboardingIcon },
  { id: 'file-manager', name: '文件管理', icon: fileManagerIcon, appId: 'file-manager' },
  { id: 'album', name: '相册', icon: albumIcon, appId: 'album' },
  { id: 'media-center', name: '影视中心', icon: mediaCenterIcon },
  { id: 'app-center', name: '应用中心', icon: appCenterIcon },
  { id: 'settings', name: '设置', icon: settingsIcon },
  { id: 'time-machine', name: '时间机器', icon: timeMachineIcon },
  { id: 'link-share', name: '外链分享', icon: linkShareIcon },
  { id: 'runtime-status', name: '运行状态', icon: runtimeStatusIcon },
  { id: 'file-dedupe', name: '文件去重', icon: fileDedupeIcon },
  { id: 'external-storage', name: '外部存储', icon: externalStorageIcon },
  { id: 'recycle-bin', name: '回收站', icon: recycleBinIcon },
  { id: 'task-center', name: '任务中心', icon: taskCenterIcon },
  { id: 'messages-logs', name: '消息与日志', icon: messagesLogsIcon },
  { id: 'remote-mount', name: '远程挂载', icon: remoteMountIcon },
  { id: 'backup', name: '备份', icon: backupIcon },
  { id: 'sharing-center', name: '共享中心', icon: sharingCenterIcon },
  { id: 'favorites', name: '收藏', icon: favoritesIcon },
  { id: 'downloads', name: '下载', icon: downloadsIcon },
  { id: 'network-services', name: '网络服务', icon: networkServicesIcon },
  { id: 'user-management', name: '用户管理', icon: userManagementIcon },
]
