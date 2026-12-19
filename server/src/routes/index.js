import { Router } from 'express';
import { getDbState } from '../config/db.js';
import { isMailConfigured } from '../services/mailService.js';
import profileRoutes from './profileRoutes.js';
import skillRoutes from './skillRoutes.js';
import projectRoutes from './projectRoutes.js';
import certificationRoutes from './certificationRoutes.js';
import experienceRoutes from './experienceRoutes.js';
import achievementRoutes from './achievementRoutes.js';
import educationRoutes from './educationRoutes.js';
import contactRoutes from './contactRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  const db = getDbState();
  res.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: db.state,
    mailConfigured: isMailConfigured(),
  });
});

router.use('/profile', profileRoutes);
router.use('/skills', skillRoutes);
router.use('/projects', projectRoutes);
router.use('/certifications', certificationRoutes);
router.use('/experiences', experienceRoutes);
router.use('/achievements', achievementRoutes);
router.use('/education', educationRoutes);
router.use('/contact', contactRoutes);

export default router;
