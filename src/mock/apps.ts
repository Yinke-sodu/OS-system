import type { DeviceInfo } from '@/types/os'

/** 桌面图标展示顺序（对应 Figma 桌面图标网格，按列优先排布） */
export const desktopAppIds: string[] = ['file-manager', 'yinke-ai']

/** 底部信息栏设备状态（占位数据，TODO(api): 后续接入设备状态接口） */
export const deviceInfo: DeviceInfo = {
  name: 'test-GEAK184',
  ip: '192.168.18.184',
  network: '局域网在线',
}

export const poweredByText = 'System Powered  By GEAK OS'
