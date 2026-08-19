import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database.js';
import { forTenant } from '@yadec/prisma';
import { ApiError, ErrorCodes } from '../utils/errors.js';

export function tenantMiddleware(req: Request, _res: Response, next: NextFunction) {
  const tenantId = req.tenantId || req.user?.tenantId;

  if (!tenantId) {
    return next(new ApiError(400, ErrorCodes.VALIDATION_ERROR, 'Contexte organisation (tenantId) manquant'));
  }

  // Attach tenant-scoped Prisma client
  req.prisma = prisma.$extends(forTenant(tenantId)) as any;
  next();
}
