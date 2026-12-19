import { Router } from 'express';
import { getEducation } from '../controllers/educationController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getEducation);
export default router;
