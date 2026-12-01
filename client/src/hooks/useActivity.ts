import { queryOptions, useQuery } from '@tanstack/react-query'
import { fetchActivity, isNotFoundError } from '../api/activities'
import { ACTIVITIES_QUERY_KEY } from './useActivities'

export function activityQueryOptions(id: number) {
  return queryOptions({
    // ['activities', 3] → ขึ้นต้นด้วย ['activities'] จึงถูก invalidate พร้อมรายการได้
    queryKey: [...ACTIVITIES_QUERY_KEY, id],
    queryFn: () => fetchActivity(id),
    // 404 = ไม่มีจริง ลองใหม่ก็ไม่เจอ → ไม่ retry / error อื่นลองใหม่ 1 ครั้ง
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 1,
  })
}

/** ดึงกิจกรรม 1 รายการ พร้อมสถานะ isPending / isError และ refetch */
export function useActivity(id: number) {
  return useQuery(activityQueryOptions(id))
}
