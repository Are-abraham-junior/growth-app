import { Request, Response, NextFunction } from 'express';
import { DataHubService } from './data-hub.service.js';

const dataHubService = new DataHubService();

export class DataHubController {
  async getDataQualityMetrics(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.getDataQualityMetrics(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getAccounts(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.getAccounts(req.tenantId!, req.query as any);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getAccountById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = await dataHubService.getAccountById(req.tenantId!, id as string);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async ingestCsv(req: Request, res: Response, next: NextFunction) {
    try {
      const { records } = req.body;
      const data = await dataHubService.ingestCsvData(req.tenantId!, records || []);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getConnectors(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.getConnectors(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async syncConnector(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = await dataHubService.syncConnector(req.tenantId!, id as string);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  // ═══════════════════════════════════════════════════════════
  // GOOGLE ANALYTICS (GA4) OAUTH & DATA
  // ═══════════════════════════════════════════════════════════

  async getGoogleAnalyticsAuthUrl(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.sub || 'default-user';
      const authUrl = await dataHubService.getGoogleAnalyticsAuthUrl(req.tenantId!, userId);
      res.json({ success: true, data: { authUrl } });
    } catch (error) {
      next(error);
    }
  }

  async handleGoogleAnalyticsCallback(req: Request, res: Response, next: NextFunction) {
    try {
      const { code, redirectUri } = req.body;
      const data = await dataHubService.handleGoogleAnalyticsCallback(req.tenantId!, code, redirectUri);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getGoogleAnalyticsStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.getGoogleAnalyticsStatus(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async selectGoogleAnalyticsProperty(req: Request, res: Response, next: NextFunction) {
    try {
      const { propertyId, propertyName } = req.body;
      const data = await dataHubService.selectGoogleAnalyticsProperty(req.tenantId!, propertyId, propertyName);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async disconnectGoogleAnalytics(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.disconnectGoogleAnalytics(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async syncGoogleAnalyticsData(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dataHubService.syncGoogleAnalyticsData(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
