import { Router } from 'express';
import { getCertifications } from '../controllers/certificationController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getCertifications);
export default router;
