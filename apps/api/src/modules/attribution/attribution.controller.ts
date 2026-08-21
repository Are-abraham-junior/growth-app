import { Request, Response, NextFunction } from 'express';
import { AttributionService, AttributionModelType } from './attribution.service.js';

const attributionService = new AttributionService();

export class AttributionController {
  async getAttributionSummary(req: Request, res: Response, next: NextFunction) {
    try {
      const model = (req.query.model as AttributionModelType) || 'MARKOV_DATA_DRIVEN';
      const data = await attributionService.getAttributionSummary(req.tenantId!, model);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getCampaignsPerformance(req: Request, res: Response, next: NextFunction) {
    try {
      const model = (req.query.model as AttributionModelType) || 'MARKOV_DATA_DRIVEN';
      const data = await attributionService.getCampaignsPerformance(req.tenantId!, model);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async simulateBudget(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await attributionService.simulateBudget(req.tenantId!, req.body);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
