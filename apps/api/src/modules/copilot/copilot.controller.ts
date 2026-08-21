import { Request, Response, NextFunction } from 'express';
import { CopilotService, ActionStatus } from './copilot.service.js';

const copilotService = new CopilotService();

export class CopilotController {
  async processChat(req: Request, res: Response, next: NextFunction) {
    try {
      const { message, history } = req.body;
      const data = await copilotService.processChat(req.tenantId!, message || '', history || []);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getActions(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await copilotService.getActions(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async updateActionStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const data = await copilotService.updateActionStatus(req.tenantId!, String(id), status as ActionStatus);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async generateBrief(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = await copilotService.generateBrief(req.tenantId!, String(id));
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
