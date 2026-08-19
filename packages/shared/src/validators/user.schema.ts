import { z } from 'zod';
import { UserRole, UserStatus } from '../enums.js';

export const createUserSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit comporter au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit comporter au moins 2 caractères'),
  email: z.string().email('Format email invalide'),
  password: z.string().min(8, 'Le mot de passe doit comporter au moins 8 caractères'),
  role: z.nativeEnum(UserRole).default(UserRole.ANALYST),
  avatar: z.string().url().optional().nullable(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit comporter au moins 2 caractères').optional(),
  lastName: z.string().min(2, 'Le nom doit comporter au moins 2 caractères').optional(),
  email: z.string().email('Format email invalide').optional(),
  role: z.nativeEnum(UserRole).optional(),
  status: z.nativeEnum(UserStatus).optional(),
  avatar: z.string().url().optional().nullable(),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export const updateProfileSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit comporter au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit comporter au moins 2 caractères'),
  avatar: z.string().url().optional().nullable(),
  preferences: z.record(z.any()).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Mot de passe actuel requis'),
  newPassword: z.string().min(8, 'Le nouveau mot de passe doit comporter au moins 8 caractères'),
});

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
