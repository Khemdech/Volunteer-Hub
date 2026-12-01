import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router'
import { deleteActivity } from '../api/activities'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EmptyState } from '../components/EmptyState'
import { ErrorAlert } from '../components/ErrorAlert'
import { StatusBadge } from '../components/StatusBadge'
import { PencilIcon, TrashIcon } from '../components/icons'
import { CATEGORY_META } from '../constants/categories'
import { STATUSES, STATUS_META } from '../constants/status'
import { ACTIVITIES_QUERY_KEY, useActivities } from '../hooks/useActivities'
import type { StatusFilter } from '../stores/useFilterStore'
import type { Activity } from '../types/activity'
import { filterActivities } from '../utils/filterActivities'
import { formatDateTime } from '../utils/format'

const TABLE_COLUMNS = ['กิจกรรม', 'หมวด', 'วันที่', 'ผู้สมัคร', 'สถานะ', 'จัดการ']
const SKELETON_ROW_COUNT = 6

export function AdminPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [activityToDelete, setActivityToDelete] = useState<Activity | null>(null)
  const queryClient = useQueryClient()
  const deletion = useMutation({
    mutationFn: deleteActivity,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY })
      setActivityToDelete(null)
    },
  })
  const { data, isPending, isError, isFetching, refetch } = useActivities()
  const activities = filterActivities(data ?? [], { category: 'ALL', status, search })
  const hasFilters = search.trim() !== '' || status !== 'ALL'

  function openDeleteDialog(activity: Activity) {
    deletion.reset()
    setActivityToDelete(activity)
  }

  function renderResults() {
    if (isPending || (isError && isFetching)) {
      return <AdminActivityTable activities={[]} isLoading onDelete={openDeleteDialog} />
    }

    if (isError) {
      return (
        <ErrorAlert
          title="โหลดรายการกิจกรรมไม่สำเร็จ"
          description="ตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง"
          onRetry={() => refetch()}
        />
      )
    }

    if (activities.length === 0) {
      return (
        <EmptyState
          title={hasFilters ? 'ไม่พบกิจกรรมที่ตรงกับเงื่อนไข' : 'ยังไม่มีกิจกรรม'}
          description={hasFilters ? 'ลองเปลี่ยนคำค้นหรือล้างตัวกรอง' : 'ยังไม่มีรายการให้แสดงในตาราง'}
          action={
            hasFilters ? (
              <button
                type="button"
                className="btn btn-outline btn-primary min-h-11"
                onClick={() => {
                  setSearch('')
                  setStatus('ALL')
                }}
              >
                ล้างตัวกรอง
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-outline btn-primary min-h-11"
                onClick={() => refetch()}
              >
                โหลดรายการอีกครั้ง
              </button>
            )
          }
        />
      )
    }

    return (
      <div className="flex flex-col gap-4">
        <AdminActivityTable activities={activities} onDelete={openDeleteDialog} />
        <p className="text-sm text-muted" role="status">แสดง {activities.length} รายการ</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[32px] leading-tight sm:text-4xl">จัดการกิจกรรม</h1>
        <Link to="/admin/new" className="btn btn-primary min-h-11">เพิ่มกิจกรรม</Link>
      </header>

      <section aria-label="ค้นหาและกรองกิจกรรม" className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          ค้นหาในตาราง
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ชื่อกิจกรรม สถานที่ หรือองค์กร"
            className="input min-h-11 w-full font-normal"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          สถานะ
          <select
            value={status}
            onChange={(event) =>
              setStatus(STATUSES.find((item) => item === event.target.value) ?? 'ALL')
            }
            className="select min-h-11 w-full font-normal"
          >
            <option value="ALL">ทุกสถานะ</option>
            {STATUSES.map((item) => (
              <option key={item} value={item}>{STATUS_META[item].label}</option>
            ))}
          </select>
        </label>
      </section>

      {renderResults()}
      {activityToDelete && (
        <ConfirmDialog
          title="ลบกิจกรรมนี้หรือไม่"
          description={`ลบ “${activityToDelete.title}” รวมทั้งข้อมูลการสมัครของกิจกรรมนี้ การลบไม่สามารถย้อนกลับได้`}
          confirmLabel="ยืนยันการลบ"
          pendingLabel="กำลังลบกิจกรรม"
          isPending={deletion.isPending}
          error={deletion.error ? `ลบกิจกรรมไม่สำเร็จ · ${deletion.error.message}` : undefined}
          onCancel={() => setActivityToDelete(null)}
          onConfirm={() => deletion.mutate(activityToDelete.id)}
        />
      )}
    </div>
  )
}

function AdminActivityTable({
  activities,
  isLoading = false,
  onDelete,
}: {
  activities: Activity[]
  isLoading?: boolean
  onDelete: (activity: Activity) => void
}) {
  return (
    <div
      role="region"
      aria-label="ตารางจัดการกิจกรรม"
      tabIndex={0}
      className="overflow-x-auto rounded-box border border-base-300 bg-base-100 focus-visible:outline-2 focus-visible:outline-primary"
    >
      {isLoading && <p className="sr-only" role="status">กำลังโหลดรายการกิจกรรม</p>}
      <table className="table min-w-[46rem]" aria-busy={isLoading}>
        <caption className="sr-only">รายการกิจกรรม</caption>
        <thead className="bg-base-200 text-base-content">
          <tr>
            {TABLE_COLUMNS.map((column) => <th key={column} scope="col">{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <tr key={index} aria-hidden="true">
                  {TABLE_COLUMNS.map((column) => (
                    <td key={column} className="py-4"><div className="skeleton h-6 w-3/4" /></td>
                  ))}
                </tr>
              ))
            : activities.map((activity) => (
                <tr key={activity.id}>
                  <th scope="row" className="w-[36%] py-4 font-semibold">
                    <span className="block">{activity.title}</span>
                    <span className="mt-1 block text-sm font-normal text-muted">
                      {activity.organization.name}
                    </span>
                  </th>
                  <td>{CATEGORY_META[activity.category].label}</td>
                  <td className="whitespace-nowrap">
                    <time dateTime={activity.startAt}>{formatDateTime(activity.startAt)}</time>
                  </td>
                  <td className="whitespace-nowrap tabular-nums">
                    {activity.registeredCount}/{activity.capacity}
                  </td>
                  <td className="whitespace-nowrap"><StatusBadge status={activity.status} /></td>
                  <td>
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/${activity.id}/edit`}
                        className="btn btn-square size-11 bg-base-100"
                        aria-label={`แก้ไข ${activity.title}`}
                        title="แก้ไข"
                      >
                        <PencilIcon className="size-4" />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-square btn-outline btn-error size-11"
                        aria-label={`ลบ ${activity.title}`}
                        title="ลบ"
                        onClick={() => onDelete(activity)}
                      >
                        <TrashIcon className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  )
}
