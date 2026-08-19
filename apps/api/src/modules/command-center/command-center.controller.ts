import { Request, Response, NextFunction } from 'express';
import { CommandCenterService } from './command-center.service.js';

const commandCenterService = new CommandCenterService();

export class CommandCenterController {
  async getDashboardData(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await commandCenterService.getDashboardData(
        req.tenantId!,
        req.query as any
      );
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
