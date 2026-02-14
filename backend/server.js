import express from 'express'
import cors from 'cors'
import {createServer} from 'http'
import {WebSocketServer} from 'ws'


const app = express()
const PORT = process.env.PORT || 4000
const server = createServer(app)
const wss = new WebSocketServer({server})
const clients = new Set()



app.use(cors())
app.use(express.json())

// WebSocket connection handler
wss.on('connection', (ws,req) => {
    console.log('New WebSocket connection established')
      clients.add(ws)
    // WebSocket message handler
      wss.on('message', (data) => {
        const text = data.toString();
        console.log("WS Message received:", text);
        ws.send(`Echo: ${text}`);
        clients.forEach(client => {
          if(client !== ws && client.readyState === 1) {
            client.send(`Someone said: ${text}`)
          }
        })

      })

      // WebSocket error handler
      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
      })

      // WebSocket close handler
      ws.on('close', () => {
        console.log('WebSocket connection closed');
        clients.delete(ws)
      })
})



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

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
