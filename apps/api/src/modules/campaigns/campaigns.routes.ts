import { Router } from 'express';
import { campaignsController } from './campaigns.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

// Endpoints
router.get('/', (req, res, next) => campaignsController.getCampaignsList(req, res, next));
router.get('/kpis', (req, res, next) => campaignsController.getCampaignKpis(req, res, next));
router.get('/alerts', (req, res, next) => campaignsController.getCampaignAlerts(req, res, next));
router.get('/:id', (req, res, next) => campaignsController.getCampaignById(req, res, next));
router.post('/', (req, res, next) => campaignsController.createCampaign(req, res, next));
router.patch('/:id', (req, res, next) => campaignsController.updateCampaign(req, res, next));
router.patch('/:id/status', (req, res, next) => campaignsController.updateCampaignStatus(req, res, next));
router.delete('/:id', (req, res, next) => campaignsController.deleteCampaign(req, res, next));

export const campaignsRoutes = router;
