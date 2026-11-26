import type { Category } from '../types/activity'

/** ลำดับหมวดที่แสดงในชิปเลือกหมวด */
export const CATEGORIES: readonly Category[] = [
  'ENVIRONMENT', 'EDUCATION', 'ELDERLY', 'ANIMALS', 'HEALTH', 'DISASTER',
]

interface CategoryMeta {
  label: string // ชื่อภาษาไทยที่แสดงบนหน้าจอ
  tint: string  // สีพื้นกล่องรูป (ตามสเปก ใช้เมื่อไม่มีรูปหรือรูปโหลดไม่ได้)
  ink: string   // สีไอคอนบนกล่องรูป (เข้มกว่าสีพื้น ให้มองเห็นชัด)
}

/** ข้อมูลประกอบของแต่ละหมวด */
export const CATEGORY_META: Record<Category, CategoryMeta> = {
  ENVIRONMENT: { label: 'สิ่งแวดล้อม', tint: '#DDEFE3', ink: '#2F6B45' },
  EDUCATION:   { label: 'การศึกษา',   tint: '#E1E9F7', ink: '#2F4F86' },
  ELDERLY:     { label: 'ผู้สูงอายุ',   tint: '#F6E7D8', ink: '#8A4B17' },
  ANIMALS:     { label: 'สัตว์',       tint: '#F3E3EC', ink: '#7E2F5A' },
  HEALTH:      { label: 'สุขภาพ',     tint: '#DDEFF1', ink: '#1F6470' },
  DISASTER:    { label: 'ภัยพิบัติ',    tint: '#ECE6F6', ink: '#55388A' },
}