import { Request, Response, NextFunction } from 'express';
import { ApiError, ErrorCodes } from '../utils/errors.js';
import { logger } from '../utils/logger.js';

export function errorHandler(
  err: Error | ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const requestId = req.requestId || (req.headers['x-request-id'] as string) || 'req_' + Date.now();

  if (err instanceof ApiError) {
    logger.warn(`[${requestId}] ApiError ${err.statusCode} - ${err.code}: ${err.message}`, {
      path: req.path,
      method: req.method,
      details: err.details,
    });

    return res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
        requestId,
      },
    });
  }

  // Unexpected errors
  logger.error(`[${requestId}] Unhandled Error: ${err.message}`, {
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  return res.status(500).json({
    success: false,
    error: {
      code: ErrorCodes.INTERNAL_ERROR,
      message: 'Une erreur interne est survenue sur le serveur',
      requestId,
    },
  });
}
