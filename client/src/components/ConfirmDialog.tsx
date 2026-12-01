import { useEffect, useId, useRef } from 'react'

interface ConfirmDialogProps {
  title: string
  description: string
  confirmLabel: string
  pendingLabel: string
  isPending: boolean
  error?: string
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  pendingLabel,
  isPending,
  error,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        if (!isPending) onCancel()
      }}
    >
      <div className="modal-box">
        <h2 id={titleId} className="text-xl font-semibold">{title}</h2>
        <p id={descriptionId} className="mt-3 text-muted">{description}</p>
        {error && <p className="alert alert-error mt-4" role="alert">{error}</p>}
        <div className="modal-action flex flex-wrap">
          <button type="button" className="btn min-h-11" disabled={isPending} onClick={onCancel}>
            ยกเลิก
          </button>
          <button type="button" className="btn btn-error min-h-11" disabled={isPending} onClick={onConfirm}>
            {isPending && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
            {isPending ? pendingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
