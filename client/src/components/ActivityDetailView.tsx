import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CATEGORY_META } from '../constants/categories'
import type { Activity } from '../types/activity'
import { formatDateTimeRange } from '../utils/format'
import { ActivityImage } from './ActivityImage'
import { BuildingIcon } from './icons'
import { StatusBadge } from './StatusBadge'

interface ActivityDetailViewProps {
  activity: Activity
  actions?: ReactNode // ปุ่มข้างชื่อกิจกรรม เช่น "บันทึกกิจกรรม" (ส่วน D)
  aside?: ReactNode   // คอลัมน์ขวา เช่น การ์ด "สมัครเข้าร่วม" (ส่วน D)
}

/** โครงหน้ารายละเอียดกิจกรรม (ตอนโหลดสำเร็จแล้ว) */
export function ActivityDetailView({ activity, actions, aside }: ActivityDetailViewProps) {
  const category = CATEGORY_META[activity.category]
  const remaining = Math.max(0, activity.capacity - activity.registeredCount)

  return (
    <div className="flex flex-col gap-6">
      {/* React 19: <title> ในคอมโพเนนต์จะถูกย้ายไปไว้ใน <head> ให้เอง */}
      <title>{`${activity.title} · VolunteerHub`}</title>

      {/* ---------- breadcrumb ---------- */}
      <nav aria-label="breadcrumb" className="breadcrumbs py-0 text-sm">
        <ul>
          <li>
            <Link to="/activities" className="text-primary">
              กิจกรรมทั้งหมด
            </Link>
          </li>
          <li aria-current="page" className="text-muted">
            {activity.title}
          </li>
        </ul>
      </nav>

      {/* ---------- 2 คอลัมน์ (จอแคบเรียงลงล่าง) ---------- */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ===== คอลัมน์ซ้าย ===== */}
        <div className="flex min-w-0 flex-col gap-5">
          <ActivityImage
            imageUrl={activity.imageUrl}
            category={activity.category}
            className="h-[320px] w-full rounded-box"
            iconClassName="size-12"
            loading="eager"
          />

          <div className="flex flex-wrap gap-2">
            <StatusBadge status={activity.status} />
            <span className="badge border-base-300 bg-base-100 text-[13px]">{category.label}</span>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-[32px] leading-tight sm:text-4xl">{activity.title}</h1>
            {actions}
          </div>

          <dl className="grid gap-3 sm:grid-cols-3">
            <InfoBox
              label="วันและเวลา"
              value={formatDateTimeRange(activity.startAt, activity.endAt)}
            />
            <InfoBox label="สถานที่" value={activity.location} />
            <InfoBox
              label="รับสมัคร"
              value={
                remaining > 0
                  ? `${activity.capacity} คน · เหลือ ${remaining} ที่`
                  : `${activity.capacity} คน · เต็มแล้ว`
              }
            />
          </dl>

          <section className="rounded-box border border-base-300 bg-base-100 p-6">
            <h2 className="text-xl">รายละเอียดกิจกรรม</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed">{activity.description}</p>
          </section>

          <section
            aria-label="ผู้จัดกิจกรรม"
            className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <BuildingIcon className="size-6" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] text-muted">จัดโดย</p>
              <p className="font-heading text-lg font-semibold">{activity.organization.name}</p>
              <p className="flex flex-wrap gap-x-2 text-sm">
                <a href={`mailto:${activity.organization.email}`} className="link link-hover text-primary">
                  {activity.organization.email}
                </a>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <a href={`tel:${activity.organization.phone}`} className="link link-hover text-primary">
                  {activity.organization.phone}
                </a>
              </p>
            </div>
          </section>
        </div>

        {/* ===== คอลัมน์ขวา (ส่วน D) ===== */}
        {aside !== undefined && <aside className="lg:sticky lg:top-6">{aside}</aside>}
      </div>
    </div>
  )
}

interface InfoBoxProps {
  label: string
  value: string
}

/** กล่องข้อมูล 1 ช่อง: หัวข้อเล็ก + ค่า */
function InfoBox({ label, value }: InfoBoxProps) {
  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-4">
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  )
}