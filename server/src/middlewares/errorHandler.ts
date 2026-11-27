import { Prisma } from '@prisma/client'
import type { ErrorRequestHandler } from 'express'

const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next): void => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      response.status(409).json({ error: 'A record with the same unique value already exists.' })
      return
    }

    if (error.code === 'P2025') {
      response.status(404).json({ error: 'The requested record was not found.' })
      return
    }
  }

  console.error('Unhandled server error:', error)
  response.status(500).json({ error: 'Internal server error.' })
}

export default errorHandler
