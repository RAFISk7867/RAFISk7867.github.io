import { Router } from 'express';
import { contactSchema, submitContact } from '../controllers/contactController.js';
import { ensureDb } from '../middleware/ensureDb.js';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();
router.post('/', contactLimiter, ensureDb, validateBody(contactSchema), submitContact);
export default router;
