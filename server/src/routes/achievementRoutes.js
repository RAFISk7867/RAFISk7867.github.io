import { Router } from 'express';
import { getAchievements } from '../controllers/achievementController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getAchievements);
export default router;
