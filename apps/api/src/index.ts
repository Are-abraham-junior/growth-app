import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';
import { logger } from './utils/logger.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();

  app.listen(env.PORT, () => {
    logger.info(`🚀 YADEC Growth OS™ API démarrée sur le port ${env.PORT} [ENV: ${env.NODE_ENV}]`);
    logger.info(`📡 Health Check: http://localhost:${env.PORT}/health`);
    logger.info(`🔐 Auth API: http://localhost:${env.PORT}/api/v1/auth`);
  });
}

bootstrap().catch((err) => {
  logger.error('Erreur critique lors du démarrage de l’API :', err);
  process.exit(1);
});
