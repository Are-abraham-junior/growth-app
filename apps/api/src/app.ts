import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { attachRequestId, requestLogger } from './middleware/request-logger.middleware.js';
import { errorHandler } from './middleware/error-handler.middleware.js';
import { authRoutes } from './modules/auth/auth.routes.js';
import { usersRoutes } from './modules/users/users.routes.js';
import { adminRoutes } from './modules/admin/admin.routes.js';
import { commandCenterRoutes } from './modules/command-center/command-center.routes.js';
import { dataHubRoutes } from './modules/data-hub/data-hub.routes.js';
import { attributionRoutes } from './modules/attribution/attribution.routes.js';
import { forecastRoutes } from './modules/forecast/forecast.routes.js';
import { copilotRoutes } from './modules/copilot/copilot.routes.js';
import { campaignsRoutes } from './modules/campaigns/campaigns.routes.js';

export function createApp() {
  const app = express();

  // Basic security and request parsing
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(attachRequestId);
  app.use(requestLogger);

  // Health check endpoint
  app.get('/health', (_req, res) => {
    res.json({
      status: 'healthy',
      app: 'YADEC Growth OS API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // API v1 routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/users', usersRoutes);
  app.use('/api/v1/admin', adminRoutes);
  app.use('/api/v1/command-center', commandCenterRoutes);
  app.use('/api/v1/data-hub', dataHubRoutes);
  app.use('/api/v1/attribution', attributionRoutes);
  app.use('/api/v1/forecast', forecastRoutes);
  app.use('/api/v1/copilot', copilotRoutes);
  app.use('/api/v1/campaigns', campaignsRoutes);


  // Global Error Handler
  app.use(errorHandler);

  return app;
}
