import { Router } from 'express'
import {
  getOrganizations,
  getOrganizationById,
  createOrganization,
  updateOrganization,
  deleteOrganization,
} from '../controllers/organization.controller.js'
import { validate } from '../middlewares/validate.js'
import { createOrganizationSchema, updateOrganizationSchema } from '../schemas/api.schemas.js'

const router = Router()

router.get('/', getOrganizations)
router.get('/:id', getOrganizationById)
router.post('/', validate(createOrganizationSchema), createOrganization)
router.put('/:id', validate(updateOrganizationSchema), updateOrganization)
router.delete('/:id', deleteOrganization)

export default router