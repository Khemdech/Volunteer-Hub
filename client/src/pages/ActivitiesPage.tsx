import { ActivityCard } from '../components/ActivityCard'
import { CardSkeleton } from '../components/CardSkeleton'
import { CategoryChips } from '../components/CategoryChips'
import { EmptyState } from '../components/EmptyState'
import { ErrorAlert } from '../components/ErrorAlert'
import { SearchIcon } from '../components/icons'
import { STATUSES, STATUS_META } from '../constants/status'
import { useActivities } from '../hooks/useActivities'
import { useFilterStore } from '../stores/useFilterStore'
import { filterActivities } from '../utils/filterActivities'

const SKELETON_COUNT = 8 // ตามสเปก: loading = CardSkeleton 8 ใบ

export function ActivitiesPage() {
  // Server State: ข้อมูลกิจกรรมจาก TanStack Query
  const { data, isLoading, isError, isFetching, refetch } = useActivities()

  // Client State: ตัวกรองจาก Zustand
  const category = useFilterStore((state) => state.category)
  const status = useFilterStore((state) => state.status)
  const search = useFilterStore((state) => state.search)
  const setCategory = useFilterStore((state) => state.setCategory)
  const setStatus = useFilterStore((state) => state.setStatus)
  const setSearch = useFilterStore((state) => state.setSearch)
  const resetFilters = useFilterStore((state) => state.resetFilters)

  // ค่าที่คำนวณได้: ไม่ต้องเก็บใน state
  const activities = filterActivities(data ?? [], { category, status, search })

  /** ส่วนผลลัพธ์: แสดงตาม 3 สถานะ (กำลังโหลด / ผิดพลาด / มีข้อมูล) */
  function renderResults() {
    // 1) กำลังโหลด (ครั้งแรก หรือกำลังลองใหม่หลัง error) → Skeleton 8 ใบ
    if (isLoading || (isError && isFetching)) {
      return (
        <div
          className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5"
          aria-busy="true"
          aria-label="กำลังโหลดรายการกิจกรรม"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      )
    }

    // 2) โหลดไม่สำเร็จ → ErrorAlert + ปุ่มลองอีกครั้ง (เรียก refetch ตามสเปก)
    if (isError) {
      return (
        <ErrorAlert
          title="โหลดรายการกิจกรรมไม่สำเร็จ"
          description="เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง"
          onRetry={() => refetch()}
        />
      )
    }

    // 3) โหลดสำเร็จ → จำนวนที่พบ + การ์ด หรือ EmptyState ถ้ากรองแล้วไม่เหลือ
    return (
      <div className="flex flex-col gap-4">
        <p className="text-[15px] text-muted" aria-live="polite">
          พบ <strong className="text-base-content">{activities.length}</strong> กิจกรรม
        </p>

        {activities.length === 0 ? (
          <EmptyState
            title="ไม่พบกิจกรรมที่ตรงกับเงื่อนไข"
            description="ลองเปลี่ยนคำค้นหรือเลือกหมวดอื่น"
            action={
              <button type="button" className="btn btn-outline btn-primary" onClick={resetFilters}>
                ล้างตัวกรอง
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-7">
      {/* ---------- หัวข้อ ---------- */}
      <section className="flex flex-col gap-2">
        <h1 className="text-[32px] leading-tight sm:text-4xl">หากิจกรรมจิตอาสาที่ใช่สำหรับคุณ</h1>
        <p className="max-w-[640px] text-[17px] leading-relaxed text-muted">
          รวมกิจกรรมจากองค์กรในชุมชนไว้ที่เดียว ค้นหาตามหมวด แล้วสมัครเข้าร่วมได้ทันที
        </p>
      </section>

      {/* ---------- กล่องค้นหาและกรอง ---------- */}
      <section
        aria-label="ค้นหาและกรอง"
        className="flex flex-col gap-4 rounded-box border border-base-300 bg-base-100 p-5"
      >
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-[999_1_320px] flex-col gap-1.5 text-sm font-medium">
            ค้นหากิจกรรม
            <span className="input h-12 w-full font-normal">
              <SearchIcon className="size-[18px] text-muted" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ชื่อกิจกรรม สถานที่ หรือองค์กร"
                className="grow"
              />
            </span>
          </label>

          <label className="flex flex-[1_1_200px] flex-col gap-1.5 text-sm font-medium">
            สถานะ
            <select
              value={status}
              onChange={(event) =>
                setStatus(STATUSES.find((item) => item === event.target.value) ?? 'ALL')
              }
              className="select h-12 w-full font-normal"
            >
              <option value="ALL">ทุกสถานะ</option>
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {STATUS_META[item].label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <CategoryChips value={category} onChange={setCategory} />
      </section>

      {/* ---------- ผลลัพธ์ ---------- */}
      {renderResults()}
    </div>
  )
}