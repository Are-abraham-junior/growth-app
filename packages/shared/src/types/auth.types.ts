import { UserRole, UserStatus, PlanType } from '../enums.js';

export interface JwtUserPayload {
  sub: string;
  tenantId: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  iat?: number;
  exp?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthSessionResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    status: UserStatus;
    avatar?: string | null;
    tenantId: string;
    tenant: {
      id: string;
      name: string;
      slug: string;
      plan: PlanType;
      currency: string;
    };
  };
  tokens: AuthTokens;
}

export interface SetupStatusResponse {
  isSetupComplete: boolean;
  userCount: number;
  tenantCount: number;
}
