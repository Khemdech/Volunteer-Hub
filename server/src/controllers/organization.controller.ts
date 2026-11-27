import type { Request, Response, NextFunction } from 'express'
import prisma from '../lib/prisma.js'

export const getOrganizations = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const organizations = await prisma.organization.findMany({
      include: { _count: { select: { activities: true } } },
      orderBy: { id: 'asc' },
    })
    res.status(200).json(organizations)
  } catch (error) {
    next(error)
  }
}

export const getOrganizationById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid organization ID.' })
      return
    }

    const organization = await prisma.organization.findUnique({
      where: { id },
      include: { activities: true },
    })

    if (!organization) {
      res.status(404).json({ error: 'Organization not found.' })
      return
    }

    res.status(200).json(organization)
  } catch (error) {
    next(error)
  }
}

export const createOrganization = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const organization = await prisma.organization.create({ data: req.body })
    res.status(201).json(organization)
  } catch (error) {
    next(error)
  }
}

export const updateOrganization = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    const organization = await prisma.organization.update({
      where: { id },
      data: req.body,
    })
    res.status(200).json(organization)
  } catch (error) {
    next(error)
  }
}

export const deleteOrganization = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid organization ID.' })
      return
    }

    await prisma.organization.delete({ where: { id } })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}