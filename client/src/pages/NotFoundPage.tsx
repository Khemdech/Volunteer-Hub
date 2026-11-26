import { Link } from 'react-router'
import { EmptyState } from '../components/EmptyState'

/** หน้า 404: URL ที่ไม่มีอยู่ในระบบ */
export function NotFoundPage() {
  return (
    <EmptyState
      title="ไม่พบหน้าที่คุณต้องการ"
      description="ลิงก์อาจไม่ถูกต้อง หรือหน้านี้ยังไม่เปิดให้ใช้งาน"
      action={
        <Link to="/activities" className="btn btn-primary">
          ไปหน้ากิจกรรมทั้งหมด
        </Link>
      }
    />
  )
}