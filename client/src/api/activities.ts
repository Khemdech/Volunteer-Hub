import { MOCK_ACTIVITIES } from '../mocks/activities'
import type { Activity } from '../types/activity'

/** error ที่รู้ HTTP status ใช้แยก "ไม่พบข้อมูล (404)" ออกจาก error อื่น */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** เป็น error 404 (ไม่พบข้อมูล) หรือไม่ */
export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}

// หน่วงเวลาให้เหมือนเรียก API จริง จะได้เห็น Skeleton ตอนโหลด
const MOCK_DELAY_MS = 800

// ทดสอบสถานะ error: ต่อท้าย URL ด้วย ?mockError=1
// → 2 ครั้งแรกจะล้มเหลว (ครั้งแรก + retry อัตโนมัติ 1 ครั้ง) แล้วกด "ลองอีกครั้ง" จะสำเร็จ
let mockFailuresLeft = new URLSearchParams(window.location.search).has('mockError') ? 2 : 0

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** จำลองการเรียก API: หน่วงเวลา และล้มเหลวถ้าเปิดโหมดทดสอบ error */
async function simulateNetwork(): Promise<void> {
  await wait(MOCK_DELAY_MS)
  if (mockFailuresLeft > 0) {
    mockFailuresLeft -= 1
    throw new ApiError(503, 'จำลอง: เชื่อมต่อเซิร์ฟเวอร์ไม่ได้')
  }
}

/**
 * ดึงรายการกิจกรรมทั้งหมด
 * ตอนนี้คืนข้อมูลจำลอง พอฝั่ง server เสร็จ ให้แก้เฉพาะในไฟล์นี้ ส่วนอื่นของแอปไม่ต้องแก้
 */
export async function fetchActivities(): Promise<Activity[]> {
  await simulateNetwork()
  return MOCK_ACTIVITIES
}

/**
 * ดึงกิจกรรม 1 รายการตาม id
 * ไม่พบ → throw ApiError(404) (API จริงจะตอบ 404 เหมือนกัน)
 */
export async function fetchActivity(id: number): Promise<Activity> {
  await simulateNetwork()
  const activity = MOCK_ACTIVITIES.find((item) => item.id === id)
  if (activity === undefined) {
    throw new ApiError(404, `ไม่พบกิจกรรม id ${id}`)
  }
  return activity
}