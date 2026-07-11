import mongoose from 'mongoose';

const playerStatsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    gamesPlayed: { type: Number, default: 0 },
    gamesWon: { type: Number, default: 0 },
    gamesLost: { type: Number, default: 0 },
    tokensCaptured: { type: Number, default: 0 },
    totalMoves: { type: Number, default: 0 },
    winRate: { type: Number, default: 0 },
    rank: { type: Number, default: 0 },
  },
  { timestamps: true }
);

playerStatsSchema.methods.updateWinRate = function updateWinRate() {
  this.winRate = this.gamesPlayed > 0
    ? Math.round((this.gamesWon / this.gamesPlayed) * 100)
    : 0;
};

export const PlayerStats = mongoose.model('PlayerStats', playerStatsSchema);
