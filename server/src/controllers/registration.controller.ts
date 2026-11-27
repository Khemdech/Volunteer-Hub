import type { Request, Response, NextFunction } from 'express'
import prisma from '../lib/prisma.js'

export const getRegistrations = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { activityId, email } = req.query

    const registrations = await prisma.registration.findMany({
      where: {
        ...(activityId && { activityId: Number(activityId) }),
        ...(email && { email: String(email) }),
      },
      include: { activity: true },
      orderBy: { createdAt: 'desc' },
    })

    res.status(200).json(registrations)
  } catch (error) {
    next(error)
  }
}

export const createRegistration = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { activityId, name, email } = req.body

    const activity = await prisma.activity.findUnique({
      where: { id: activityId },
      include: { _count: { select: { registrations: true } } },
    })

    if (!activity) {
      res.status(404).json({ error: 'Activity not found.' })
      return
    }

    if (activity.status !== 'OPEN') {
      res.status(400).json({ error: 'This activity is not open for registration.' })
      return
    }

    if (activity._count.registrations >= activity.capacity) {
      res.status(409).json({ error: 'This activity has reached its maximum capacity.' })
      return
    }

    const registration = await prisma.registration.create({
      data: { activityId, name, email },
      include: { activity: true },
    })

    res.status(201).json(registration)
  } catch (error) {
    next(error)
  }
}

export const deleteRegistration = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid registration ID.' })
      return
    }

    await prisma.registration.delete({ where: { id } })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}