import { Router } from 'express'
import {
  getActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
} from '../controllers/activity.controller.js'
import { validate } from '../middlewares/validate.js'
import { createActivitySchema, updateActivitySchema } from '../schemas/api.schemas.js'

const router = Router()

router.get('/', getActivities)
router.get('/:id', getActivityById)
router.post('/', validate(createActivitySchema), createActivity)
router.put('/:id', validate(updateActivitySchema), updateActivity)
router.delete('/:id', deleteActivity)

export default router