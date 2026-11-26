import type { FilterValues } from '../stores/useFilterStore'
import type { Activity } from '../types/activity'

/**
 * ทำข้อความให้อยู่ในรูปเดียวกันก่อนเทียบ
 * - ตัวพิมพ์เล็ก: "Bangsaen" = "bangsaen"
 * - "เ"+"เ" (สระเอ 2 ตัว) → "แ" (สระแอ): หน้าตาเหมือนกัน แต่เป็นคนละตัวอักษรในคอมพิวเตอร์
 * - "ํ"+"า" (นิคหิต + สระอา) → "ำ" (สระอำ): กรณีเดียวกัน
 */
function normalizeThai(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('\u0E40\u0E40', '\u0E41')
    .replaceAll('\u0E4D\u0E32', '\u0E33')
}

/** กรองกิจกรรมตามหมวด สถานะ และคำค้น (ค้นจากชื่อ สถานที่ และชื่อองค์กร) */
export function filterActivities(activities: Activity[], filters: FilterValues): Activity[] {
  const keyword = normalizeThai(filters.search.trim())

  return activities.filter((activity) => {
    if (filters.category !== 'ALL' && activity.category !== filters.category) return false
    if (filters.status !== 'ALL' && activity.status !== filters.status) return false
    if (keyword === '') return true

    const searchableTexts = [activity.title, activity.location, activity.organization.name]
    return searchableTexts.some((text) => normalizeThai(text).includes(keyword))
  })
}