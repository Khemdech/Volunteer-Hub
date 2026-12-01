import { useQueries } from '@tanstack/react-query'
import { Link } from 'react-router'
import { isNotFoundError } from '../api/activities'
import { ActivityImage } from '../components/ActivityImage'
import { EmptyState } from '../components/EmptyState'
import { ErrorAlert } from '../components/ErrorAlert'
import { BookmarkIcon, TrashIcon } from '../components/icons'
import { CATEGORY_META } from '../constants/categories'
import { activityQueryOptions } from '../hooks/useActivity'
import { useSavedStore } from '../stores/useSavedStore'
import type { Activity } from '../types/activity'
import { formatDateTime } from '../utils/format'

export function SavedPage() {
  const savedIds = useSavedStore((state) => state.savedIds)
  const removeSaved = useSavedStore((state) => state.removeSaved)
  const clearSaved = useSavedStore((state) => state.clearSaved)
  const queries = useQueries({ queries: savedIds.map(activityQueryOptions) })

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] leading-tight sm:text-4xl">กิจกรรมที่บันทึกไว้</h1>
          <p className="text-muted">บันทึกไว้ในเบราว์เซอร์นี้ ปิดแล้วเปิดใหม่ก็ยังอยู่</p>
        </div>
        {savedIds.length > 0 && (
          <button type="button" className="btn min-h-11 bg-base-100" onClick={clearSaved}>
            ล้างทั้งหมด
          </button>
        )}
      </header>

      {savedIds.length === 0 ? (
        <EmptyState
          icon={<BookmarkIcon className="size-10" />}
          title="ยังไม่มีกิจกรรมที่บันทึกไว้"
          description="กดบันทึกกิจกรรมที่สนใจเพื่อกลับมาดูได้จากหน้านี้"
          action={
            <Link to="/activities" className="btn btn-primary min-h-11">
              ดูกิจกรรมทั้งหมด
            </Link>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {savedIds.map((id, index) => {
            const query = queries[index]

            if (query.isPending || (query.isError && query.isFetching)) {
              return (
                <li key={id} className="card overflow-hidden border border-base-300 bg-base-100">
                  <span role="status" className="sr-only">กำลังโหลดกิจกรรม</span>
                  <div className="skeleton h-32 rounded-none" aria-hidden="true" />
                  <div className="flex flex-col gap-3 p-4" aria-hidden="true">
                    <div className="skeleton h-6 w-4/5" />
                    <div className="skeleton h-5 w-3/5" />
                    <div className="skeleton h-11 w-full" />
                  </div>
                </li>
              )
            }

            if (query.isError) {
              return (
                <li key={id}>
                  {isNotFoundError(query.error) ? (
                    <article className="flex h-full flex-col items-start justify-center gap-3 rounded-box border border-dashed border-base-300 bg-base-100 p-5">
                      <h2 className="text-lg">กิจกรรมนี้ถูกลบไปแล้ว</h2>
                      <button
                        type="button"
                        className="btn min-h-11 bg-base-100"
                        onClick={() => removeSaved(id)}
                      >
                        เอาออกจากรายการ
                      </button>
                    </article>
                  ) : (
                    <ErrorAlert
                      title="โหลดกิจกรรมไม่สำเร็จ"
                      description="ลองโหลดกิจกรรมนี้อีกครั้ง"
                      onRetry={() => query.refetch()}
                    />
                  )}
                </li>
              )
            }

            return (
              <li key={id}>
                <SavedActivityCard activity={query.data} onRemove={() => removeSaved(id)} />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function SavedActivityCard({ activity, onRemove }: { activity: Activity; onRemove: () => void }) {
  return (
    <article className="card h-full overflow-hidden border border-base-300 bg-base-100">
      <div className="relative h-32">
        <ActivityImage imageUrl={activity.imageUrl} category={activity.category} className="size-full" />
        <span className="absolute left-3 top-3 rounded-lg bg-base-100 px-2.5 py-1 text-sm font-medium">
          {CATEGORY_META[activity.category].label}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg leading-6">{activity.title}</h2>
        <p className="text-sm text-muted">
          <time dateTime={activity.startAt}>{formatDateTime(activity.startAt)}</time>
          {' · '}{activity.location}
        </p>
        <div className="mt-auto flex gap-2 pt-2">
          <Link to={`/activities/${activity.id}`} className="btn min-h-11 flex-1 bg-primary-soft text-primary">
            ดูรายละเอียด
          </Link>
          <button
            type="button"
            className="btn btn-square size-11 bg-base-100"
            aria-label={`เอา ${activity.title} ออกจากรายการที่บันทึก`}
            onClick={onRemove}
          >
            <TrashIcon className="size-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
