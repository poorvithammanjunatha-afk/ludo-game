import { PlayerStats } from '../models/PlayerStats.js';
import { User } from '../models/User.js';

export async function getLeaderboard(req, res) {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);

    const leaderboard = await PlayerStats.find()
      .sort({ gamesWon: -1, winRate: -1 })
      .limit(limit)
      .populate('userId', 'username avatar');

    res.json({ leaderboard });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getPlayerStats(req, res) {
  try {
    const stats = await PlayerStats.findOne({ userId: req.user.id }).populate(
      'userId',
      'username avatar'
    );

    if (!stats) {
      return res.status(404).json({ message: 'Stats not found' });
    }

    res.json({ stats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getPlayerStatsById(req, res) {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const stats = await PlayerStats.findOne({ userId: user._id });
    res.json({ user: { id: user._id, username: user.username, avatar: user.avatar }, stats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
