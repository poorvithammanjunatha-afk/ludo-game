# REST API Reference

Base URL: `http://localhost:5000` (development)

All protected routes require: `Authorization: Bearer <token>`

## Authentication

### POST `/api/auth/signup`

Register a new user.

**Body:**
```json
{
  "username": "player1",
  "email": "player@example.com",
  "password": "secret123"
}
```

**Response:** `201` — `{ token, user }`

### POST `/api/auth/login`

Login existing user.

**Body:**
```json
{
  "email": "player@example.com",
  "password": "secret123"
}
```

**Response:** `200` — `{ token, user }`

### GET `/api/auth/profile`

Get authenticated user profile and stats.

**Response:** `200` — `{ user, stats }`

## Rooms

### POST `/api/rooms`

Create a new game room.

**Body (optional):**
```json
{
  "maxPlayers": 4,
  "isPrivate": false
}
```

**Response:** `201` — `{ room }`

### POST `/api/rooms/:roomCode/join`

Join an existing room.

**Response:** `200` — `{ room }`

### GET `/api/rooms/:roomCode`

Get room details.

**Response:** `200` — `{ room }`

### DELETE `/api/rooms/:roomCode/leave`

Leave a room.

**Response:** `200` — `{ room }` or `{ message: "Room deleted" }`

### GET `/api/rooms/:roomCode/invite`

Get shareable invite link.

**Response:** `200` — `{ inviteLink, roomCode }`

## Leaderboard

### GET `/api/leaderboard`

Get top players. Query: `?limit=10`

**Response:** `200` — `{ leaderboard }`

### GET `/api/leaderboard/me`

Get authenticated player's stats.

**Response:** `200` — `{ stats }`

### GET `/api/leaderboard/:userId`

Get stats for a specific player.

**Response:** `200` — `{ user, stats }`

## Health

### GET `/api/health`

**Response:** `200` — `{ status: "ok", service: "ludo-server" }`
