import { v4 as uuidv4 } from 'uuid';
import { GameRoom } from '../models/GameRoom.js';
import { User } from '../models/User.js';

const COLORS = ['red', 'green', 'yellow', 'blue'];

function generateRoomCode() {
  return uuidv4().replace(/-/g, '').slice(0, 6).toUpperCase();
}

function getNextColor(players) {
  const used = new Set(players.map((p) => p.color));
  return COLORS.find((color) => !used.has(color));
}

export async function createRoom(req, res) {
  try {
    const { maxPlayers = 4, isPrivate = false } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let roomCode = generateRoomCode();
    while (await GameRoom.findOne({ roomCode })) {
      roomCode = generateRoomCode();
    }

    const room = await GameRoom.create({
      roomCode,
      hostId: user._id,
      maxPlayers,
      isPrivate,
      players: [
        {
          userId: user._id,
          username: user.username,
          color: 'red',
          isHost: true,
        },
      ],
    });

    res.status(201).json({ message: 'Room created', room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function joinRoom(req, res) {
  try {
    const { roomCode } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const room = await GameRoom.findOne({ roomCode: roomCode.toUpperCase() });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    if (room.status !== 'waiting') {
      return res.status(400).json({ message: 'Game already in progress' });
    }

    if (room.players.length >= room.maxPlayers) {
      return res.status(400).json({ message: 'Room is full' });
    }

    const alreadyJoined = room.players.some(
      (p) => p.userId.toString() === user._id.toString()
    );

    if (!alreadyJoined) {
      const color = getNextColor(room.players);
      room.players.push({
        userId: user._id,
        username: user.username,
        color,
      });
      await room.save();
    }

    res.json({ message: 'Joined room', room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getRoom(req, res) {
  try {
    const room = await GameRoom.findOne({ roomCode: req.params.roomCode.toUpperCase() });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json({ room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function leaveRoom(req, res) {
  try {
    const room = await GameRoom.findOne({ roomCode: req.params.roomCode.toUpperCase() });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    room.players = room.players.filter(
      (p) => p.userId.toString() !== req.user.id
    );

    if (room.players.length === 0) {
      await GameRoom.deleteOne({ _id: room._id });
      return res.json({ message: 'Room deleted' });
    }

    if (room.hostId.toString() === req.user.id) {
      room.hostId = room.players[0].userId;
      room.players[0].isHost = true;
    }

    await room.save();
    res.json({ message: 'Left room', room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getInviteLink(req, res) {
  try {
    const room = await GameRoom.findOne({ roomCode: req.params.roomCode.toUpperCase() });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const inviteLink = `${clientUrl}/join/${room.roomCode}`;

    res.json({ inviteLink, roomCode: room.roomCode });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
