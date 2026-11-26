import { Link, useParams } from 'react-router'
import { isNotFoundError } from '../api/activities'
import { EmptyState } from '../components/EmptyState'
import { ErrorAlert } from '../components/ErrorAlert'
import { useActivity } from '../hooks/useActivity'
import { ActivityDetailView } from '../components/ActivityDetailView'
import { DetailSkeleton } from '../components/DetailSkeleton'

/** หน้า /activities/:id: ตรวจ id ก่อน แล้วค่อยดึงข้อมูล */
export function ActivityDetailPage() {
  const params = useParams<{ id: string }>()
  const id = Number(params.id)

  // "abc", "1.5", "-2", "0" → ไม่ใช่ id ที่ถูกต้อง แสดง 404 ทันทีโดยไม่ต้องเรียก API
  if (!Number.isInteger(id) || id <= 0) {
    return <ActivityNotFound />
  }

  // key={id}: เปลี่ยนจากกิจกรรมหนึ่งไปอีกกิจกรรม → เริ่มคอมโพเนนต์ใหม่ทั้งหมด
  return <ActivityDetail key={id} id={id} />
}

interface ActivityDetailProps {
  id: number
}

function ActivityDetail({ id }: ActivityDetailProps) {
  const { data, isPending, isError, isFetching, error, refetch } = useActivity(id)

  // 1) ยังไม่มีข้อมูล หรือกำลังลองใหม่หลัง error
  if (isPending || (isError && isFetching)) {
    return <DetailSkeleton />
  }

  // 2) ผิดพลาด: 404 → หน้าไม่พบ / อย่างอื่น → ErrorAlert + ลองอีกครั้ง
  if (isError) {
    if (isNotFoundError(error)) return <ActivityNotFound />
    return (
      <ErrorAlert
        title="โหลดข้อมูลกิจกรรมไม่สำเร็จ"
        description="เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง"
        onRetry={() => refetch()}
      />
    )
  }

  // 3) สำเร็จ: ถึงตรงนี้ TypeScript รู้แล้วว่า data เป็น Activity แน่นอน
  return (
    <ActivityDetailView
      activity={data}
      // TODO(ส่วน D): ใส่ปุ่ม "บันทึกกิจกรรม" / "บันทึกแล้ว" ที่ prop actions
      // TODO(ส่วน D): แทน SlotPlaceholder ด้วยการ์ด "สมัครเข้าร่วม"
      aside={<SlotPlaceholder label="การ์ดสมัครเข้าร่วม (ส่วน D)" />}
    />
  )
}

/** id ไม่ถูกต้อง หรือ API ตอบ 404 */
function ActivityNotFound() {
  return (
    <EmptyState
      title="ไม่พบกิจกรรมนี้"
      description="กิจกรรมอาจถูกลบไปแล้ว หรือลิงก์ไม่ถูกต้อง"
      action={
        <Link to="/activities" className="btn btn-primary">
          ดูกิจกรรมทั้งหมด
        </Link>
      }
    />
  )
}

interface SlotPlaceholderProps {
  label: string
}

/** กล่องเว้นที่ชั่วคราว: บอกว่าตรงนี้รองานของส่วนอื่น */
function SlotPlaceholder({ label }: SlotPlaceholderProps) {
  return (
    <div className="flex min-h-50 items-center justify-center rounded-box border border-dashed border-base-300 p-6 text-center text-sm text-muted">
      {label}
    </div>
  )
}