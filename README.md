# WebSockets & WebRTC learning

Boilerplate for learning WebSockets and WebRTC (live feed streaming). No WebSockets yet – just Express backend + React frontend with a form and logs.

## Structure

- **backend/** – Express server (future WebSocket/WebRTC server)
- **frontend/** – React (Vite) app with form + log viewer

## Run

**Terminal 1 – backend**

```bash
cd backend
npm install
npm run dev
```

Server: http://localhost:4000

**Terminal 2 – frontend**

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:3000

The form submits to `POST /api/log`; responses show in the logs container. Next step: add WebSockets.
