import { JwtUserPayload } from '@yadec/shared';
import { PrismaClient } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: JwtUserPayload;
      tenantId?: string;
      prisma?: PrismaClient;
      requestId?: string;
    }
  }
}

export {};
