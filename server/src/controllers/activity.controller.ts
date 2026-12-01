import type { Request, Response, NextFunction } from 'express'
import prisma from '../lib/prisma.js'

export const getActivities = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { search, categoryId, status } = req.query

    const activities = await prisma.activity.findMany({
      where: {
        ...(search && {
          OR: [
            { title: { contains: String(search), mode: 'insensitive' } },
            { description: { contains: String(search), mode: 'insensitive' } },
            { location: { contains: String(search), mode: 'insensitive' } },
          ],
        }),
        ...(categoryId && { categoryId: String(categoryId) }),
        ...(status && { status: String(status) as 'OPEN' | 'CLOSED' | 'CANCELLED' }),
      },
      include: {
        category: true,
        organization: true,
        _count: { select: { registrations: true } },
      },
      orderBy: { startDate: 'asc' },
    })

    res.status(200).json(activities)
  } catch (error) {
    next(error)
  }
}

export const getActivityById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid activity ID.' })
      return
    }

    const activity = await prisma.activity.findUnique({
      where: { id },
      include: {
        category: true,
        organization: true,
        // ไม่ include registrations: จะส่งชื่อ+อีเมลผู้สมัครทุกคนออกไปให้ใครก็ได้เห็น (ใช้แค่จำนวนจาก _count)
        _count: { select: { registrations: true } },
      },
    })

    if (!activity) {
      res.status(404).json({ error: 'Activity not found.' })
      return
    }

    res.status(200).json(activity)
  } catch (error) {
    next(error)
  }
}

export const createActivity = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { startDate, endDate, ...rest } = req.body

    const activity = await prisma.activity.create({
      data: {
        ...rest,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
      include: {
        category: true,
        organization: true,
      },
    })

    res.status(201).json(activity)
  } catch (error) {
    next(error)
  }
}

export const updateActivity = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    const { startDate, endDate, ...rest } = req.body

    const activity = await prisma.activity.update({
      where: { id },
      data: {
        ...rest,
        ...(startDate && { startDate: new Date(startDate) }),
        ...(endDate && { endDate: new Date(endDate) }),
      },
      include: {
        category: true,
        organization: true,
      },
    })

    res.status(200).json(activity)
  } catch (error) {
    next(error)
  }
}

export const deleteActivity = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid activity ID.' })
      return
    }

    await prisma.activity.delete({ where: { id } })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}