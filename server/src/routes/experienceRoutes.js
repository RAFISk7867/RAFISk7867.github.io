import { Router } from 'express';
import { getExperiences } from '../controllers/experienceController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getExperiences);
export default router;
