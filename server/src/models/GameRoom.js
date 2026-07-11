import mongoose from 'mongoose';

const playerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    color: { type: String, enum: ['red', 'green', 'yellow', 'blue'], required: true },
    isReady: { type: Boolean, default: false },
    isHost: { type: Boolean, default: false },
  },
  { _id: false }
);

const gameRoomSchema = new mongoose.Schema(
  {
    roomCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    players: {
      type: [playerSchema],
      default: [],
      validate: [(v) => v.length <= 4, 'Room cannot exceed 4 players'],
    },
    status: {
      type: String,
      enum: ['waiting', 'playing', 'finished'],
      default: 'waiting',
    },
    maxPlayers: {
      type: Number,
      default: 4,
      min: 2,
      max: 4,
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    gameState: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true }
);

export const GameRoom = mongoose.model('GameRoom', gameRoomSchema);
