// สร้างตัวจัดรูปแบบไว้ครั้งเดียวแล้วใช้ซ้ำ (สร้างใหม่ทุกครั้งจะช้ากว่า)
const dateFormatter = new Intl.DateTimeFormat('th-TH', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Bangkok',
})

const timeFormatter = new Intl.DateTimeFormat('th-TH', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Bangkok',
})

/** "2026-12-06T07:00:00+07:00" → "อา. 6 ธ.ค. 2569 · 07:00" */
export function formatDateTime(iso: string): string {
  const date = new Date(iso)
  return `${dateFormatter.format(date)} · ${timeFormatter.format(date)}`
}

/**
 * ช่วงวันเวลา
 * วันเดียวกัน: "ส. 6 ธ.ค. 2569 · 07:00–11:00 น."
 * ข้ามวัน:    "ส. 6 ธ.ค. 2569 07:00 – อา. 7 ธ.ค. 2569 16:00 น."
 */
export function formatDateTimeRange(startIso: string, endIso: string): string {
  const start = new Date(startIso)
  const end = new Date(endIso)
  const startDate = dateFormatter.format(start)
  const endDate = dateFormatter.format(end)

  if (startDate === endDate) {
    return `${startDate} · ${timeFormatter.format(start)}–${timeFormatter.format(end)} น.`
  }
  return `${startDate} ${timeFormatter.format(start)} – ${endDate} ${timeFormatter.format(end)} น.`
}