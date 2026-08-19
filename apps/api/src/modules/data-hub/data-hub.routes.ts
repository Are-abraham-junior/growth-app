import { Router } from 'express';
import { DataHubController } from './data-hub.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { tenantMiddleware } from '../../middleware/tenant.middleware.js';

const router = Router();
const controller = new DataHubController();

router.use(authMiddleware);
router.use(tenantMiddleware);

// Data Quality & Ingestion
router.get('/metrics', controller.getDataQualityMetrics);
router.get('/accounts', controller.getAccounts);
router.get('/accounts/:id', controller.getAccountById);
router.post('/import-csv', controller.ingestCsv);

// Connectors Hub
router.get('/connectors', controller.getConnectors);
router.post('/connectors/:id/sync', controller.syncConnector);

export const dataHubRoutes = router;
