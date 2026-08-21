import { Router } from 'express';
import { AttributionController } from './attribution.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();
const controller = new AttributionController();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/summary', controller.getAttributionSummary);
router.get('/campaigns', controller.getCampaignsPerformance);
router.post('/simulate-budget', controller.simulateBudget);

export const attributionRoutes = router;
