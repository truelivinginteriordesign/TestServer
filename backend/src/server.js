import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import itemsRouter from './routes/items.js'
import submissionsRouter from './routes/submissions.js'

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use('/api/health', healthRouter)
app.use('/api/items', itemsRouter)
app.use('/api/submissions', submissionsRouter)

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

if (process.env.VERCEL === undefined) {
  app.listen(port, () => {
    console.log(`Backend listening on http://localhost:${port}`)
  })
}

export default app
