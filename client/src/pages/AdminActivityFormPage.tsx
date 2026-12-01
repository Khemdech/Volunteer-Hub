import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useParams } from 'react-router'
import {
  createActivity,
  fetchActivityFormOptions,
  isNotFoundError,
  isUsingMockActivities,
  updateActivity,
  type ActivityInput,
} from '../api/activities'
import { ActivityForm } from '../components/ActivityForm'
import { EmptyState } from '../components/EmptyState'
import { ErrorAlert } from '../components/ErrorAlert'
import { ACTIVITIES_QUERY_KEY } from '../hooks/useActivities'
import { activityQueryOptions } from '../hooks/useActivity'

export function AdminActivityFormPage() {
  const { id } = useParams<{ id: string }>()
  if (id === undefined) return <ActivityEditor key="new" />

  const activityId = Number(id)
  if (!Number.isSafeInteger(activityId) || activityId < 1) return <ActivityNotFound />
  return <ActivityEditor key={activityId} activityId={activityId} />
}

function ActivityEditor({ activityId }: { activityId?: number }) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const isEditing = activityId !== undefined
  const activity = useQuery({ ...activityQueryOptions(activityId ?? 0), enabled: isEditing })
  const options = useQuery({
    queryKey: ['activity-form-options'],
    queryFn: fetchActivityFormOptions,
  })
  const mutation = useMutation({
    mutationFn: (input: ActivityInput) =>
      activityId === undefined ? createActivity(input) : updateActivity(activityId, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY })
      await navigate('/admin')
    },
  })

  function renderForm() {
    if (isEditing && !activity.data && activity.isError && !activity.isFetching) {
      if (isNotFoundError(activity.error)) return <ActivityNotFound />
      return (
        <ErrorAlert
          title="โหลดกิจกรรมไม่สำเร็จ"
          description="โหลดข้อมูลเดิมอีกครั้งก่อนแก้ไขกิจกรรม"
          onRetry={() => activity.refetch()}
        />
      )
    }

    if (!options.data && options.isError && !options.isFetching) {
      return (
        <ErrorAlert
          title="โหลดตัวเลือกไม่สำเร็จ"
          description="โหลดหมวดหมู่และองค์กรอีกครั้งก่อนบันทึกกิจกรรม"
          onRetry={() => options.refetch()}
        />
      )
    }

    if (!options.data || (isEditing && !activity.data)) {
      return (
        <div className="flex items-center gap-3 rounded-box border border-base-300 bg-base-100 p-6" role="status">
          <span className="loading loading-spinner loading-sm" aria-hidden="true" />
          กำลังโหลดข้อมูลสำหรับฟอร์ม
        </div>
      )
    }

    if (!options.data.categories.length || !options.data.organizations.length) {
      return (
        <ErrorAlert
          title="ยังไม่มีหมวดหมู่หรือองค์กรให้เลือก"
          description="ตรวจสอบข้อมูลใน API แล้วโหลดตัวเลือกอีกครั้ง"
          onRetry={() => options.refetch()}
        />
      )
    }

    return (
      <ActivityForm
        options={options.data}
        initialActivity={activity.data}
        isSubmitting={mutation.isPending}
        submitError={mutation.error?.message}
        onSubmit={mutation.mutate}
      />
    )
  }

  return (
    <div className="mx-auto flex max-w-[880px] flex-col gap-5">
      <nav aria-label="เส้นทางหน้า" className="text-sm text-muted">
        <Link to="/admin" className="link link-primary">จัดการกิจกรรม</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{isEditing ? 'แก้ไขกิจกรรม' : 'เพิ่มกิจกรรม'}</span>
      </nav>
      <h1 className="text-[32px] leading-tight sm:text-4xl">
        {isEditing ? 'แก้ไขกิจกรรม' : 'เพิ่มกิจกรรมใหม่'}
      </h1>
      {isUsingMockActivities && (
        <p className="text-sm text-muted">โหมดทดลอง การเปลี่ยนแปลงจะหายเมื่อรีเฟรชหน้า</p>
      )}
      {renderForm()}
    </div>
  )
}

function ActivityNotFound() {
  return (
    <EmptyState
      title="ไม่พบกิจกรรมนี้"
      description="กิจกรรมอาจถูกลบไปแล้ว หรือลิงก์ไม่ถูกต้อง"
      action={<Link to="/admin" className="btn btn-primary min-h-11">กลับหน้าจัดการกิจกรรม</Link>}
    />
  )
}
