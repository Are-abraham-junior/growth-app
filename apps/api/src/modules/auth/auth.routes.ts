import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateBody } from '../../middleware/validation.middleware.js';
import {
  loginSchema,
  setupSuperAdminSchema,
  refreshTokenSchema,
} from '@yadec/shared';

const router = Router();
const controller = new AuthController();

// Public routes
router.get('/setup-status', controller.getSetupStatus);
router.post('/setup-superadmin', validateBody(setupSuperAdminSchema), controller.setupSuperAdmin);
router.post('/login', validateBody(loginSchema), controller.login);
router.post('/refresh', validateBody(refreshTokenSchema), controller.refresh);
router.post('/logout', controller.logout);

// Authenticated route
router.get('/me', authMiddleware, controller.getMe);

export const authRoutes = router;
