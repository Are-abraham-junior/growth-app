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
}
