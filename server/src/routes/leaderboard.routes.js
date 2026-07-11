import { Router } from 'express';
import {
  getLeaderboard,
  getPlayerStats,
  getPlayerStatsById,
} from '../controllers/leaderboard.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', getLeaderboard);
router.get('/me', authenticate, getPlayerStats);
router.get('/:userId', getPlayerStatsById);

export default router;
