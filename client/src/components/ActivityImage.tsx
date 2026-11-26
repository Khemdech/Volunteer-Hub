import { useState } from 'react'
import { CATEGORY_META } from '../constants/categories'
import type { Category } from '../types/activity'
import { ImageIcon } from './icons'

interface ActivityImageProps {
  imageUrl: string | null
  category: Category
  className?: string               // ขนาด/ความโค้ง กำหนดโดยตัวที่เรียกใช้ เช่น "size-full"
  iconClassName?: string           // ขนาดไอคอนในกล่องสี
  loading?: 'lazy' | 'eager'       // รูปที่อยู่บนสุดของหน้าควรใช้ 'eager'
}

/**
 * รูปกิจกรรม: มีรูป → แสดงรูป / ไม่มีรูป หรือโหลดรูปไม่ได้ → กล่องสีประจำหมวด (ตามสเปก)
 * ใช้ร่วมกันระหว่าง ActivityCard (150px) กับหน้ารายละเอียด (320px)
 */
export function ActivityImage({
  imageUrl,
  category,
  className = '',
  iconClassName = 'size-11',
  loading = 'lazy',
}: ActivityImageProps) {
  // จำ "ลิงก์ที่โหลดไม่ได้" ไว้ (ไม่ใช่แค่ true/false) → ถ้าแอดมินแก้เป็นลิงก์ใหม่ จะลองโหลดใหม่ได้เอง
  const [failedUrl, setFailedUrl] = useState<string | null>(null)

  const src = imageUrl === failedUrl ? null : imageUrl

  if (src !== null) {
    return (
      <img
        src={src}
        alt=""
        loading={loading}
        onError={() => setFailedUrl(src)}
        className={`object-cover ${className}`}
      />
    )
  }

  const meta = CATEGORY_META[category]
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{ backgroundColor: meta.tint, color: meta.ink }}
    >
      <ImageIcon className={iconClassName} strokeWidth={1.5} />
    </div>
  )
}