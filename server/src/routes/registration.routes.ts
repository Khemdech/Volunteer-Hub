import { Router } from 'express'
import {
  getRegistrations,
  createRegistration,
  deleteRegistration,
} from '../controllers/registration.controller.js'
import { validate } from '../middlewares/validate.js'
import { createRegistrationSchema } from '../schemas/api.schemas.js'

const router = Router()

router.get('/', getRegistrations)
router.post('/', validate(createRegistrationSchema), createRegistration)
router.delete('/:id', deleteRegistration)

export default router