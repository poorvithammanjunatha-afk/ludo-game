import { Router } from 'express';
import {
  createRoom,
  joinRoom,
  getRoom,
  leaveRoom,
  getInviteLink,
} from '../controllers/room.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/', createRoom);
router.post('/:roomCode/join', joinRoom);
router.get('/:roomCode', getRoom);
router.delete('/:roomCode/leave', leaveRoom);
router.get('/:roomCode/invite', getInviteLink);

export default router;
