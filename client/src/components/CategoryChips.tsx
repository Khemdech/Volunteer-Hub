import { CATEGORIES, CATEGORY_META } from '../constants/categories'
import type { CategoryFilter } from '../stores/useFilterStore'

interface CategoryChipsProps {
  value: CategoryFilter                    // หมวดที่เลือกอยู่
  onChange: (value: CategoryFilter) => void // เรียกเมื่อผู้ใช้กดชิป
}

interface ChipOption {
  value: CategoryFilter
  label: string
}

// "ทั้งหมด" + 6 หมวด (สร้างครั้งเดียวนอกคอมโพเนนต์ ไม่ต้องสร้างใหม่ทุกครั้งที่ render)
const OPTIONS: ChipOption[] = [
  { value: 'ALL', label: 'ทั้งหมด' },
  ...CATEGORIES.map((category) => ({ value: category, label: CATEGORY_META[category].label })),
]

export function CategoryChips({ value, onChange }: CategoryChipsProps) {
  return (
    <div role="group" aria-label="หมวดหมู่" className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => {
        const isSelected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={`btn btn-sm h-11 rounded-full px-4 text-[15px] ${
              isSelected ? 'btn-primary' : 'border-base-300 bg-base-100 font-normal'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}