import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError, ErrorCodes } from '../utils/errors.js';
import { JwtUserPayload } from '@yadec/shared';

export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Jeton d’accès manquant ou invalide'));
  }

  const token = authHeader.substring(7);

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtUserPayload;
    req.user = payload;
    req.tenantId = payload.tenantId;
    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      return next(new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Jeton d’accès expiré'));
    }
    return next(new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Jeton d’accès invalide'));
  }
}
