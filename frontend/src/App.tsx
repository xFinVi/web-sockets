import { useState } from 'react'

type LogEntry = {
  id: number
  time: string
  message: string
  source: 'user' | 'api'
}

function formatTime() {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
}

function App() {
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState<LogEntry[]>([])

  const addLog = (message: string, source: LogEntry['source']) => {
    setLogs((prev) => [
      ...prev,
      { id: Date.now(), time: formatTime(), message, source }
    ])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const message = input.trim()
    if (!message) return

    addLog(message, 'user')
    setInput('')

    try {
      const res = await fetch('/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      const data = await res.json()
      addLog(`API responded: ${JSON.stringify(data)}`, 'api')
    } catch (err) {
      addLog(`Error: ${err instanceof Error ? err.message : 'Request failed'}`, 'api')
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>WebSockets learning</h1>
      <p style={{ color: '#888', marginBottom: '2rem', fontSize: '0.95rem' }}>
        Boilerplate – form + logs. WebSockets next.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem'
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: '0.6rem 0.8rem',
            fontSize: 1,
            border: '1px solid #333',
            borderRadius: 6,
            background: '#16213e',
            color: '#eee'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '0.6rem 1.2rem',
            background: '#0f3460',
            border: '1px solid #1a1a2e',
            borderRadius: 6,
            color: '#eee',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          Submit
        </button>
      </form>

      <section>
        <h2 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#aaa' }}>
          Logs
        </h2>
        <div
          style={{
            background: '#0d0d1a',
            border: '1px solid #333',
            borderRadius: 8,
            padding: '1rem',
            minHeight: 200,
            maxHeight: 400,
            overflowY: 'auto',
            fontFamily: 'monospace',
            fontSize: '0.85rem'
          }}
        >
          {logs.length === 0 ? (
            <span style={{ color: '#555' }}>No logs yet. Submit something above.</span>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                style={{
                  marginBottom: '0.5rem',
                  color: log.source === 'user' ? '#7dd3fc' : '#86efac'
                }}
              >
                <span style={{ color: '#666', marginRight: '0.5rem' }}>
                  [{log.time}]
                </span>
                <span style={{ marginRight: '0.25rem' }}>
                  {log.source === 'user' ? '→' : '←'}
                </span>
                {log.message}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

export default App
