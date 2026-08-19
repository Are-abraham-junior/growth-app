import { Router } from 'express';
import { UsersController } from './users.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';
import { requireRole } from '../../middleware/rbac.middleware.js';
import { validateBody } from '../../middleware/validation.middleware.js';
import {
  UserRole,
  createUserSchema,
  updateUserSchema,
  updateProfileSchema,
  changePasswordSchema,
} from '@yadec/shared';

const router = Router();
const controller = new UsersController();

// All routes require authentication
router.use(authMiddleware);

// User profile self-management routes (all authenticated users)
router.patch('/profile', validateBody(updateProfileSchema), controller.updateProfile);
router.post('/change-password', validateBody(changePasswordSchema), controller.changePassword);

// Organization management routes (Super Admin & Admin only)
router.use(tenantMiddleware);
router.get('/', requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN), controller.listUsers);
router.post('/', requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN), validateBody(createUserSchema), controller.createUser);
router.get('/:id', requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN), controller.getUserById);
router.patch('/:id', requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN), validateBody(updateUserSchema), controller.updateUser);
router.patch('/:id/toggle-status', requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN), controller.toggleStatus);

export const usersRoutes = router;
