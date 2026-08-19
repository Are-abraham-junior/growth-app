import { Request, Response, NextFunction } from 'express';
import { UsersService } from './users.service.js';

const usersService = new UsersService();

export class UsersController {
  async listUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await usersService.listUsers(req.tenantId!, req.query as any);
      res.json({ success: true, data: result.items, meta: {
        page: result.page,
        perPage: result.perPage,
        total: result.total,
        totalPages: result.totalPages,
      }});
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.getUserById(req.tenantId!, req.params.id as string);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.createUser(req.tenantId!, req.user!.sub, req.body);
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.updateUser(req.tenantId!, req.user!.sub, req.params.id as string, req.body);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async toggleStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.toggleUserStatus(req.tenantId!, req.user!.sub, req.params.id as string);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.updateProfile(req.user!.sub, req.body);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req: Request, res: Response, next: NextFunction) {
    try {
      await usersService.changePassword(req.user!.sub, req.body);
      res.json({ success: true, message: 'Mot de passe modifié avec succès' });
    } catch (error) {
      next(error);
    }
  }
}
