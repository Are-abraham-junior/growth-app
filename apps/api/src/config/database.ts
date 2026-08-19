import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});

export async function connectDatabase() {
  try {
    await prisma.$connect();
    console.log('✅ Base de données PostgreSQL connectée avec succès');
  } catch (error) {
    console.warn('⚠️ Avertissement : Impossible de se connecter à PostgreSQL pour le moment.');
    console.warn('Veuillez vérifier votre DATABASE_URL dans apps/api/.env (ex: URL Render.com)');
  }
}
