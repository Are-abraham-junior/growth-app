import { Request, Response, NextFunction } from 'express';
import { ForecastService, ForecastHorizon, ForecastScenario } from './forecast.service.js';

const forecastService = new ForecastService();

export class ForecastController {
  async getForecastSummary(req: Request, res: Response, next: NextFunction) {
    try {
      const horizon = (req.query.horizon as ForecastHorizon) || '90D';
      const scenario = (req.query.scenario as ForecastScenario) || 'REALISTIC';
      const data = await forecastService.getForecastSummary(req.tenantId!, horizon, scenario);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async simulateLevers(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await forecastService.simulateLevers(req.tenantId!, req.body);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getPipelineHealth(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await forecastService.getPipelineHealth(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
