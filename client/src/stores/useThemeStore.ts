import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeName = 'volunteerhub' | 'volunteerhub-dark'

interface ThemeState {
  theme: ThemeName
  toggleTheme: () => void
}

/** ค่าเริ่มต้นครั้งแรก: ใช้ตามโหมดสว่าง/มืดที่ตั้งไว้ในเครื่องผู้ใช้ */
function getSystemTheme(): ThemeName {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'volunteerhub-dark'
    : 'volunteerhub'
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: getSystemTheme(),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'volunteerhub' ? 'volunteerhub-dark' : 'volunteerhub',
        })),
    }),
    { name: 'vh-theme' }, // ชื่อ key ใน localStorage
  ),
)

/** ตั้ง data-theme ที่ <html> ให้ DaisyUI เปลี่ยนชุดสี */
function applyTheme(theme: ThemeName) {
  document.documentElement.dataset.theme = theme
}

// ตั้งธีมทันทีที่ไฟล์นี้ถูกโหลด (ก่อน React วาดหน้าจอ) แล้วคอยตั้งใหม่ทุกครั้งที่ธีมเปลี่ยน
applyTheme(useThemeStore.getState().theme)
useThemeStore.subscribe((state) => applyTheme(state.theme))