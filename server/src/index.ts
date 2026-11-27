import 'dotenv/config'
import app from './app.js'

function getPort(): number {
  const port = Number(process.env.PORT ?? '3000')
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.')
  }
  return port
}

const port = getPort()
app.listen(port, (): void => {
  console.log(`VolunteerHub server listening on port ${port}.`)
})
