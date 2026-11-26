/**
 * ⚠ DRAFT: ร่าง type ข้อมูลกิจกรรมจาก DESIGN.md
 * ยังไม่ได้ตกลงกับทีม server ตอนรวมงานให้เทียบกับ prisma/schema.prisma แล้วแก้ไฟล์นี้ให้ตรงกัน
 * (ทุกไฟล์ใน client import type จากไฟล์นี้ที่เดียว แก้ที่นี่แล้วจะมีผลทั้งโปรเจกต์)
 */

/** สถานะกิจกรรม */
export type ActivityStatus = 'OPEN' | 'CLOSED' | 'CANCELLED'

/** หมวดกิจกรรม 6 หมวด (ใช้ key ภาษาอังกฤษ เพราะ enum ของ Prisma ตั้งชื่อเป็นภาษาไทยไม่ได้) */
export type Category =
  | 'ENVIRONMENT' // สิ่งแวดล้อม
  | 'EDUCATION'   // การศึกษา
  | 'ELDERLY'     // ผู้สูงอายุ
  | 'ANIMALS'     // สัตว์
  | 'HEALTH'      // สุขภาพ
  | 'DISASTER'    // ภัยพิบัติ

/** องค์กรผู้จัด */
export interface Organization {
  id: number
  name: string
  email: string
  phone: string
}

/** กิจกรรม 1 รายการ (รูปแบบที่ API ส่งกลับมา) */
export interface Activity {
  id: number
  title: string
  description: string
  category: Category
  organization: Organization
  location: string
  startAt: string         // วันเวลาแบบ ISO 8601 เช่น "2026-12-06T07:00:00+07:00"
  endAt: string
  capacity: number        // จำนวนที่รับ
  registeredCount: number // จำนวนที่สมัครแล้ว
  status: ActivityStatus
  imageUrl: string | null // null = ไม่มีรูป → แสดงกล่องสีประจำหมวดแทน
}