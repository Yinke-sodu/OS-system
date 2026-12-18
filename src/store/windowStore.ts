import { create } from 'zustand'
import { getAppConfig } from '@/config/apps'
import type { WindowState } from '@/types/os'

export const TOP_BAR_HEIGHT = 48
export const BOTTOM_BAR_HEIGHT = 32

interface WindowStore {
  windows: WindowState[]
  activeWindowId: string | null
  nextZIndex: number
  openApp: (appId: string) => void
  closeWindow: (windowId: string) => void
  focusWindow: (windowId: string) => void
  minimizeWindow: (windowId: string) => void
  minimizeAllWindows: () => void
  toggleMaximize: (windowId: string) => void
  moveWindow: (windowId: string, x: number, y: number) => void
}

let windowSeq = 0

function getTopWindowId(windows: WindowState[]): string | null {
  let top: WindowState | null = null
  for (const win of windows) {
    if (win.status === 'minimized') continue
    if (!top || win.zIndex > top.zIndex) top = win
  }
  return top?.id ?? null
}

export const useWindowStore = create<WindowStore>((set, get) => ({
  windows: [],
  activeWindowId: null,
  nextZIndex: 10,

  openApp: (appId) => {
    const state = get()
    const existing = state.windows.find((win) => win.appId === appId)
    if (existing) {
      state.focusWindow(existing.id)
      return
    }

    const app = getAppConfig(appId)
    if (!app) return

    const layerWidth = window.innerWidth
    const layerHeight = Math.max(window.innerHeight - TOP_BAR_HEIGHT - BOTTOM_BAR_HEIGHT, 200)
    const width = Math.min(app.window.width, layerWidth - 32)
    const height = Math.min(app.window.height, layerHeight - 32)
    const cascade = (state.windows.length % 5) * 28
    const x = Math.min(
      Math.max(0, Math.round((layerWidth - width) / 2) + cascade),
      Math.max(0, layerWidth - width),
    )
    const y = Math.min(
      Math.max(0, Math.round((layerHeight - height) / 2) + cascade),
      Math.max(0, layerHeight - height),
    )

    const newWindow: WindowState = {
      id: `win-${++windowSeq}`,
      appId,
      title: app.name,
      x,
      y,
      width,
      height,
      zIndex: state.nextZIndex,
      status: 'normal',
    }

    set({
      windows: [...state.windows, newWindow],
      activeWindowId: newWindow.id,
      nextZIndex: state.nextZIndex + 1,
    })
  },

  closeWindow: (windowId) => {
    set((state) => {
      const windows = state.windows.filter((win) => win.id !== windowId)
      const activeWindowId =
        state.activeWindowId === windowId ? getTopWindowId(windows) : state.activeWindowId
      return { windows, activeWindowId }
    })
  },

  focusWindow: (windowId) => {
    set((state) => {
      const target = state.windows.find((win) => win.id === windowId)
      if (!target) return state
      const zIndex = state.nextZIndex
      return {
        activeWindowId: windowId,
        nextZIndex: zIndex + 1,
        windows: state.windows.map((win) =>
          win.id === windowId
            ? { ...win, zIndex, status: win.status === 'minimized' ? 'normal' : win.status }
            : win,
        ),
      }
    })
  },

  minimizeWindow: (windowId) => {
    set((state) => {
      const windows = state.windows.map((win) =>
        win.id === windowId ? { ...win, status: 'minimized' as const } : win,
      )
      const activeWindowId =
        state.activeWindowId === windowId ? getTopWindowId(windows) : state.activeWindowId
      return { windows, activeWindowId }
    })
  },

  minimizeAllWindows: () => {
    set((state) => ({
      windows: state.windows.map((win) => ({ ...win, status: 'minimized' as const })),
      activeWindowId: null,
    }))
  },

  toggleMaximize: (windowId) => {
    set((state) => {
      const target = state.windows.find((win) => win.id === windowId)
      if (!target) return state
      const zIndex = state.nextZIndex
      const nextStatus = target.status === 'maximized' ? 'normal' : 'maximized'
      return {
        activeWindowId: windowId,
        nextZIndex: zIndex + 1,
        windows: state.windows.map((win) =>
          win.id === windowId ? { ...win, zIndex, status: nextStatus } : win,
        ),
      }
    })
  },

  moveWindow: (windowId, x, y) => {
    set((state) => ({
      windows: state.windows.map((win) => (win.id === windowId ? { ...win, x, y } : win)),
    }))
  },
}))
