import wallpaper1 from '@/assets/wallpapers/wallpaper-01.webp'
import wallpaper2 from '@/assets/wallpapers/wallpaper-02.webp'
import wallpaper3 from '@/assets/wallpapers/wallpaper-03.webp'
import wallpaper4 from '@/assets/wallpapers/wallpaper-04.webp'
import wallpaper5 from '@/assets/wallpapers/wallpaper-05.webp'
import wallpaper6 from '@/assets/wallpapers/wallpaper-06.webp'
import wallpaper7 from '@/assets/wallpapers/wallpaper-07.webp'
import wallpaper8 from '@/assets/wallpapers/wallpaper-08.webp'
import wallpaper9 from '@/assets/wallpapers/wallpaper-09.webp'

export interface WallpaperOption {
  id: string
  name: string
  src: string
}

export const WALLPAPERS: WallpaperOption[] = [
  { id: 'wallpaper-1', name: '壁纸 1', src: wallpaper1 },
  { id: 'wallpaper-2', name: '壁纸 2', src: wallpaper2 },
  { id: 'wallpaper-3', name: '壁纸 3', src: wallpaper3 },
  { id: 'wallpaper-4', name: '壁纸 4', src: wallpaper4 },
  { id: 'wallpaper-5', name: '壁纸 5', src: wallpaper5 },
  { id: 'wallpaper-6', name: '壁纸 6', src: wallpaper6 },
  { id: 'wallpaper-7', name: '壁纸 7', src: wallpaper7 },
  { id: 'wallpaper-8', name: '壁纸 8', src: wallpaper8 },
  { id: 'wallpaper-9', name: '壁纸 9', src: wallpaper9 },
]
