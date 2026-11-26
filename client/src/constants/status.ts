import type { ActivityStatus } from '../types/activity'

/** ลำดับสถานะที่แสดงใน select ตัวกรอง */
export const STATUSES: readonly ActivityStatus[] = ['OPEN', 'CLOSED', 'CANCELLED']

interface StatusMeta {
  label: string      // ข้อความภาษาไทย
  badgeClass: string // class สีของ DaisyUI badge
}

/** ข้อมูลประกอบของแต่ละสถานะ (ตามสเปก StatusBadge) */
export const STATUS_META: Record<ActivityStatus, StatusMeta> = {
  OPEN:      { label: 'เปิดรับสมัคร', badgeClass: 'badge-success' },
  CLOSED:    { label: 'ปิดรับสมัคร', badgeClass: 'badge-neutral' },
  CANCELLED: { label: 'ยกเลิก',      badgeClass: 'badge-error' },
}