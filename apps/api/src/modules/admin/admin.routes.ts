import { Router } from 'express';
import { AdminController } from './admin.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';
import { requireRole } from '../../middleware/rbac.middleware.js';
import { UserRole } from '@yadec/shared';

const router = Router();
const controller = new AdminController();

router.use(authMiddleware);
router.use(tenantMiddleware);
router.use(requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN));

router.get('/metrics', controller.getDashboardMetrics);
router.get('/audit-logs', controller.getAuditLogs);

export const adminRoutes = router;
