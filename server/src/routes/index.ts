import { Router } from 'express'
import activityRoutes from './activity.routes.js'
import organizationRoutes from './organization.routes.js'
import categoryRoutes from './category.routes.js'
import registrationRoutes from './registration.routes.js'

const router = Router()

router.use('/activities', activityRoutes)
router.use('/organizations', organizationRoutes)
router.use('/categories', categoryRoutes)
router.use('/registrations', registrationRoutes)

export default router