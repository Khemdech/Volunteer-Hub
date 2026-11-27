import { Router } from 'express'
import {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller.js'
import { validate } from '../middlewares/validate.js'
import { createCategorySchema, updateCategorySchema } from '../schemas/api.schemas.js'

const router = Router()

router.get('/', getCategories)
router.get('/:id', getCategoryById)
router.post('/', validate(createCategorySchema), createCategory)
router.put('/:id', validate(updateCategorySchema), updateCategory)
router.delete('/:id', deleteCategory)

export default router