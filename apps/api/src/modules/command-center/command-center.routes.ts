import { Router } from 'express';
import { CommandCenterController } from './command-center.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();
const controller = new CommandCenterController();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', controller.getDashboardData);

export const commandCenterRoutes = router;
