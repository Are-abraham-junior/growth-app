import { Router } from 'express';
import { ForecastController } from './forecast.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();
const controller = new ForecastController();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/summary', controller.getForecastSummary);
router.post('/simulate-levers', controller.simulateLevers);
router.get('/pipeline-health', controller.getPipelineHealth);

export const forecastRoutes = router;
