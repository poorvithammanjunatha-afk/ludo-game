# Architecture

## Overview

Online Multiplayer Ludo uses a client-server architecture with real-time communication via WebSockets.

```
┌─────────────┐     REST API      ┌─────────────┐
│   React     │ ◄──────────────► │   Express   │
│   (Vite)    │                   │   Server    │
│   Client    │     Socket.IO     │             │
│             │ ◄──────────────► │  Socket.IO  │
└─────────────┘                   └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │   MongoDB   │
                                  └─────────────┘
```

## Components

### Client (`client/`)

- **Pages**: Home, Login, Signup, Lobby, Game, Leaderboard, Profile
- **Contexts**: AuthContext (JWT), SocketContext (real-time)
- **Services**: REST API client (axios), Socket.IO client

### Server (`server/`)

- **Routes**: Auth, Rooms, Leaderboard
- **Models**: User, GameRoom, PlayerStats
- **Sockets**: Game events (dice, tokens, rooms), Chat events
- **Middleware**: JWT authentication for REST and WebSocket

### Shared (`shared/`)

- Game constants (colors, board size, events)
- Socket event names used by both client and server

## Data Flow

1. User signs up/logs in → receives JWT token
2. Client connects to Socket.IO with JWT in handshake
3. Player creates/joins room via REST API
4. Player enters game room → joins Socket.IO room
5. Host starts game → server initializes game state
6. Players roll dice and move tokens → server validates and broadcasts
7. Chat messages broadcast to all players in room
8. Game end → player stats updated in MongoDB

## Deployment

| Service | Platform | Purpose |
|---------|----------|---------|
| Frontend | Vercel | Static React app |
| Backend | Render | Express + Socket.IO |
| Database | MongoDB Atlas | Persistent storage |
