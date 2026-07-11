# Socket.IO Events

Connect with JWT token in handshake:

```js
io('http://localhost:5000', { auth: { token: '<jwt>' } });
```

## Room Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `room:join` | Client → Server | `{ roomCode }` | Join a Socket.IO room |
| `room:updated` | Server → Client | `{ room }` | Room state changed |
| `room:ready` | Client → Server | `{ roomCode, isReady }` | Toggle ready status |

## Game Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `game:start` | Client → Server | `{ roomCode }` | Host starts the game |
| `game:started` | Server → Client | `{ room, gameState }` | Game has started |
| `game:roll-dice` | Client → Server | `{ roomCode }` | Roll the dice |
| `game:dice-rolled` | Server → Client | `{ playerId, diceValue, gameState }` | Dice result |
| `game:move-token` | Client → Server | `{ roomCode, tokenId }` | Move a token |
| `game:token-moved` | Server → Client | `{ playerId, tokenId, gameState }` | Token moved |
| `player:disconnected` | Server → Client | `{ userId, username }` | Player left |

## Chat Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `chat:join` | Client → Server | `{ roomCode }` | Join chat channel |
| `chat:message` | Both | `{ roomCode, message }` / `{ userId, username, message, timestamp }` | Send/receive messages |

## Error Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `error` | Server → Client | `{ message }` | Error notification |
