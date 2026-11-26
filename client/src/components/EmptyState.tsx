import type { ReactNode } from 'react'
import { SearchOffIcon } from './icons'

interface EmptyStateProps {
  icon?: ReactNode     // ไม่ส่งมา = ใช้ไอคอนแว่นขยาย
  title: string
  description: string
  action: ReactNode    // ปุ่มหรือลิงก์ 1 อัน
}

/** ใช้ซ้ำได้ 3 ที่: ค้นไม่เจอ, /saved ว่าง, หน้า 404 */
export function EmptyState({
  icon = <SearchOffIcon className="size-10" strokeWidth={1.6} />,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-box border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
      <div className="text-muted">{icon}</div>
      <h2 className="text-lg">{title}</h2>
      <p className="text-[15px] text-muted">{description}</p>
      <div className="mt-1.5">{action}</div>
    </div>
  )
}