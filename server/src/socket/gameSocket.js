import { GameRoom } from '../models/GameRoom.js';

function createInitialGameState(players) {
  return {
    currentTurn: 0,
    lastDiceRoll: null,
    winner: null,
    players: players.map((player) => ({
      userId: player.userId,
      color: player.color,
      tokens: Array.from({ length: 4 }, (_, i) => ({
        id: i,
        position: -1,
        isHome: false,
        isFinished: false,
      })),
    })),
  };
}

export function registerGameSocket(io, socket) {
  socket.on('room:join', async ({ roomCode }) => {
    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });
    if (!room) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    socket.join(room.roomCode);
    io.to(room.roomCode).emit('room:updated', { room });
  });

  socket.on('room:ready', async ({ roomCode, isReady }) => {
    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });
    if (!room) return;

    const player = room.players.find(
      (p) => p.userId.toString() === socket.user.id
    );
    if (player) {
      player.isReady = isReady;
      await room.save();
      io.to(room.roomCode).emit('room:updated', { room });
    }
  });

  socket.on('game:start', async ({ roomCode }) => {
    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });
    if (!room || room.hostId.toString() !== socket.user.id) return;

    const allReady = room.players.every((p) => p.isReady);
    if (!allReady || room.players.length < 2) {
      socket.emit('error', { message: 'All players must be ready (min 2 players)' });
      return;
    }

    room.status = 'playing';
    room.gameState = createInitialGameState(room.players);
    await room.save();

    io.to(room.roomCode).emit('game:started', { room, gameState: room.gameState });
  });

  socket.on('game:roll-dice', async ({ roomCode }) => {
    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });
    if (!room?.gameState) return;

    const currentPlayer = room.gameState.players[room.gameState.currentTurn];
    if (currentPlayer.userId.toString() !== socket.user.id) {
      socket.emit('error', { message: 'Not your turn' });
      return;
    }

    const diceValue = Math.floor(Math.random() * 6) + 1;
    room.gameState.lastDiceRoll = diceValue;
    await room.save();

    io.to(room.roomCode).emit('game:dice-rolled', {
      playerId: socket.user.id,
      diceValue,
      gameState: room.gameState,
    });
  });

  socket.on('game:move-token', async ({ roomCode, tokenId }) => {
    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });
    if (!room?.gameState) return;

    const currentPlayer = room.gameState.players[room.gameState.currentTurn];
    if (currentPlayer.userId.toString() !== socket.user.id) return;

    const token = currentPlayer.tokens[tokenId];
    if (!token || room.gameState.lastDiceRoll === null) return;

    if (token.position === -1 && room.gameState.lastDiceRoll === 6) {
      token.position = 0;
    } else if (token.position >= 0) {
      token.position += room.gameState.lastDiceRoll;
    }

    room.gameState.lastDiceRoll = null;
    room.gameState.currentTurn =
      (room.gameState.currentTurn + 1) % room.gameState.players.length;

    await room.save();
    io.to(room.roomCode).emit('game:token-moved', {
      playerId: socket.user.id,
      tokenId,
      gameState: room.gameState,
    });
  });

  socket.on('disconnecting', async () => {
    for (const roomCode of socket.rooms) {
      if (roomCode === socket.id) continue;
      socket.to(roomCode).emit('player:disconnected', {
        userId: socket.user.id,
        username: socket.user.username,
      });
    }
  });
}
