import { Router } from 'express';
import { getProfile } from '../controllers/profileController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getProfile);
export default router;
