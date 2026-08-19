import { Request, Response, NextFunction } from 'express';
import { AdminService } from './admin.service.js';

const adminService = new AdminService();

export class AdminController {
  async getDashboardMetrics(req: Request, res: Response, next: NextFunction) {
    try {
      const metrics = await adminService.getDashboardMetrics(req.tenantId!);
      res.json({ success: true, data: metrics });
    } catch (error) {
      next(error);
    }
  }

  async getAuditLogs(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Math.max(1, parseInt(req.query.page as string) || 1);
      const perPage = Math.min(100, Math.max(1, parseInt(req.query.perPage as string) || 20));
      const logs = await adminService.getAuditLogs(req.tenantId!, page, perPage);
      res.json({ success: true, data: logs.items, meta: {
        page: logs.page,
        perPage: logs.perPage,
        total: logs.total,
        totalPages: logs.totalPages,
      }});
    } catch (error) {
      next(error);
    }
  }
}
