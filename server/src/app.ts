import cors from 'cors'
import express, { type Express } from 'express'
import apiRoutes from './routes/index.js'
import errorHandler from './middlewares/errorHandler.js'

function createApp(): Express {
  const app = express()

  app.use(cors({ origin: 'http://localhost:5173' }))
  app.use(express.json())

  // เชื่อม Routes ทั้งหมดของพาร์ท B-API
  app.use('/api', apiRoutes)

  // จับกรณีเรียก URL ที่ไม่มีอยู่จริง (404)
  app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint not found.' })
  })

  // Error Handler กลางของ Dream (ต้องอยู่ล่างสุดเสมอ)
  app.use(errorHandler)

  return app
}

const app = createApp()

export default app