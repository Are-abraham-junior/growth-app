import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), 'apps/api/.env') });

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL est requis'),
  PORT: z.string().default('3001').transform((val) => parseInt(val, 10)),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  JWT_ACCESS_SECRET: z.string().min(16, 'JWT_ACCESS_SECRET doit faire au moins 16 caractères'),
  JWT_REFRESH_SECRET: z.string().min(16, 'JWT_REFRESH_SECRET doit faire au moins 16 caractères'),
  JWT_ACCESS_EXPIRY: z.string().default('15m'),
  JWT_REFRESH_EXPIRY: z.string().default('7d'),
  LOG_LEVEL: z.string().default('info'),
  GOOGLE_CLIENT_ID: z.string().default(''),
  GOOGLE_CLIENT_SECRET: z.string().default(''),
  GOOGLE_REDIRECT_URI: z.string().default('http://localhost:5173/data-hub/callback/google-analytics'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Configuration d’environnement invalide :', parsed.error.format());
  // Provide helpful fallback in development if DATABASE_URL is not set yet
  if (process.env.NODE_ENV !== 'production' && !process.env.DATABASE_URL) {
    process.env.DATABASE_URL = 'postgresql://localhost:5432/yadec_growth_os';
  }
}

export const env = parsed.success
  ? parsed.data
  : {
      DATABASE_URL: process.env.DATABASE_URL || 'postgresql://localhost:5432/yadec_growth_os',
      PORT: parseInt(process.env.PORT || '3001', 10),
      NODE_ENV: (process.env.NODE_ENV as 'development' | 'test' | 'production') || 'development',
      CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
      JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'yadec-growth-os-super-secret-access-token-key-2026',
      JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'yadec-growth-os-super-secret-refresh-token-key-2026',
      JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || '15m',
      JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '7d',
      LOG_LEVEL: process.env.LOG_LEVEL || 'info',
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
      GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
      GOOGLE_REDIRECT_URI: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5173/data-hub/callback/google-analytics',
    };
