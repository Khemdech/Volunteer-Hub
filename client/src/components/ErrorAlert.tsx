import { AlertCircleIcon } from './icons'

interface ErrorAlertProps {
  title: string
  description: string
  onRetry: () => void // หน้าที่ใช้ส่ง refetch ของ TanStack Query มา
}

export function ErrorAlert({ title, description, onRetry }: ErrorAlertProps) {
  return (
    <div
      role="alert"
      className="alert alert-error flex flex-wrap items-center gap-4 border-error/30 bg-error-soft p-5 text-base-content"
    >
      <AlertCircleIcon className="size-7 shrink-0 text-error" />
      <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-0.5">
        <strong className="text-[17px] text-error">{title}</strong>
        <span className="text-[15px]">{description}</span>
      </div>
      <button type="button" className="btn btn-error" onClick={onRetry}>
        ลองอีกครั้ง
      </button>
    </div>
  )
}