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

// Google Analytics (GA4) OAuth2 & Sync
router.get('/connectors/google-analytics/auth-url', controller.getGoogleAnalyticsAuthUrl);
router.post('/connectors/google-analytics/callback', controller.handleGoogleAnalyticsCallback);
router.get('/connectors/google-analytics/status', controller.getGoogleAnalyticsStatus);
router.post('/connectors/google-analytics/select-property', controller.selectGoogleAnalyticsProperty);
router.post('/connectors/google-analytics/disconnect', controller.disconnectGoogleAnalytics);
router.post('/connectors/google-analytics/sync', controller.syncGoogleAnalyticsData);

export const dataHubRoutes = router;
