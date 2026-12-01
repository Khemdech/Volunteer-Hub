import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { ActivityFormOptions, ActivityInput } from '../api/activities'
import { STATUSES, STATUS_META } from '../constants/status'
import type { Activity } from '../types/activity'
import { ActivityImage } from './ActivityImage'

type FieldName = keyof ActivityInput
type FieldErrors = Partial<Record<FieldName, string>>

const INPUT_CLASS = 'input min-h-11 w-full aria-invalid:border-error'
const SELECT_CLASS = 'select min-h-11 w-full aria-invalid:border-error'
const TWO_COLUMNS = 'grid min-w-0 gap-4 sm:grid-cols-2'

interface ActivityFormProps {
  options: ActivityFormOptions
  initialActivity?: Activity
  isSubmitting: boolean
  submitError?: string
  onSubmit: (input: ActivityInput) => void
}

export function ActivityForm({ options, initialActivity, isSubmitting, submitError, onSubmit }: ActivityFormProps) {
  const [activity] = useState(initialActivity)
  const [categoryId, setCategoryId] = useState(activity?.category ?? '')
  const [imageUrl, setImageUrl] = useState(activity?.imageUrl ?? '')
  const initialStart = activity ? toBangkokDateTimeInput(activity.startAt) : ''
  const initialEnd = activity ? toBangkokDateTimeInput(activity.endAt) : ''
  const [errors, setErrors] = useState<FieldErrors>({})
  const previewCategory = options.categories.find(({ id }) => id === categoryId)?.id ?? 'ENVIRONMENT'
  const errorCount = Object.keys(errors).length

  function fieldProps(name: FieldName) {
    return {
      id: name,
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const data = new FormData(event.currentTarget)
    const value = (name: FieldName) => String(data.get(name) ?? '').trim()
    const title = value('title')
    const description = value('description')
    const location = value('location')
    const category = options.categories.find(({ id }) => id === value('categoryId'))
    const organization = options.organizations.find(({ id }) => id === Number(value('organizationId')))
    const status = STATUSES.find((item) => item === value('status'))
    const startDate = value('startDate')
    const endDate = value('endDate')
    const startTime = activity && startDate === initialStart ? Date.parse(activity.startAt) : parseBangkokTime(startDate)
    const endTime = activity && endDate === initialEnd ? Date.parse(activity.endAt) : parseBangkokTime(endDate)
    const datesChanged = !activity || startDate !== initialStart || endDate !== initialEnd
    const capacity = Number(value('capacity'))
    const submittedImageUrl = value('imageUrl')
    const nextErrors: FieldErrors = {}

    if (title.length < 5 || title.length > 120) nextErrors.title = 'กรอกชื่อกิจกรรม 5–120 ตัวอักษร'
    if (description.length < 10) nextErrors.description = 'กรอกรายละเอียดอย่างน้อย 10 ตัวอักษร'
    if (location.length < 2) nextErrors.location = 'กรอกสถานที่อย่างน้อย 2 ตัวอักษร'
    if (!category) nextErrors.categoryId = 'เลือกหมวดหมู่'
    if (!organization) nextErrors.organizationId = 'เลือกองค์กรผู้จัด'
    if (!status) nextErrors.status = 'เลือกสถานะ'
    if (!Number.isFinite(startTime)) nextErrors.startDate = 'ระบุวันและเวลาเริ่ม'
    if (!Number.isFinite(endTime)) nextErrors.endDate = 'ระบุวันและเวลาสิ้นสุด'
    else if (datesChanged && endTime <= startTime) nextErrors.endDate = 'เวลาสิ้นสุดต้องอยู่หลังเวลาเริ่ม'
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 2_147_483_647) {
      nextErrors.capacity = 'กรอกจำนวนเต็มระหว่าง 1 ถึง 2,147,483,647'
    }
    if (submittedImageUrl && !isImageLink(submittedImageUrl)) {
      nextErrors.imageUrl = 'กรอกลิงก์ที่ขึ้นต้นด้วย http:// หรือ https://'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length || !category || !organization || !status) return

    onSubmit({
      title,
      description,
      categoryId: category.id,
      organizationId: organization.id,
      location,
      startDate: new Date(startTime).toISOString(),
      endDate: new Date(endTime).toISOString(),
      capacity,
      status,
      imageUrl: submittedImageUrl || null,
    })
  }

  return (
    <form
      className="flex flex-col gap-6 rounded-box border border-base-300 bg-base-100 p-4 sm:p-7"
      noValidate
      onSubmit={handleSubmit}
    >
      {errorCount > 0 && (
        <p role="alert" className="alert alert-error">บันทึกไม่ได้ มี {errorCount} ช่องที่ต้องแก้ไข</p>
      )}
      {errorCount === 0 && submitError && !isSubmitting && (
        <p role="alert" className="alert alert-error">บันทึกกิจกรรมไม่สำเร็จ · {submitError}</p>
      )}

      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4">
        <legend className="mb-3 text-lg font-semibold">ข้อมูลกิจกรรม</legend>
        <Field name="title" label="ชื่อกิจกรรม" hint="จำเป็น · 5–120 ตัวอักษร" error={errors.title}>
          <input
            {...fieldProps('title')}
            className={INPUT_CLASS}
            defaultValue={activity?.title}
            maxLength={120}
            required
          />
        </Field>
        <Field name="description" label="รายละเอียด" hint="จำเป็น · อย่างน้อย 10 ตัวอักษร" error={errors.description}>
          <textarea
            {...fieldProps('description')}
            className="textarea min-h-28 w-full aria-invalid:border-error"
            defaultValue={activity?.description}
            required
          />
        </Field>

        <div className={TWO_COLUMNS}>
          <Field name="categoryId" label="หมวดหมู่" hint="จำเป็น" error={errors.categoryId}>
            <select
              {...fieldProps('categoryId')}
              className={SELECT_CLASS}
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              required
            >
              <option value="" disabled>เลือกหมวดหมู่</option>
              {options.categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </Field>
          <Field name="organizationId" label="องค์กรผู้จัด" hint="จำเป็น" error={errors.organizationId}>
            <select
              {...fieldProps('organizationId')}
              className={SELECT_CLASS}
              defaultValue={activity?.organization.id ?? ''}
              required
            >
              <option value="" disabled>เลือกองค์กร</option>
              {options.organizations.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4">
        <legend className="mb-3 text-lg font-semibold">วัน เวลา และสถานที่</legend>
        <Field name="location" label="สถานที่" hint="จำเป็น" error={errors.location}>
          <input {...fieldProps('location')} className={INPUT_CLASS} defaultValue={activity?.location} required />
        </Field>
        <div className={TWO_COLUMNS}>
          <Field name="startDate" label="เริ่ม" hint="จำเป็น · เวลาไทย" error={errors.startDate}>
            <input
              {...fieldProps('startDate')}
              type="datetime-local"
              className={INPUT_CLASS}
              defaultValue={initialStart}
              required
            />
          </Field>
          <Field name="endDate" label="สิ้นสุด" hint="จำเป็น · เวลาไทย" error={errors.endDate}>
            <input
              {...fieldProps('endDate')}
              type="datetime-local"
              className={INPUT_CLASS}
              defaultValue={initialEnd}
              required
            />
          </Field>
        </div>
      </fieldset>

      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4">
        <legend className="mb-3 text-lg font-semibold">การรับสมัครและรูปภาพ</legend>
        <div className={TWO_COLUMNS}>
          <Field name="capacity" label="จำนวนที่รับ (คน)" hint="จำเป็น · 1 ขึ้นไป" error={errors.capacity}>
            <input
              {...fieldProps('capacity')}
              type="number"
              className={INPUT_CLASS}
              defaultValue={activity?.capacity}
              min={1}
              step={1}
              required
            />
          </Field>
          <Field name="status" label="สถานะ" error={errors.status}>
            <select {...fieldProps('status')} className={SELECT_CLASS} defaultValue={activity?.status ?? 'OPEN'} required>
              {STATUSES.map((item) => <option key={item} value={item}>{STATUS_META[item].label}</option>)}
            </select>
          </Field>
        </div>
        <Field name="imageUrl" label="ลิงก์รูปภาพ" error={errors.imageUrl}>
          <input
            {...fieldProps('imageUrl')}
            type="url"
            className={INPUT_CLASS}
            value={imageUrl}
            placeholder="https://..."
            onChange={(event) => setImageUrl(event.target.value)}
          />
        </Field>

        <figure className="w-full max-w-[480px]">
          <ActivityImage
            imageUrl={isImageLink(imageUrl.trim()) ? imageUrl.trim() : null}
            category={previewCategory}
            className="aspect-video w-full rounded-box"
          />
          <figcaption className="mt-2 text-sm text-muted">ตัวอย่างรูปบนการ์ด</figcaption>
        </figure>
      </fieldset>

      <div className="flex flex-wrap justify-end gap-2 border-t border-base-300 pt-5">
        {!isSubmitting && <Link to="/admin" className="btn min-h-11 bg-base-100">ยกเลิก</Link>}
        <button type="submit" className="btn btn-primary min-h-11" disabled={isSubmitting}>
          {isSubmitting && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSubmitting ? 'กำลังบันทึก' : (activity ? 'บันทึกการแก้ไข' : 'เพิ่มกิจกรรม')}
        </button>
      </div>
    </form>
  )
}

function Field({ name, label, hint, error, children }: {
  name: FieldName
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={name} className="flex flex-wrap gap-x-2 text-sm font-medium">
        {label}
        {hint && <span className="font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="text-sm text-error">{error}</p>}
    </div>
  )
}

function toBangkokDateTimeInput(iso: string): string {
  const bangkokTime = new Date(Date.parse(iso) + 7 * 60 * 60 * 1000)
  return bangkokTime.toISOString().slice(0, 16)
}

function parseBangkokTime(value: string): number {
  return value ? Date.parse(`${value}+07:00`) : Number.NaN
}

function isImageLink(value: string): boolean {
  const protocol = URL.parse(value)?.protocol
  return protocol === 'https:' || protocol === 'http:'
}
