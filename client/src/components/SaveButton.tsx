import { useSavedStore } from '../stores/useSavedStore'

export function SaveButton({ activityId }: { activityId: number }) {
  const isSaved = useSavedStore((state) => state.savedIds.includes(activityId))
  const toggleSaved = useSavedStore((state) => state.toggleSaved)

  return (
    <button
      type="button"
      className="btn btn-outline btn-primary"
      aria-pressed={isSaved}
      onClick={() => toggleSaved(activityId)}
    >
      {isSaved ? 'บันทึกแล้ว' : 'บันทึกกิจกรรม'}
    </button>
  )
}