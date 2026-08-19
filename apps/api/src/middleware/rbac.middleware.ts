import { Request, Response, NextFunction } from 'express';
import { UserRole } from '@yadec/shared';
import { ApiError, ErrorCodes } from '../utils/errors.js';

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Authentification requise'));
    }

    // SUPER_ADMIN has access to all routes
    if (req.user.role === UserRole.SUPER_ADMIN) {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          ErrorCodes.FORBIDDEN,
          `Accès refusé. Rôles requis : ${allowedRoles.join(', ')}`
        )
      );
    }

    next();
  };
}
