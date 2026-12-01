import { Prisma } from '@prisma/client'
import type { ErrorRequestHandler } from 'express'

const errorHandler: ErrorRequestHandler = (error: unknown, request, response, _next): void => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      response.status(409).json({ error: 'A record with the same unique value already exists.' })
      return
    }

    if (error.code === 'P2025') {
      response.status(404).json({ error: 'The requested record was not found.' })
      return
    }

    // P2003 = foreign key ไม่ถูกต้อง
    //  - DELETE: ลบข้อมูลที่ยังมีตารางอื่นอ้างถึง (เช่น ลบองค์กรที่ยังมีกิจกรรม) → 409
    //  - POST/PUT: อ้าง id ที่ไม่มีอยู่จริง (เช่น categoryId ที่ไม่มี) → 400
    if (error.code === 'P2003') {
      if (request.method === 'DELETE') {
        response.status(409).json({ error: 'This record is still referenced by other data.' })
      } else {
        response.status(400).json({ error: 'A related record does not exist.' })
      }
      return
    }
  }

  console.error('Unhandled server error:', error)
  response.status(500).json({ error: 'Internal server error.' })
}

export default errorHandler
