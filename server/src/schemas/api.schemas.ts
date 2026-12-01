import { z } from 'zod'

export const createActivitySchema = z.object({
  body: z
    .object({
      title: z.string().min(3, 'ชื่อกิจกรรมต้องมีอย่างน้อย 3 ตัวอักษร'),
      description: z.string().min(10, 'รายละเอียดต้องมีอย่างน้อย 10 ตัวอักษร'),
      categoryId: z.string().min(1, 'กรุณาระบุรหัสหมวดหมู่'),
      organizationId: z.number().int().positive('รหัสองค์กรไม่ถูกต้อง'),
      location: z.string().min(2, 'กรุณาระบุสถานที่'),
      startDate: z.string().datetime({ message: 'รูปแบบวันเริ่มต้นไม่ถูกต้อง (ISO 8601)' }),
      endDate: z.string().datetime({ message: 'รูปแบบวันสิ้นสุดไม่ถูกต้อง (ISO 8601)' }),
      capacity: z.number().int().positive('จำนวนรับสมัครต้องมากกว่า 0'),
      status: z.enum(['OPEN', 'CLOSED', 'CANCELLED']).optional(),
      imageUrl: z.string().url('URL รูปภาพไม่ถูกต้อง').nullable().optional(),
    })
    .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
      message: 'วันสิ้นสุดต้องไม่มาก่อนวันเริ่มต้น',
      path: ['endDate'],
    }),
})

export const updateActivitySchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID ต้องเป็นตัวเลข'),
  }),
  body: z
    .object({
      title: z.string().min(3).optional(),
      description: z.string().min(10).optional(),
      categoryId: z.string().min(1).optional(),
      organizationId: z.number().int().positive().optional(),
      location: z.string().min(2).optional(),
      startDate: z.string().datetime().optional(),
      endDate: z.string().datetime().optional(),
      capacity: z.number().int().positive().optional(),
      status: z.enum(['OPEN', 'CLOSED', 'CANCELLED']).optional(),
      imageUrl: z.string().url().nullable().optional(),
    })
    // ตรวจเหมือนตอนสร้าง แต่ทำเฉพาะเมื่อส่งวันที่มาทั้งคู่ (แก้ไขบางช่องได้โดยไม่ต้องส่งวันที่)
    .refine(
      (data) =>
        data.startDate === undefined ||
        data.endDate === undefined ||
        new Date(data.endDate) >= new Date(data.startDate),
      { message: 'วันสิ้นสุดต้องไม่มาก่อนวันเริ่มต้น', path: ['endDate'] },
    ),
})

export const createOrganizationSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'ชื่อองค์กรต้องมีอย่างน้อย 2 ตัวอักษร'),
    contactEmail: z.string().email('รูปแบบอีเมลไม่ถูกต้อง'),
    phone: z.string().min(9, 'เบอร์โทรศัพท์ไม่ถูกต้อง'),
    description: z.string().optional().default(''),
  }),
})

export const updateOrganizationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID ต้องเป็นตัวเลข'),
  }),
  body: createOrganizationSchema.shape.body.partial(),
})

export const createCategorySchema = z.object({
  body: z.object({
    id: z.string().min(1, 'กรุณาระบุรหัสหมวดหมู่ (เช่น env, edu)'),
    name: z.string().min(2, 'ชื่อหมวดหมู่ต้องมีอย่างน้อย 2 ตัวอักษร'),
  }),
})

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
  body: z.object({
    name: z.string().min(2, 'ชื่อหมวดหมู่ต้องมีอย่างน้อย 2 ตัวอักษร'),
  }),
})

export const createRegistrationSchema = z.object({
  body: z.object({
    activityId: z.number().int().positive('กรุณาระบุรหัสกิจกรรม'),
    name: z.string().min(2, 'กรุณากรอกชื่อ-นามสกุล'),
    email: z.string().email('รูปแบบอีเมลไม่ถูกต้อง'),
  }),
})