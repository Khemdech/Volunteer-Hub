import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SavedState {
  savedIds: number[] // เก็บเฉพาะ id ไม่เก็บข้อมูลกิจกรรม (ข้อมูลจริงอยู่ที่ TanStack Query)
  toggleSaved: (id: number) => void
  removeSaved: (id: number) => void
  clearSaved: () => void
}

export const useSavedStore = create<SavedState>()(
  persist(
    (set) => ({
      savedIds: [],

      // ถ้าบันทึกไว้แล้ว → เอาออก, ถ้ายังไม่บันทึก → เพิ่ม
      toggleSaved: (id) =>
        set((state) => ({
          savedIds: state.savedIds.includes(id)
            ? state.savedIds.filter((savedId) => savedId !== id)
            : [...state.savedIds, id],
        })),

      removeSaved: (id) =>
        set((state) => ({ savedIds: state.savedIds.filter((savedId) => savedId !== id) })),

      clearSaved: () => set({ savedIds: [] }),
    }),
    { name: 'vh-saved' },
  ),
)