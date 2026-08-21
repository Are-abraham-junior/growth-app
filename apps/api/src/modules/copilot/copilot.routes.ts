import { Router } from 'express';
import { CopilotController } from './copilot.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();
const controller = new CopilotController();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/chat', controller.processChat);
router.get('/actions', controller.getActions);
router.patch('/actions/:id/status', controller.updateActionStatus);
router.post('/actions/:id/generate-brief', controller.generateBrief);

export const copilotRoutes = router;
