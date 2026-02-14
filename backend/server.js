import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true, message: 'Backend is running' })
})

// Placeholder for future form submission / WebSocket-related API
app.post('/api/log', (req, res) => {
  const { message } = req.body || {}
  console.log('[API] Received:', message)
  res.json({ received: true, message: message || '' })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
