import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { createRegistration } from '../api/activities'
import { ACTIVITIES_QUERY_KEY } from '../hooks/useActivities'
import type { Activity } from '../types/activity'
import { AlertCircleIcon } from './icons'

interface RegistrationErrors {
  name?: string
  email?: string
}

export function RegistrationCard({ activity }: { activity: Activity }) {
  const queryClient = useQueryClient()
  const [errors, setErrors] = useState<RegistrationErrors>({})
  const registration = useMutation({
    mutationFn: createRegistration,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY }),
  })

  const { id, registeredCount, capacity, status } = activity
  const unavailableMessage =
    status === 'CANCELLED'
      ? 'กิจกรรมนี้ถูกยกเลิกแล้ว'
      : status === 'CLOSED'
        ? 'กิจกรรมนี้ปิดรับสมัครแล้ว'
        : registeredCount >= capacity
          ? 'กิจกรรมนี้มีผู้สมัครเต็มแล้ว'
          : null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (registration.isPending || unavailableMessage) return

    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const fieldErrors: RegistrationErrors = {}

    if (name.length < 2) fieldErrors.name = 'กรอกชื่อและนามสกุลอย่างน้อย 2 ตัวอักษร'
    if (!email) fieldErrors.email = 'กรอกอีเมล'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'กรอกอีเมลในรูปแบบที่ถูกต้อง'
    }

    setErrors(fieldErrors)
    if (fieldErrors.name || fieldErrors.email) {
      registration.reset()
      return
    }

    registration.mutate({ activityId: id, name, email })
  }

  return (
    <section
      aria-labelledby="registration-heading"
      className="flex flex-col gap-4 rounded-box border border-base-300 bg-base-100 p-6"
    >
      <h2 id="registration-heading" className="text-xl">สมัครเข้าร่วม</h2>

      <div className="flex flex-col gap-2">
        <p className="flex justify-between gap-2 text-sm text-muted">
          <span>สมัครแล้ว</span>
          <span><strong className="text-base-content">{registeredCount}</strong> / {capacity} คน</span>
        </p>
        <progress
          className="progress progress-primary h-2 w-full"
          value={registeredCount}
          max={capacity}
          aria-label="จำนวนผู้สมัคร"
        />
      </div>

      {registration.isSuccess && (
        <p role="status" className="alert alert-success">สมัครเข้าร่วมกิจกรรมสำเร็จ</p>
      )}
      {registration.isError && (
        <p role="alert" className="alert alert-error">
          <AlertCircleIcon className="size-5 shrink-0" />
          {registration.error.message}
        </p>
      )}

      {unavailableMessage ? (
        <p className="rounded-box bg-base-200 p-3 text-sm text-base-content">{unavailableMessage}</p>
      ) : (
        <form noValidate onSubmit={handleSubmit}>
          <fieldset disabled={registration.isPending} className="flex min-w-0 flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="registration-name" className="text-sm font-medium">
                ชื่อและนามสกุล
              </label>
              <input
                id="registration-name"
                name="name"
                autoComplete="name"
                className="input min-h-11 w-full aria-invalid:border-error"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'registration-name-error' : undefined}
              />
              {errors.name && <p id="registration-name-error" className="text-sm text-error">{errors.name}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="registration-email" className="text-sm font-medium">อีเมล</label>
              <input
                id="registration-email"
                name="email"
                type="email"
                autoComplete="email"
                className="input min-h-11 w-full aria-invalid:border-error"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'registration-email-error' : undefined}
              />
              {errors.email && <p id="registration-email-error" className="text-sm text-error">{errors.email}</p>}
            </div>

            <button type="submit" className="btn btn-primary min-h-11 w-full">
              {registration.isPending && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
              {registration.isPending ? 'กำลังสมัคร' : 'ยืนยันการสมัคร'}
            </button>
          </fieldset>
        </form>
      )}
    </section>
  )
}
