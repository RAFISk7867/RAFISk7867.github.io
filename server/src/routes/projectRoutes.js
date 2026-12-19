import { Router } from 'express';
import { getProjects, getProjectBySlug } from '../controllers/projectController.js';
import { ensureDb } from '../middleware/ensureDb.js';

const router = Router();
router.get('/', ensureDb, getProjects);
router.get('/:slug', ensureDb, getProjectBySlug);
export default router;
