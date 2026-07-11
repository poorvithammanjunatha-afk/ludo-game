<<<<<<< HEAD
# Online Multiplayer Ludo

A full-stack real-time multiplayer Ludo game built with React, Node.js, MongoDB, and Socket.IO.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB |
| Real-time | Socket.IO |
| Auth | JWT |
| Deployment | Vercel (client) + Render (server) |
| Version Control | GitHub |

## Features

- Login & Signup (JWT authentication)
- Create Room & Join Room
- Invite Friends (shareable room links)
- Real-time Multiplayer gameplay
- Dice Rolling & Token Movement
- In-game Chat
- Leaderboard & Player Statistics
- Mobile Responsive UI

## Project Structure

```
ludo-game/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── node_modules/
│   ├── package.json
│   └── vite.config.js
│
├── server/
├── shared/
├── docs/
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ludo-game
```

### 2. Setup the server

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```

### 3. Setup the client

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Environment Variables

### Server (`server/.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |
| `CLIENT_URL` | Frontend URL for CORS |

### Client (`client/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL |
| `VITE_SOCKET_URL` | Socket.IO server URL |

## Deployment

### Frontend (Vercel)

1. Connect your GitHub repo to Vercel
2. Set root directory to `client`
3. Add environment variables (`VITE_API_URL`, `VITE_SOCKET_URL`)

### Backend (Render)

1. Create a new Web Service on Render
2. Set root directory to `server`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `server/.env.example`

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| POST | `/api/rooms` | Create game room |
| POST | `/api/rooms/:code/join` | Join room |
| GET | `/api/rooms/:code/invite` | Get invite link |
| GET | `/api/leaderboard` | Get leaderboard |

See [docs/API.md](docs/API.md) and [docs/SOCKET_EVENTS.md](docs/SOCKET_EVENTS.md) for full details.

## License

MIT — see [LICENSE](LICENSE).
=======
# ludo-game
online multiplayer ludo game
>>>>>>> 48d4d3faedc645a1a3a220f4ae734521ed0ca534
