import cors from 'cors'
import express, { type Express } from 'express'
import errorHandler from './middlewares/errorHandler.js'

function createApp(): Express {
  const app = express()

  app.use(cors({ origin: 'http://localhost:5173' }))
  app.use(express.json())
  app.use(errorHandler)

  return app
}

const app = createApp()

export default app
