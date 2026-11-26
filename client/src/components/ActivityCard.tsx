import { Link } from 'react-router'
import { CATEGORY_META } from '../constants/categories'
import { useSavedStore } from '../stores/useSavedStore'
import type { Activity } from '../types/activity'
import { formatDateTime } from '../utils/format'
import { ActivityImage } from './ActivityImage'
import { BookmarkIcon, CalendarIcon, MapPinIcon } from './icons'
import { StatusBadge } from './StatusBadge'

interface ActivityCardProps {
  activity: Activity
}

export function ActivityCard({ activity }: ActivityCardProps) {
  // เลือกจาก store แค่ "การ์ดใบนี้ถูกบันทึกไหม" → บันทึกใบอื่น ใบนี้ไม่ re-render
  const isSaved = useSavedStore((state) => state.savedIds.includes(activity.id))
  const toggleSaved = useSavedStore((state) => state.toggleSaved)

  const category = CATEGORY_META[activity.category]

  return (
    <article className="card overflow-hidden border border-base-300 bg-base-100">
      {/* ---------- กล่องรูป 150px ---------- */}
      <div className="relative h-[150px]">
        <ActivityImage imageUrl={activity.imageUrl} category={activity.category} className="size-full" />

        {/* ชิปหมวด มุมซ้ายบน */}
        <span className="absolute left-3 top-3 rounded-lg bg-base-100 px-2.5 py-1 text-[13px] font-medium">
          {category.label}
        </span>

        {/* ปุ่มบันทึก มุมขวาบน */}
        <button
          type="button"
          onClick={() => toggleSaved(activity.id)}
          aria-label={isSaved ? 'เอาออกจากที่บันทึก' : 'บันทึกกิจกรรม'}
          aria-pressed={isSaved}
          className="btn btn-circle absolute right-2.5 top-2 size-11 border-0 bg-base-100"
        >
          <BookmarkIcon
            className={`size-5 ${isSaved ? 'text-secondary' : ''}`}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* ---------- เนื้อหา ---------- */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <StatusBadge status={activity.status} />
        </div>

        <h3 className="text-lg leading-6">
          <Link to={`/activities/${activity.id}`} className="hover:text-primary hover:underline">
            {activity.title}
          </Link>
        </h3>

        <p className="text-sm text-muted">{activity.organization.name}</p>

        <p className="flex items-center gap-1.5 text-sm">
          <CalendarIcon className="size-4 shrink-0 text-muted" />
          {formatDateTime(activity.startAt)}
        </p>

        <p className="flex items-center gap-1.5 text-sm">
          <MapPinIcon className="size-4 shrink-0 text-muted" />
          {activity.location}
        </p>

        {/* แถบจำนวนผู้สมัคร: mt-auto ดันลงล่างสุดของการ์ดเสมอ */}
        <div className="mt-auto flex flex-col gap-1.5 pt-2">
          <div className="flex justify-between text-[13px] leading-[18px] text-muted">
            <span>สมัครแล้ว</span>
            <span>
              <strong className="text-base-content">{activity.registeredCount}</strong> /{' '}
              {activity.capacity} คน
            </span>
          </div>
          <progress
            className="progress progress-primary h-1.5 w-full"
            value={activity.registeredCount}
            max={activity.capacity}
            aria-label={`สมัครแล้ว ${activity.registeredCount} จาก ${activity.capacity} คน`}
          />
        </div>
      </div>
    </article>
  )
}