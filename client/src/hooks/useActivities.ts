import { useQuery } from '@tanstack/react-query'
import { fetchActivities } from '../api/activities'

/** ชื่อของข้อมูลชุดนี้ใน cache (ฟอร์มเพิ่ม/แก้/ลบ/สมัคร เรียก invalidateQueries ด้วย key นี้) */
export const ACTIVITIES_QUERY_KEY = ['activities'] as const

/** ดึงรายการกิจกรรม พร้อมสถานะ isLoading / isError และ refetch */
export function useActivities() {
  return useQuery({
    queryKey: ACTIVITIES_QUERY_KEY,
    queryFn: fetchActivities,
  })
}