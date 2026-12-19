import { Router } from 'express';
import { getSkills } from '../controllers/skillController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getSkills);
export default router;
