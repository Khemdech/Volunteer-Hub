import { STATUS_META } from '../constants/status'
import type { ActivityStatus } from '../types/activity'

interface StatusBadgeProps {
  status: ActivityStatus
}

/** ป้ายสถานะ: OPEN = เขียว, CLOSED = เทา, CANCELLED = แดง (สีอ่อนแบบ badge-soft) */
export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, badgeClass } = STATUS_META[status]
  return <span className={`badge badge-soft ${badgeClass} text-[13px] font-semibold`}>{label}</span>
}