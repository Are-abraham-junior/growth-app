import { z } from 'zod';
import { UserRole } from '../enums.js';

export const loginSchema = z.object({
  email: z.string().email('Format email invalide').min(1, 'Email requis'),
  password: z.string().min(6, 'Le mot de passe doit comporter au moins 6 caractères'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const setupSuperAdminSchema = z.object({
  organizationName: z.string().min(2, "Le nom de l'organisation doit comporter au moins 2 caractères"),
  currency: z.string().default('XOF'),
  timezone: z.string().default('Africa/Abidjan'),
  firstName: z.string().min(2, 'Le prénom doit comporter au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit comporter au moins 2 caractères'),
  email: z.string().email('Format email invalide').min(1, 'Email requis'),
  password: z.string().min(8, 'Le mot de passe doit comporter au moins 8 caractères'),
});

export type SetupSuperAdminInput = z.infer<typeof setupSuperAdminSchema>;

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token requis'),
});

export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
