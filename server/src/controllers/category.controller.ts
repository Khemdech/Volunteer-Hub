import type { Request, Response, NextFunction } from 'express'
import prisma from '../lib/prisma.js'

export const getCategories = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { activities: true } } },
      orderBy: { name: 'asc' },
    })
    res.status(200).json(categories)
  } catch (error) {
    next(error)
  }
}

export const getCategoryById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id)
    const category = await prisma.category.findUnique({
      where: { id },
      include: { activities: true },
    })

    if (!category) {
      res.status(404).json({ error: 'Category not found.' })
      return
    }

    res.status(200).json(category)
  } catch (error) {
    next(error)
  }
}

export const createCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const category = await prisma.category.create({ data: req.body })
    res.status(201).json(category)
  } catch (error) {
    next(error)
  }
}

export const updateCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id)
    const category = await prisma.category.update({
      where: { id },
      data: { name: req.body.name },
    })
    res.status(200).json(category)
  } catch (error) {
    next(error)
  }
}

export const deleteCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = String(req.params.id)
    await prisma.category.delete({ where: { id } })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}