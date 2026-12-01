import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ActivityStatus, Category } from '../types/activity'

/** 'ALL' = ไม่กรอง (แสดงทุกหมวด / ทุกสถานะ) */
export type CategoryFilter = Category | 'ALL'
export type StatusFilter = ActivityStatus | 'ALL'

export interface FilterValues {
  category: CategoryFilter
  status: StatusFilter
  search: string
}

interface FilterState extends FilterValues {
  setCategory: (category: CategoryFilter) => void
  setStatus: (status: StatusFilter) => void
  setSearch: (search: string) => void
  resetFilters: () => void
}

const initialFilters: FilterValues = {
  category: 'ALL',
  status: 'ALL',
  search: '',
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      ...initialFilters,
      setCategory: (category) => set({ category }),
      setStatus: (status) => set({ status }),
      setSearch: (search) => set({ search }),
      resetFilters: () => set(initialFilters),
    }),
    {
      name: 'vh-filters',
      partialize: ({ category, status, search }): FilterValues => ({ category, status, search }),
    },
  ),
)
