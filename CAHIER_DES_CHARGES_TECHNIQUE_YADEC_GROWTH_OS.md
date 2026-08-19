# CAHIER DES CHARGES TECHNIQUE

# YADEC Growth OS™

## Revenue Marketing Intelligence & Growth Operating System

**Version 1.0 — Spécifications Techniques | Août 2026**
**YADEC Consulting — Architecte de Croissance™**

---

# Table des matières

1. [Résumé technique](#1-résumé-technique)
2. [Stack technologique](#2-stack-technologique)
3. [Architecture système](#3-architecture-système)
4. [Structure du monorepo](#4-structure-du-monorepo)
5. [Modèle de données (Prisma Schema)](#5-modèle-de-données-prisma-schema)
6. [Architecture API REST](#6-architecture-api-rest)
7. [Authentification & Autorisation](#7-authentification--autorisation)
8. [Multi-tenancy & Isolation des données](#8-multi-tenancy--isolation-des-données)
9. [Architecture front-end](#9-architecture-front-end)
10. [AI Growth Copilot — Architecture technique](#10-ai-growth-copilot--architecture-technique)
11. [Jobs asynchrones & Event Processing](#11-jobs-asynchrones--event-processing)
12. [Connecteurs & Intégrations](#12-connecteurs--intégrations)
13. [Sécurité](#13-sécurité)
14. [Observabilité & Monitoring](#14-observabilité--monitoring)
15. [Déploiement & Infrastructure](#15-déploiement--infrastructure)
16. [CI/CD Pipeline](#16-cicd-pipeline)
17. [Internationalisation](#17-internationalisation)
18. [Stratégie de tests](#18-stratégie-de-tests)
19. [Performance & Scalabilité](#19-performance--scalabilité)
20. [Phasage technique](#20-phasage-technique)
21. [Conventions & Standards](#21-conventions--standards)
22. [Annexes](#22-annexes)

---

# 1. Résumé technique

YADEC Growth OS™ est une application SaaS multi-tenant construite sur une architecture monorepo TypeScript full-stack. Le système est conçu pour ingérer, normaliser et unifier les données marketing/commerciales/client provenant de sources multiples, puis les transformer en intelligence actionnable via des moteurs d'attribution, de forecast et de recommandation IA.

### Principes directeurs

| Principe | Implémentation |
| --- | --- |
| **Type-safety end-to-end** | TypeScript strict, types Prisma générés, Zod validation |
| **Multi-tenant by default** | `tenantId` sur chaque table, RLS PostgreSQL, middleware Express |
| **API-first** | REST OpenAPI/Swagger, versionning `/api/v1/` |
| **Separation of concerns** | Repository → Service → Controller pattern |
| **Explicabilité IA** | Chaque recommandation traçable jusqu'aux données source |
| **Fail-closed security** | RBAC strict, audit logs, chiffrement systématique |

---

# 2. Stack technologique

## 2.1 Core Stack

| Couche | Technologie | Version | Justification |
| --- | --- | --- | --- |
| **Front-end** | React.js + TypeScript | React 19.x | Performance, écosystème mature |
| **Build tool** | Vite | 6.x | HMR ultra-rapide, plugin ecosystem |
| **Routing** | React Router | v7.x | SPA routing, nested routes, loaders |
| **State management** | Zustand | 5.x | Léger, TypeScript-first |
| **Data fetching** | TanStack Query (React Query) | v5.x | Cache, invalidation, optimistic updates |
| **UI Components** | shadcn/ui + Tailwind CSS | v4.x | Headless, premium B2B, customisable |
| **Charts** | Recharts | 2.x | Déclaratif, React-natif |
| **Back-end** | Express.js + TypeScript | 5.x | Middleware pipeline, flexibilité |
| **ORM** | Prisma | 6.x | Type-safe queries, migrations auto |
| **Base de données** | PostgreSQL | 16.x | ACID, RLS, JSON, full-text search |
| **Cache / Queue** | Redis + BullMQ | 7.x / 5.x | Jobs async, cache, pub/sub |
| **AI Provider** | Anthropic Claude API | Claude 4 | Français natif, compréhension contextuelle |
| **Monorepo** | Turborepo | 2.x | Builds parallèles, cache distribué |
| **i18n** | i18next + react-i18next | 25.x | Standard industrie, pluriel, FCFA |

## 2.2 Outillage & DevOps

| Outil | Usage |
| --- | --- |
| **GitHub Actions** | CI/CD pipeline |
| **Render.com** | Hébergement (Web Services, PostgreSQL, Redis) |
| **Sentry** | Error tracking & performance monitoring |
| **Winston + Morgan** | Logging structuré Express |
| **Vitest** | Tests unitaires et d'intégration |
| **Playwright** | Tests E2E |
| **Swagger / OpenAPI** | Documentation API auto-générée |
| **Husky + lint-staged** | Git hooks (lint, format, type-check pre-commit) |
| **ESLint + Prettier** | Linting et formatage |

---

# 3. Architecture système

## 3.1 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENTS                                     │
│   Browser (React SPA)  │  Mobile (responsive)  │  API consumers     │
└───────────────┬─────────────────────────────────────────────────────┘
                │ HTTPS
┌───────────────▼─────────────────────────────────────────────────────┐
│                    RENDER.COM — Web Service (API)                    │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                     Express.js API Gateway                    │   │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────────┐  │   │
│  │  │ Auth MW  │ │ Tenant   │ │ Rate     │ │ Request Logger  │  │   │
│  │  │ (JWT)    │ │ Resolver │ │ Limiter  │ │ (Morgan)        │  │   │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────────────┘  │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                       │
│  ┌──────────────────────────▼───────────────────────────────────┐   │
│  │                     CONTROLLER LAYER                          │   │
│  │  CommandCenter │ Customer360 │ Attribution │ Forecast │ ...   │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                       │
│  ┌──────────────────────────▼───────────────────────────────────┐   │
│  │                      SERVICE LAYER                            │   │
│  │  RevenueService │ AttributionService │ ForecastService │ ...  │   │
│  └───────┬──────────────────┬──────────────────┬────────────────┘   │
│          │                  │                  │                     │
│  ┌───────▼─────┐  ┌────────▼──────┐  ┌───────▼─────────┐          │
│  │ Repository  │  │ AI Service    │  │ Connector       │          │
│  │ Layer       │  │ (Claude API)  │  │ Service         │          │
│  │ (Prisma)    │  │               │  │ (HubSpot, etc.) │          │
│  └───────┬─────┘  └───────────────┘  └─────────────────┘          │
│          │                                                          │
└──────────┼──────────────────────────────────────────────────────────┘
           │
┌──────────▼──────────────────────────────────────────────────────────┐
│                    RENDER.COM — Data Layer                           │
│  ┌──────────────────┐    ┌──────────────────────────┐               │
│  │  PostgreSQL 16    │    │  Redis 7                  │              │
│  │  • Multi-tenant   │    │  • BullMQ job queues      │              │
│  │  • RLS policies   │    │  • Session cache          │              │
│  │  • Full-text      │    │  • Rate limiting state    │              │
│  │  • JSONB columns  │    │  • Real-time pub/sub      │              │
│  └──────────────────┘    └──────────────────────────┘               │
└─────────────────────────────────────────────────────────────────────┘
```

## 3.2 Architecture en couches (détail)

```
┌──────────────────────────────────────────┐
│           PRESENTATION LAYER             │  React SPA (Vite)
│  Components → Pages → Layouts            │  shadcn/ui + Recharts
│  Zustand stores + TanStack Query         │
└──────────────────┬───────────────────────┘
                   │ HTTP / REST
┌──────────────────▼───────────────────────┐
│            TRANSPORT LAYER               │  Express Routers
│  Routes → Middleware → Controllers       │  Zod validation
│  OpenAPI auto-doc                        │
├──────────────────────────────────────────┤
│            BUSINESS LAYER                │  Services
│  Attribution Engine                      │  Forecast Engine
│  Opportunity Scanner                     │  Copilot Orchestrator
│  Action Engine                           │  Campaign Engine
├──────────────────────────────────────────┤
│            DATA ACCESS LAYER             │  Repositories
│  Prisma Client (RLS-extended)            │  Type-safe queries
│  Transaction management                  │
├──────────────────────────────────────────┤
│            INFRASTRUCTURE LAYER          │  External I/O
│  PostgreSQL │ Redis │ Claude API          │
│  HubSpot │ Meta Ads │ Google Ads          │
│  Brevo │ WhatsApp │ n8n                   │
└──────────────────────────────────────────┘
```

---

# 4. Structure du monorepo

```
yadec-growth-os/
├── turbo.json                          # Turborepo config
├── package.json                        # Root workspace config
├── tsconfig.base.json                  # Shared TypeScript config
├── .github/
│   └── workflows/
│       ├── ci.yml                      # Lint, type-check, test
│       └── deploy.yml                  # Deploy to Render.com
│
├── apps/
│   ├── web/                            # React SPA (Vite)
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   ├── index.html
│   │   ├── public/
│   │   └── src/
│   │       ├── main.tsx                # Entry point
│   │       ├── App.tsx                 # Root component + router
│   │       ├── assets/                 # Static assets
│   │       ├── components/
│   │       │   ├── ui/                 # shadcn/ui components
│   │       │   ├── layout/            # Shell, Sidebar, Navbar
│   │       │   ├── charts/            # Recharts wrappers
│   │       │   ├── forms/             # Form components
│   │       │   └── common/            # Shared components
│   │       ├── features/              # Feature-based modules
│   │       │   ├── command-center/
│   │       │   │   ├── components/
│   │       │   │   ├── hooks/
│   │       │   │   ├── api/
│   │       │   │   └── types.ts
│   │       │   ├── customer-360/
│   │       │   ├── attribution/
│   │       │   ├── forecast/
│   │       │   ├── opportunity-scanner/
│   │       │   ├── copilot/
│   │       │   ├── action-center/
│   │       │   ├── campaigns/
│   │       │   ├── automation/
│   │       │   ├── data-hub/
│   │       │   └── admin/
│   │       ├── hooks/                  # Shared hooks
│   │       ├── lib/                    # Utilities, API client
│   │       │   ├── api-client.ts       # Axios/fetch wrapper
│   │       │   ├── auth.ts             # Auth helpers
│   │       │   └── utils.ts
│   │       ├── stores/                 # Zustand stores
│   │       │   ├── auth.store.ts
│   │       │   ├── tenant.store.ts
│   │       │   └── ui.store.ts
│   │       ├── routes/                 # Route definitions
│   │       ├── i18n/                   # i18next config + locales
│   │       │   ├── config.ts
│   │       │   └── locales/
│   │       │       ├── fr/
│   │       │       └── en/
│   │       └── styles/
│   │           └── globals.css
│   │
│   └── api/                            # Express.js API server
│       ├── tsconfig.json
│       ├── package.json
│       └── src/
│           ├── index.ts                # Server entry point
│           ├── app.ts                  # Express app setup
│           ├── config/
│           │   ├── env.ts              # Environment validation (Zod)
│           │   ├── database.ts         # Prisma client init
│           │   ├── redis.ts            # Redis connection
│           │   ├── claude.ts           # Claude API config
│           │   └── swagger.ts          # OpenAPI config
│           ├── middleware/
│           │   ├── auth.middleware.ts          # JWT verification
│           │   ├── tenant.middleware.ts        # Tenant resolution + RLS
│           │   ├── rbac.middleware.ts          # Role-based access
│           │   ├── rate-limit.middleware.ts    # Redis-backed rate limiting
│           │   ├── validation.middleware.ts    # Zod schema validation
│           │   ├── error-handler.middleware.ts # Global error handler
│           │   └── request-logger.middleware.ts # Morgan + Winston
│           ├── modules/                # Domain modules
│           │   ├── auth/
│           │   │   ├── auth.controller.ts
│           │   │   ├── auth.service.ts
│           │   │   ├── auth.routes.ts
│           │   │   ├── auth.schema.ts    # Zod validation schemas
│           │   │   └── auth.types.ts
│           │   ├── command-center/
│           │   │   ├── command-center.controller.ts
│           │   │   ├── command-center.service.ts
│           │   │   ├── command-center.routes.ts
│           │   │   └── command-center.schema.ts
│           │   ├── customers/
│           │   ├── attribution/
│           │   ├── forecast/
│           │   ├── opportunities/
│           │   ├── copilot/
│           │   ├── actions/
│           │   ├── campaigns/
│           │   ├── automation/
│           │   ├── data-hub/
│           │   ├── connectors/
│           │   └── admin/
│           ├── repositories/           # Data access layer
│           │   ├── base.repository.ts  # Abstract CRUD
│           │   ├── customer.repository.ts
│           │   ├── campaign.repository.ts
│           │   ├── opportunity.repository.ts
│           │   └── ...
│           ├── services/               # Shared services
│           │   ├── ai/
│           │   │   ├── claude.service.ts
│           │   │   ├── prompts/
│           │   │   └── ai.types.ts
│           │   ├── connectors/
│           │   │   ├── base.connector.ts
│           │   │   ├── hubspot.connector.ts
│           │   │   ├── meta-ads.connector.ts
│           │   │   ├── google-ads.connector.ts
│           │   │   └── brevo.connector.ts
│           │   ├── queue/
│           │   │   ├── queue.service.ts
│           │   │   ├── workers/
│           │   │   │   ├── sync.worker.ts
│           │   │   │   ├── attribution.worker.ts
│           │   │   │   ├── forecast.worker.ts
│           │   │   │   └── scoring.worker.ts
│           │   │   └── jobs.ts
│           │   └── email/
│           │       └── email.service.ts
│           ├── utils/
│           │   ├── errors.ts           # Custom error classes
│           │   ├── logger.ts           # Winston config
│           │   ├── pagination.ts       # Cursor/offset pagination
│           │   └── crypto.ts           # Encryption helpers
│           └── types/
│               ├── express.d.ts        # Express request augmentation
│               └── global.d.ts
│
├── packages/
│   ├── shared/                         # Shared TypeScript code
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── src/
│   │       ├── types/                  # Shared type definitions
│   │       │   ├── api.types.ts        # API request/response types
│   │       │   ├── domain.types.ts     # Domain entities
│   │       │   ├── auth.types.ts       # Auth-related types
│   │       │   └── enums.ts            # Shared enumerations
│   │       ├── constants/              # Shared constants
│   │       │   ├── currencies.ts       # FCFA, devises africaines
│   │       │   ├── permissions.ts      # RBAC permission map
│   │       │   └── kpi.ts             # KPI definitions
│   │       ├── validators/             # Zod schemas partagés
│   │       │   ├── campaign.schema.ts
│   │       │   ├── customer.schema.ts
│   │       │   └── common.schema.ts
│   │       └── utils/                  # Pure utility functions
│   │           ├── currency.ts         # Currency formatting
│   │           ├── date.ts             # Date helpers
│   │           └── math.ts             # Attribution calculations
│   │
│   ├── prisma/                         # Prisma package
│   │   ├── package.json
│   │   ├── schema.prisma               # Schema principal
│   │   ├── migrations/                 # Migration history
│   │   ├── seed.ts                     # Database seeding
│   │   └── extensions/
│   │       └── tenant.extension.ts     # RLS Prisma Client extension
│   │
│   └── eslint-config/                  # Shared ESLint config
│       └── index.js
│
├── .env.example                        # Environment template
├── .gitignore
├── .prettierrc
└── README.md
```

---

# 5. Modèle de données (Prisma Schema)

## 5.1 Configuration Prisma

```prisma
// packages/prisma/schema.prisma

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client"
  output   = "./generated"
}
```

## 5.2 Modèles Core — Multi-tenant Foundation

```prisma
// ═══════════════════════════════════════════════════════════
// TENANT & AUTH
// ═══════════════════════════════════════════════════════════

model Tenant {
  id           String   @id @default(uuid()) @db.Uuid
  name         String
  slug         String   @unique
  domain       String?  @unique
  logo         String?
  currency     String   @default("XOF")         // FCFA
  timezone     String   @default("Africa/Abidjan")
  locale       String   @default("fr")
  plan         PlanType @default(TRIAL)
  status       TenantStatus @default(ACTIVE)
  settings     Json?                             // Tenant-specific config
  onboardingCompleted Boolean @default(false)
  trialEndsAt  DateTime?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  users        User[]
  accounts     Account[]
  contacts     Contact[]
  campaigns    Campaign[]
  channels     Channel[]
  interactions Interaction[]
  leads        Lead[]
  opportunities Opportunity[]
  sales        Sale[]
  transactions Transaction[]
  segments     Segment[]
  scores       Score[]
  touchpoints  AttributionTouchpoint[]
  forecasts    Forecast[]
  recommendations Recommendation[]
  actions      GrowthAction[]
  workflows    Workflow[]
  connectors   Connector[]
  auditLogs    AuditLog[]
  objectives   Objective[]
  contents     Content[]
  kpiAlerts    KpiAlert[]

  @@index([slug])
  @@map("tenants")
}

enum PlanType {
  TRIAL
  STARTER
  GROWTH
  ENTERPRISE
}

enum TenantStatus {
  ACTIVE
  SUSPENDED
  CHURNED
}

model User {
  id           String   @id @default(uuid()) @db.Uuid
  tenantId     String   @db.Uuid
  email        String
  passwordHash String
  firstName    String
  lastName     String
  avatar       String?
  role         UserRole @default(ANALYST)
  status       UserStatus @default(ACTIVE)
  mfaEnabled   Boolean  @default(false)
  mfaSecret    String?
  lastLoginAt  DateTime?
  preferences  Json?                         // UI prefs, language, etc.
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  tenant        Tenant         @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  refreshTokens RefreshToken[]
  auditLogs     AuditLog[]
  assignedActions GrowthAction[] @relation("ActionAssignee")
  createdActions  GrowthAction[] @relation("ActionCreator")
  copilotSessions CopilotSession[]

  @@unique([tenantId, email])
  @@index([tenantId])
  @@map("users")
}

enum UserRole {
  SUPER_ADMIN      // Platform-level admin
  ADMIN            // Tenant admin
  CMO              // Strategic access
  DG               // Read-only strategic
  COMMERCIAL_DIR   // Pipeline + opportunities
  DIGITAL_MANAGER  // Campaigns + automation
  ANALYST          // Dashboards + analytics
  VIEWER           // Read-only
}

enum UserStatus {
  ACTIVE
  INVITED
  DISABLED
}

model RefreshToken {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid
  token     String   @unique
  expiresAt DateTime
  revokedAt DateTime?
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([token])
  @@index([userId])
  @@map("refresh_tokens")
}
```

## 5.3 Modèles Data Hub & Customer 360

```prisma
// ═══════════════════════════════════════════════════════════
// DATA HUB & CUSTOMER 360
// ═══════════════════════════════════════════════════════════

model Account {
  id             String   @id @default(uuid()) @db.Uuid
  tenantId       String   @db.Uuid
  externalId     String?                    // CRM ID
  name           String
  industry       String?
  size           CompanySize?
  website        String?
  country        String?
  city           String?
  region         String?
  annualRevenue  Decimal? @db.Decimal(15, 2)
  status         AccountStatus @default(ACTIVE)
  dataQuality    Float?   @default(0)       // 0-100 completeness score
  metadata       Json?                       // Flexible extra fields
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  tenant         Tenant       @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contacts       Contact[]
  opportunities  Opportunity[]
  sales          Sale[]
  interactions   Interaction[]

  @@unique([tenantId, externalId])
  @@index([tenantId])
  @@index([tenantId, name])
  @@map("accounts")
}

enum CompanySize {
  MICRO        // 1-10
  SMALL        // 11-50
  MEDIUM       // 51-250
  LARGE        // 251-1000
  ENTERPRISE   // 1000+
}

enum AccountStatus {
  PROSPECT
  ACTIVE
  INACTIVE
  CHURNED
}

model Contact {
  id              String   @id @default(uuid()) @db.Uuid
  tenantId        String   @db.Uuid
  accountId       String?  @db.Uuid
  externalId      String?                  // CRM Contact ID
  email           String?
  phone           String?
  firstName       String?
  lastName        String?
  jobTitle        String?
  source          String?                  // Original lead source
  consentEmail    Boolean  @default(false)
  consentSms      Boolean  @default(false)
  consentWhatsapp Boolean  @default(false)
  engagementScore Float?   @default(0)
  revenuePotentialScore Float? @default(0)
  churnRiskScore  Float?   @default(0)
  upsellPotential Float?   @default(0)
  dataQuality     Float?   @default(0)
  lastActivityAt  DateTime?
  metadata        Json?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  tenant       Tenant        @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  account      Account?      @relation(fields: [accountId], references: [id], onDelete: SetNull)
  interactions Interaction[]
  leads        Lead[]
  scores       Score[]
  touchpoints  AttributionTouchpoint[]
  segmentMemberships SegmentMembership[]

  @@unique([tenantId, externalId])
  @@unique([tenantId, email])
  @@index([tenantId])
  @@index([tenantId, accountId])
  @@index([tenantId, engagementScore])
  @@map("contacts")
}

model Interaction {
  id          String   @id @default(uuid()) @db.Uuid
  tenantId    String   @db.Uuid
  contactId   String?  @db.Uuid
  accountId   String?  @db.Uuid
  campaignId  String?  @db.Uuid
  channelId   String?  @db.Uuid
  contentId   String?  @db.Uuid
  type        InteractionType
  source      String                      // hubspot, meta_ads, ga4, etc.
  action      String                      // click, open, visit, form_submit, etc.
  properties  Json?                       // Flexible interaction data
  revenue     Decimal? @db.Decimal(15, 2) // Direct revenue if applicable
  occurredAt  DateTime
  createdAt   DateTime @default(now())

  tenant    Tenant    @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contact   Contact?  @relation(fields: [contactId], references: [id], onDelete: SetNull)
  account   Account?  @relation(fields: [accountId], references: [id], onDelete: SetNull)
  campaign  Campaign? @relation(fields: [campaignId], references: [id], onDelete: SetNull)
  channel   Channel?  @relation(fields: [channelId], references: [id], onDelete: SetNull)
  content   Content?  @relation(fields: [contentId], references: [id], onDelete: SetNull)
  touchpoints AttributionTouchpoint[]

  @@index([tenantId, occurredAt])
  @@index([tenantId, contactId])
  @@index([tenantId, campaignId])
  @@index([tenantId, type])
  @@map("interactions")
}

enum InteractionType {
  EMAIL_SENT
  EMAIL_OPENED
  EMAIL_CLICKED
  AD_IMPRESSION
  AD_CLICK
  PAGE_VIEW
  FORM_SUBMISSION
  MEETING
  CALL
  WHATSAPP_MESSAGE
  SMS
  SOCIAL_ENGAGEMENT
  CONTENT_DOWNLOAD
  WEBINAR_ATTENDANCE
  PURCHASE
  SUPPORT_TICKET
  CUSTOM
}
```

## 5.4 Modèles Revenue & Attribution

```prisma
// ═══════════════════════════════════════════════════════════
// REVENUE PIPELINE
// ═══════════════════════════════════════════════════════════

model Lead {
  id             String     @id @default(uuid()) @db.Uuid
  tenantId       String     @db.Uuid
  contactId      String     @db.Uuid
  campaignId     String?    @db.Uuid
  channelId      String?    @db.Uuid
  status         LeadStatus @default(NEW)
  score          Float?     @default(0)
  source         String?
  qualifiedAt    DateTime?
  convertedAt    DateTime?
  metadata       Json?
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt

  tenant      Tenant       @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contact     Contact      @relation(fields: [contactId], references: [id], onDelete: Cascade)
  campaign    Campaign?    @relation(fields: [campaignId], references: [id], onDelete: SetNull)
  channel     Channel?     @relation(fields: [channelId], references: [id], onDelete: SetNull)
  opportunity Opportunity?

  @@index([tenantId, status])
  @@index([tenantId, createdAt])
  @@map("leads")
}

enum LeadStatus {
  NEW
  CONTACTED
  MQL           // Marketing Qualified Lead
  SQL           // Sales Qualified Lead
  CONVERTED
  LOST
  DISQUALIFIED
}

model Opportunity {
  id               String            @id @default(uuid()) @db.Uuid
  tenantId         String            @db.Uuid
  accountId        String?           @db.Uuid
  leadId           String?           @unique @db.Uuid
  externalId       String?
  name             String
  amount           Decimal           @db.Decimal(15, 2)
  currency         String            @default("XOF")
  stage            OpportunityStage  @default(PROSPECTING)
  probability      Float?            @default(0)      // 0-100
  expectedCloseDate DateTime?
  actualCloseDate  DateTime?
  owner            String?                             // Commercial name/ID
  source           OpportunitySource @default(MARKETING)
  lostReason       String?
  metadata         Json?
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt

  tenant      Tenant    @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  account     Account?  @relation(fields: [accountId], references: [id], onDelete: SetNull)
  lead        Lead?     @relation(fields: [leadId], references: [id], onDelete: SetNull)
  sales       Sale[]
  touchpoints AttributionTouchpoint[]

  @@unique([tenantId, externalId])
  @@index([tenantId, stage])
  @@index([tenantId, expectedCloseDate])
  @@index([tenantId, createdAt])
  @@map("opportunities")
}

enum OpportunityStage {
  PROSPECTING
  QUALIFICATION
  PROPOSAL
  NEGOTIATION
  CLOSED_WON
  CLOSED_LOST
}

enum OpportunitySource {
  MARKETING
  SALES
  REFERRAL
  PARTNER
  ORGANIC
}

model Sale {
  id             String   @id @default(uuid()) @db.Uuid
  tenantId       String   @db.Uuid
  opportunityId  String?  @db.Uuid
  accountId      String   @db.Uuid
  amount         Decimal  @db.Decimal(15, 2)
  currency       String   @default("XOF")
  saleDate       DateTime
  product        String?
  category       String?
  isRecurring    Boolean  @default(false)
  metadata       Json?
  createdAt      DateTime @default(now())

  tenant      Tenant       @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  opportunity Opportunity? @relation(fields: [opportunityId], references: [id], onDelete: SetNull)
  account     Account      @relation(fields: [accountId], references: [id], onDelete: Cascade)
  transactions Transaction[]

  @@index([tenantId, saleDate])
  @@index([tenantId, accountId])
  @@map("sales")
}

model Transaction {
  id         String          @id @default(uuid()) @db.Uuid
  tenantId   String          @db.Uuid
  saleId     String?         @db.Uuid
  amount     Decimal         @db.Decimal(15, 2)
  currency   String          @default("XOF")
  type       TransactionType
  reference  String?
  occurredAt DateTime
  metadata   Json?
  createdAt  DateTime        @default(now())

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  sale   Sale?  @relation(fields: [saleId], references: [id], onDelete: SetNull)

  @@index([tenantId, occurredAt])
  @@map("transactions")
}

enum TransactionType {
  INVOICE
  PAYMENT
  REFUND
  CREDIT_NOTE
}

// ═══════════════════════════════════════════════════════════
// ATTRIBUTION ENGINE
// ═══════════════════════════════════════════════════════════

model AttributionTouchpoint {
  id              String          @id @default(uuid()) @db.Uuid
  tenantId        String          @db.Uuid
  contactId       String?         @db.Uuid
  opportunityId   String?         @db.Uuid
  interactionId   String?         @db.Uuid
  campaignId      String?         @db.Uuid
  channelId       String?         @db.Uuid
  model           AttributionModel
  position        TouchpointPosition
  weight          Float                       // 0.0 - 1.0
  attributedRevenue Decimal? @db.Decimal(15, 2)
  occurredAt      DateTime
  calculatedAt    DateTime @default(now())
  metadata        Json?                       // Calculation trace

  tenant      Tenant       @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contact     Contact?     @relation(fields: [contactId], references: [id], onDelete: SetNull)
  opportunity Opportunity? @relation(fields: [opportunityId], references: [id], onDelete: SetNull)
  interaction Interaction? @relation(fields: [interactionId], references: [id], onDelete: SetNull)
  campaign    Campaign?    @relation(fields: [campaignId], references: [id], onDelete: SetNull)
  channel     Channel?     @relation(fields: [channelId], references: [id], onDelete: SetNull)

  @@index([tenantId, model])
  @@index([tenantId, campaignId])
  @@index([tenantId, channelId])
  @@index([tenantId, occurredAt])
  @@map("attribution_touchpoints")
}

enum AttributionModel {
  FIRST_TOUCH
  LAST_TOUCH
  LINEAR
  WEIGHTED
  MULTI_TOUCH
}

enum TouchpointPosition {
  FIRST
  MIDDLE
  LAST
  ONLY
}
```

## 5.5 Modèles Marketing & Campagnes

```prisma
// ═══════════════════════════════════════════════════════════
// CAMPAIGNS & CHANNELS
// ═══════════════════════════════════════════════════════════

model Campaign {
  id              String         @id @default(uuid()) @db.Uuid
  tenantId        String         @db.Uuid
  externalId      String?
  name            String
  type            CampaignType
  status          CampaignStatus @default(DRAFT)
  objective       CampaignObjective?
  budget          Decimal?       @db.Decimal(15, 2)
  budgetSpent     Decimal?       @db.Decimal(15, 2) @default(0)
  currency        String         @default("XOF")
  startDate       DateTime?
  endDate         DateTime?
  targetRevenue   Decimal?       @db.Decimal(15, 2)
  targetLeads     Int?
  targetConversions Int?
  owner           String?
  tags            String[]
  metadata        Json?
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  tenant       Tenant        @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  channels     CampaignChannel[]
  interactions Interaction[]
  leads        Lead[]
  touchpoints  AttributionTouchpoint[]
  contents     Content[]

  @@unique([tenantId, externalId])
  @@index([tenantId, status])
  @@index([tenantId, startDate])
  @@map("campaigns")
}

enum CampaignType {
  EMAIL
  PAID_SOCIAL
  PAID_SEARCH
  ORGANIC_SOCIAL
  CONTENT
  EVENT
  WEBINAR
  WHATSAPP
  SMS
  REFERRAL
  MULTI_CHANNEL
}

enum CampaignStatus {
  DRAFT
  SCHEDULED
  ACTIVE
  PAUSED
  COMPLETED
  ARCHIVED
}

enum CampaignObjective {
  REVENUE
  PIPELINE
  LEADS
  CONVERSION
  AWARENESS
  ENGAGEMENT
  RETENTION
}

model Channel {
  id          String      @id @default(uuid()) @db.Uuid
  tenantId    String      @db.Uuid
  name        String
  type        ChannelType
  isActive    Boolean     @default(true)
  metadata    Json?
  createdAt   DateTime    @default(now())

  tenant       Tenant         @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  campaigns    CampaignChannel[]
  interactions Interaction[]
  leads        Lead[]
  touchpoints  AttributionTouchpoint[]

  @@unique([tenantId, name])
  @@index([tenantId])
  @@map("channels")
}

enum ChannelType {
  EMAIL
  META_ADS
  GOOGLE_ADS
  LINKEDIN_ADS
  ORGANIC_SEARCH
  ORGANIC_SOCIAL
  DIRECT
  REFERRAL
  WHATSAPP
  SMS
  EVENTS
  CONTENT
  PARTNER
}

model CampaignChannel {
  id         String @id @default(uuid()) @db.Uuid
  campaignId String @db.Uuid
  channelId  String @db.Uuid

  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  channel  Channel  @relation(fields: [channelId], references: [id], onDelete: Cascade)

  @@unique([campaignId, channelId])
  @@map("campaign_channels")
}

model Content {
  id         String      @id @default(uuid()) @db.Uuid
  tenantId   String      @db.Uuid
  campaignId String?     @db.Uuid
  title      String
  type       ContentType
  url        String?
  metadata   Json?
  createdAt  DateTime    @default(now())

  tenant       Tenant        @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  campaign     Campaign?     @relation(fields: [campaignId], references: [id], onDelete: SetNull)
  interactions Interaction[]

  @@index([tenantId])
  @@map("contents")
}

enum ContentType {
  BLOG_POST
  LANDING_PAGE
  EMAIL_TEMPLATE
  AD_CREATIVE
  VIDEO
  WEBINAR
  WHITEPAPER
  SOCIAL_POST
  CASE_STUDY
}
```

## 5.6 Modèles Intelligence & Actions

```prisma
// ═══════════════════════════════════════════════════════════
// SEGMENTS & SCORING
// ═══════════════════════════════════════════════════════════

model Segment {
  id          String      @id @default(uuid()) @db.Uuid
  tenantId    String      @db.Uuid
  name        String
  description String?
  type        SegmentType
  rules       Json                        // Dynamic segment rules
  contactCount Int        @default(0)
  isActive    Boolean     @default(true)
  lastComputedAt DateTime?
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  tenant  Tenant              @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  members SegmentMembership[]

  @@unique([tenantId, name])
  @@index([tenantId])
  @@map("segments")
}

enum SegmentType {
  DYNAMIC      // Auto-computed from rules
  STATIC       // Manually curated
  PREDICTIVE   // AI-generated
}

model SegmentMembership {
  id        String   @id @default(uuid()) @db.Uuid
  segmentId String   @db.Uuid
  contactId String   @db.Uuid
  addedAt   DateTime @default(now())

  segment Segment @relation(fields: [segmentId], references: [id], onDelete: Cascade)
  contact Contact @relation(fields: [contactId], references: [id], onDelete: Cascade)

  @@unique([segmentId, contactId])
  @@map("segment_memberships")
}

model Score {
  id        String    @id @default(uuid()) @db.Uuid
  tenantId  String    @db.Uuid
  contactId String    @db.Uuid
  type      ScoreType
  value     Float
  factors   Json?                         // Explanation of score factors
  computedAt DateTime @default(now())

  tenant  Tenant  @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contact Contact @relation(fields: [contactId], references: [id], onDelete: Cascade)

  @@index([tenantId, contactId, type])
  @@index([tenantId, type, value])
  @@map("scores")
}

enum ScoreType {
  ENGAGEMENT
  REVENUE_POTENTIAL
  CHURN_RISK
  UPSELL_POTENTIAL
  LEAD_SCORE
}

// ═══════════════════════════════════════════════════════════
// FORECAST
// ═══════════════════════════════════════════════════════════

model Forecast {
  id          String       @id @default(uuid()) @db.Uuid
  tenantId    String       @db.Uuid
  type        ForecastType
  scenario    ForecastScenario
  periodStart DateTime
  periodEnd   DateTime
  predicted   Decimal      @db.Decimal(15, 2)
  actual      Decimal?     @db.Decimal(15, 2)
  confidence  Float?                        // 0-100
  factors     Json?                          // Explanation of factors
  metadata    Json?
  computedAt  DateTime     @default(now())

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, type, periodStart])
  @@map("forecasts")
}

enum ForecastType {
  REVENUE
  PIPELINE
  LEADS
  CONVERSIONS
}

enum ForecastScenario {
  CONSERVATIVE   // Prudent
  PROBABLE       // Probable
  OPTIMISTIC     // Optimiste
}

// ═══════════════════════════════════════════════════════════
// RECOMMENDATIONS & ACTIONS
// ═══════════════════════════════════════════════════════════

model Recommendation {
  id              String                @id @default(uuid()) @db.Uuid
  tenantId        String                @db.Uuid
  type            RecommendationType
  title           String
  description     String
  impact          Decimal?              @db.Decimal(15, 2)   // Estimated revenue impact
  confidence      Float?                                      // 0-100
  effort          EffortLevel
  priority        Int                   @default(0)           // Auto-computed score
  status          RecommendationStatus  @default(PENDING)
  factors         Json                                        // Data explaining the recommendation
  suggestedAction Json?                                       // Proposed action template
  expiresAt       DateTime?
  createdAt       DateTime              @default(now())
  updatedAt       DateTime              @updatedAt

  tenant  Tenant         @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  actions GrowthAction[]

  @@index([tenantId, status])
  @@index([tenantId, priority])
  @@map("recommendations")
}

enum RecommendationType {
  BUDGET_REALLOCATION
  CAMPAIGN_OPTIMIZATION
  SEGMENT_ACTIVATION
  CHURN_PREVENTION
  UPSELL_OPPORTUNITY
  CHANNEL_EXPANSION
  CONTENT_OPTIMIZATION
  LEAD_NURTURING
  PIPELINE_ACCELERATION
}

enum RecommendationStatus {
  PENDING
  ACCEPTED
  REJECTED
  EXPIRED
}

enum EffortLevel {
  LOW
  MEDIUM
  HIGH
}

model GrowthAction {
  id                String       @id @default(uuid()) @db.Uuid
  tenantId          String       @db.Uuid
  recommendationId  String?      @db.Uuid
  assigneeId        String?      @db.Uuid
  creatorId         String?      @db.Uuid
  title             String
  description       String?
  status            ActionStatus @default(TO_DECIDE)
  expectedImpact    Decimal?     @db.Decimal(15, 2)
  actualImpact      Decimal?     @db.Decimal(15, 2)
  dueDate           DateTime?
  completedAt       DateTime?
  comments          Json?                        // Array of comments
  metadata          Json?
  createdAt         DateTime     @default(now())
  updatedAt         DateTime     @updatedAt

  tenant         Tenant          @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  recommendation Recommendation? @relation(fields: [recommendationId], references: [id], onDelete: SetNull)
  assignee       User?           @relation("ActionAssignee", fields: [assigneeId], references: [id], onDelete: SetNull)
  creator        User?           @relation("ActionCreator", fields: [creatorId], references: [id], onDelete: SetNull)

  @@index([tenantId, status])
  @@index([tenantId, assigneeId])
  @@map("growth_actions")
}

enum ActionStatus {
  TO_DECIDE     // À décider
  APPROVED      // Approuvée
  IN_PROGRESS   // En cours
  MEASURING     // Mesure
  COMPLETED     // Terminée
  CANCELLED     // Annulée
}

// ═══════════════════════════════════════════════════════════
// AI COPILOT
// ═══════════════════════════════════════════════════════════

model CopilotSession {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid
  title     String?
  messages  Json                          // Array of {role, content, timestamp}
  context   Json?                         // Data context for the session
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, updatedAt])
  @@map("copilot_sessions")
}

// ═══════════════════════════════════════════════════════════
// AUTOMATION & WORKFLOWS
// ═══════════════════════════════════════════════════════════

model Workflow {
  id          String         @id @default(uuid()) @db.Uuid
  tenantId    String         @db.Uuid
  name        String
  description String?
  type        WorkflowType
  trigger     Json                        // Trigger conditions
  steps       Json                        // Workflow step definitions
  status      WorkflowStatus @default(DRAFT)
  executionCount Int         @default(0)
  lastExecutedAt DateTime?
  metadata    Json?
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, status])
  @@map("workflows")
}

enum WorkflowType {
  NURTURING
  REACTIVATION
  SCORING
  NOTIFICATION
  SYNC
  CUSTOM
}

enum WorkflowStatus {
  DRAFT
  ACTIVE
  PAUSED
  ARCHIVED
}

// ═══════════════════════════════════════════════════════════
// CONNECTORS & DATA INTEGRATION
// ═══════════════════════════════════════════════════════════

model Connector {
  id              String          @id @default(uuid()) @db.Uuid
  tenantId        String          @db.Uuid
  type            ConnectorType
  name            String
  status          ConnectorStatus @default(DISCONNECTED)
  config          Json?                       // Encrypted config (tokens, keys)
  lastSyncAt      DateTime?
  lastSyncStatus  SyncStatus?
  syncFrequency   String?                     // Cron expression
  errorCount      Int             @default(0)
  metadata        Json?
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  tenant   Tenant     @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  syncLogs SyncLog[]

  @@unique([tenantId, type])
  @@index([tenantId])
  @@map("connectors")
}

enum ConnectorType {
  HUBSPOT
  ZOHO
  SALESFORCE
  META_ADS
  GOOGLE_ADS
  LINKEDIN_ADS
  GA4
  BREVO
  WHATSAPP_BUSINESS
  N8N
  CSV_IMPORT
}

enum ConnectorStatus {
  CONNECTED
  DISCONNECTED
  ERROR
  SYNCING
}

enum SyncStatus {
  SUCCESS
  PARTIAL
  FAILED
}

model SyncLog {
  id           String   @id @default(uuid()) @db.Uuid
  connectorId  String   @db.Uuid
  status       SyncStatus
  recordsProcessed Int  @default(0)
  recordsFailed     Int  @default(0)
  duration     Int?                          // Duration in ms
  errorDetails Json?
  startedAt    DateTime
  completedAt  DateTime?

  connector Connector @relation(fields: [connectorId], references: [id], onDelete: Cascade)

  @@index([connectorId, startedAt])
  @@map("sync_logs")
}

// ═══════════════════════════════════════════════════════════
// GOVERNANCE & AUDIT
// ═══════════════════════════════════════════════════════════

model Objective {
  id         String        @id @default(uuid()) @db.Uuid
  tenantId   String        @db.Uuid
  type       ObjectiveType
  target     Decimal       @db.Decimal(15, 2)
  currency   String        @default("XOF")
  periodStart DateTime
  periodEnd  DateTime
  metadata   Json?
  createdAt  DateTime      @default(now())
  updatedAt  DateTime      @updatedAt

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, type, periodStart])
  @@map("objectives")
}

enum ObjectiveType {
  REVENUE
  PIPELINE
  LEADS
  CONVERSION_RATE
  CAC
  LTV
  ROI
}

model KpiAlert {
  id          String       @id @default(uuid()) @db.Uuid
  tenantId    String       @db.Uuid
  kpiName     String
  condition   String                        // e.g., "below_target_10_percent"
  threshold   Float
  currentValue Float?
  isActive    Boolean      @default(true)
  lastTriggeredAt DateTime?
  metadata    Json?
  createdAt   DateTime     @default(now())

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, isActive])
  @@map("kpi_alerts")
}

model AuditLog {
  id         String   @id @default(uuid()) @db.Uuid
  tenantId   String   @db.Uuid
  userId     String?  @db.Uuid
  action     String                        // CREATE, UPDATE, DELETE, LOGIN, etc.
  entity     String                        // Table/resource name
  entityId   String?  @db.Uuid
  before     Json?                         // Previous state
  after      Json?                         // New state
  ipAddress  String?
  userAgent  String?
  createdAt  DateTime @default(now())

  tenant Tenant @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  user   User?  @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([tenantId, createdAt])
  @@index([tenantId, entity, entityId])
  @@index([tenantId, userId])
  @@map("audit_logs")
}
```

---

# 6. Architecture API REST

## 6.1 Convention d'URL

Toutes les routes API suivent le format : `GET /api/v1/{resource}`

```
Base URL: https://api.yadec-growth.com/api/v1

Authentification:
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
POST   /auth/logout
POST   /auth/forgot-password
POST   /auth/reset-password
POST   /auth/mfa/setup
POST   /auth/mfa/verify

Command Center:
GET    /command-center/dashboard
GET    /command-center/kpis
GET    /command-center/forecast-summary
GET    /command-center/risks
GET    /command-center/opportunities
GET    /command-center/export/pdf
GET    /command-center/export/pptx

Customer 360:
GET    /customers                       # Liste paginée
GET    /customers/:id                   # Fiche client unifiée
GET    /customers/:id/timeline          # Timeline interactions
GET    /customers/:id/scores            # Tous les scores
GET    /customers/:id/opportunities     # Opportunités liées
PATCH  /customers/:id                   # Mise à jour
GET    /customers/search                # Recherche full-text

Contacts:
GET    /contacts
POST   /contacts
GET    /contacts/:id
PATCH  /contacts/:id
DELETE /contacts/:id
GET    /contacts/:id/interactions
GET    /contacts/:id/next-best-action

Attribution:
GET    /attribution/overview
GET    /attribution/by-campaign
GET    /attribution/by-channel
GET    /attribution/by-content
GET    /attribution/touchpoints/:opportunityId
GET    /attribution/compare-models
POST   /attribution/recalculate

Forecast:
GET    /forecast/revenue
GET    /forecast/pipeline
GET    /forecast/scenarios
GET    /forecast/accuracy
POST   /forecast/compute

Opportunities (scanner):
GET    /opportunities
GET    /opportunities/:id
GET    /opportunities/risks
GET    /opportunities/growth
POST   /opportunities/scan              # Déclencher scan

AI Copilot:
POST   /copilot/chat
GET    /copilot/sessions
GET    /copilot/sessions/:id
DELETE /copilot/sessions/:id

Actions:
GET    /actions
POST   /actions
GET    /actions/:id
PATCH  /actions/:id
PATCH  /actions/:id/status
POST   /actions/:id/comments
GET    /actions/my-actions
GET    /actions/team-actions

Campaigns:
GET    /campaigns
POST   /campaigns
GET    /campaigns/:id
PATCH  /campaigns/:id
GET    /campaigns/:id/performance
GET    /campaigns/compare

Automation:
GET    /workflows
POST   /workflows
GET    /workflows/:id
PATCH  /workflows/:id
POST   /workflows/:id/activate
POST   /workflows/:id/pause

Connectors:
GET    /connectors
POST   /connectors/:type/connect
POST   /connectors/:type/disconnect
POST   /connectors/:type/sync
GET    /connectors/:type/status
GET    /connectors/:type/logs

Data Hub:
POST   /data-hub/import/csv
GET    /data-hub/quality
GET    /data-hub/quality/report
POST   /data-hub/deduplicate

Segments:
GET    /segments
POST   /segments
GET    /segments/:id
PATCH  /segments/:id
GET    /segments/:id/members
POST   /segments/:id/compute

Objectives:
GET    /objectives
POST   /objectives
PATCH  /objectives/:id
DELETE /objectives/:id

Admin:
GET    /admin/users
POST   /admin/users
PATCH  /admin/users/:id
DELETE /admin/users/:id
GET    /admin/audit-logs
GET    /admin/tenant/settings
PATCH  /admin/tenant/settings
GET    /admin/tenant/usage
```

## 6.2 Format de réponse standard

```typescript
// Réponse succès
interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

// Réponse erreur
interface ApiErrorResponse {
  success: false;
  error: {
    code: string;          // e.g., "VALIDATION_ERROR"
    message: string;       // Human-readable message
    details?: unknown;     // Zod issues, field errors, etc.
    requestId: string;     // For tracing
  };
}
```

## 6.3 Pagination, filtrage, tri

```
GET /api/v1/contacts?page=1&perPage=20&sort=-createdAt&filter[status]=active&search=dupont
```

| Param | Type | Description |
| --- | --- | --- |
| `page` | number | Numéro de page (1-indexed) |
| `perPage` | number | Éléments par page (max 100) |
| `sort` | string | Champ de tri, préfixe `-` pour desc |
| `filter[field]` | string | Filtrage par champ |
| `search` | string | Recherche full-text |

---

# 7. Authentification & Autorisation

## 7.1 Flow d'authentification JWT

```
┌────────┐          ┌──────────┐          ┌────────────┐
│ Client │──login──▶│ Express  │──verify──▶│ PostgreSQL │
│ (React)│          │ API      │          │ (users)    │
│        │◀─tokens──│          │◀─user────│            │
└───┬────┘          └──────────┘          └────────────┘
    │
    │  Access Token: JWT (15 min expiry)
    │  Refresh Token: UUID opaque (7 days, stored in DB)
    │
    │  Every API call:
    │  Authorization: Bearer <access_token>
    │
    │  On 401: POST /auth/refresh with refresh_token cookie
```

## 7.2 Structure JWT Payload

```typescript
interface JwtPayload {
  sub: string;         // userId (UUID)
  tenantId: string;    // tenant UUID
  role: UserRole;
  email: string;
  iat: number;
  exp: number;
}
```

## 7.3 Middleware d'authentification

```typescript
// apps/api/src/middleware/auth.middleware.ts
export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    throw new ApiError(401, 'UNAUTHORIZED', 'Missing access token');
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    req.user = payload;
    req.tenantId = payload.tenantId;
    next();
  } catch (error) {
    throw new ApiError(401, 'TOKEN_EXPIRED', 'Access token expired');
  }
}
```

## 7.4 RBAC — Matrice des permissions

| Module | SUPER_ADMIN | ADMIN | CMO | DG | COMMERCIAL_DIR | DIGITAL_MANAGER | ANALYST | VIEWER |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Command Center | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ READ | ✅ READ | ✅ READ | ✅ READ |
| Customer 360 | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ FULL | ✅ READ | ✅ READ | ✅ READ |
| Attribution | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ READ | ✅ READ | ✅ FULL | ✅ READ |
| Forecast | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ READ | ❌ | ✅ READ | ✅ READ |
| Opportunities | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ FULL | ✅ READ | ✅ READ | ✅ READ |
| AI Copilot | ✅ FULL | ✅ FULL | ✅ FULL | ✅ FULL | ✅ FULL | ✅ FULL | ✅ FULL | ❌ |
| Action Center | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ✅ WRITE | ✅ WRITE | ✅ READ | ✅ READ |
| Campaigns | ✅ FULL | ✅ FULL | ✅ FULL | ✅ READ | ❌ | ✅ FULL | ✅ READ | ✅ READ |
| Automation | ✅ FULL | ✅ FULL | ✅ FULL | ❌ | ❌ | ✅ FULL | ❌ | ❌ |
| Connectors | ✅ FULL | ✅ FULL | ✅ READ | ❌ | ❌ | ✅ FULL | ❌ | ❌ |
| Admin | ✅ FULL | ✅ FULL | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

## 7.5 Middleware RBAC

```typescript
// apps/api/src/middleware/rbac.middleware.ts
type Permission = 'read' | 'write' | 'full';

export function requirePermission(module: string, permission: Permission) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    const allowed = checkPermission(userRole, module, permission);

    if (!allowed) {
      throw new ApiError(403, 'FORBIDDEN', 'Insufficient permissions');
    }

    next();
  };
}
```

---

# 8. Multi-tenancy & Isolation des données

## 8.1 Stratégie : Shared Database, Shared Schema, Row-Level Security

Chaque table inclut une colonne `tenantId` obligatoire. L'isolation est assurée par deux mécanismes complémentaires :

1. **Middleware Express** : Injecte automatiquement le `tenantId` dans le contexte de chaque requête
2. **PostgreSQL RLS** : Politiques SQL empêchant tout accès cross-tenant, même en cas de bug applicatif

## 8.2 Prisma Client Extension pour RLS

```typescript
// packages/prisma/extensions/tenant.extension.ts
import { Prisma, PrismaClient } from '@prisma/client';

export function forTenant(tenantId: string) {
  return Prisma.defineExtension((prisma) =>
    prisma.$extends({
      query: {
        $allModels: {
          async $allOperations({ args, query }) {
            const [, result] = await prisma.$transaction([
              prisma.$executeRaw`SELECT set_config('app.current_tenant_id', ${tenantId}, TRUE)`,
              query(args),
            ]);
            return result;
          },
        },
      },
    })
  );
}

export function bypassRLS() {
  return Prisma.defineExtension((prisma) =>
    prisma.$extends({
      query: {
        $allModels: {
          async $allOperations({ args, query }) {
            const [, result] = await prisma.$transaction([
              prisma.$executeRaw`SELECT set_config('app.bypass_rls', 'on', TRUE)`,
              query(args),
            ]);
            return result;
          },
        },
      },
    })
  );
}
```

## 8.3 Middleware Tenant Express

```typescript
// apps/api/src/middleware/tenant.middleware.ts
export function tenantMiddleware(prisma: PrismaClient) {
  return (req: Request, res: Response, next: NextFunction) => {
    const tenantId = req.user?.tenantId;

    if (!tenantId) {
      throw new ApiError(400, 'TENANT_REQUIRED', 'Tenant context is required');
    }

    // Attach tenant-scoped Prisma client to request
    req.prisma = prisma.$extends(forTenant(tenantId));
    req.tenantId = tenantId;

    next();
  };
}
```

## 8.4 Politiques RLS PostgreSQL

```sql
-- Migration SQL exécutée via Prisma migrate
-- Appliquée sur chaque table tenant-scoped

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_contacts ON contacts
  USING (
    current_setting('app.bypass_rls', TRUE) = 'on'
    OR tenant_id = current_setting('app.current_tenant_id', TRUE)::uuid
  );

-- Répéter pour chaque table :
-- accounts, interactions, campaigns, channels, leads,
-- opportunities, sales, transactions, segments, scores,
-- attribution_touchpoints, forecasts, recommendations,
-- growth_actions, workflows, connectors, audit_logs,
-- objectives, contents, kpi_alerts, sync_logs, etc.
```

---

# 9. Architecture front-end

## 9.1 Routing (React Router v7)

```typescript
// apps/web/src/routes/index.tsx
const router = createBrowserRouter([
  {
    path: '/auth',
    children: [
      { path: 'login',    element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot',   element: <ForgotPasswordPage /> },
    ],
  },
  {
    path: '/',
    element: <AuthenticatedLayout />,
    children: [
      { index: true,              element: <CommandCenterPage /> },
      { path: 'customers',        element: <CustomerListPage /> },
      { path: 'customers/:id',    element: <Customer360Page /> },
      { path: 'attribution',      element: <AttributionPage /> },
      { path: 'forecast',         element: <ForecastPage /> },
      { path: 'opportunities',    element: <OpportunityScannerPage /> },
      { path: 'copilot',          element: <CopilotPage /> },
      { path: 'actions',          element: <ActionCenterPage /> },
      { path: 'campaigns',        element: <CampaignManagerPage /> },
      { path: 'campaigns/:id',    element: <CampaignDetailPage /> },
      { path: 'automation',       element: <AutomationPage /> },
      { path: 'data-hub',         element: <DataHubPage /> },
      { path: 'segments',         element: <SegmentPage /> },
      {
        path: 'admin',
        element: <AdminLayout />,
        children: [
          { path: 'users',      element: <UserManagementPage /> },
          { path: 'connectors', element: <ConnectorPage /> },
          { path: 'settings',   element: <TenantSettingsPage /> },
          { path: 'audit',      element: <AuditLogPage /> },
        ],
      },
    ],
  },
]);
```

## 9.2 API Client (TanStack Query)

```typescript
// apps/web/src/lib/api-client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: inject token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor: auto-refresh on 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        error.config.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(error.config);
      }
    }
    return Promise.reject(error);
  }
);
```

## 9.3 Zustand Stores

```typescript
// apps/web/src/stores/auth.store.ts
interface AuthState {
  user: JwtPayload | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      // ... implementations
    }),
    { name: 'yadec-auth' }
  )
);
```

## 9.4 Design System — Tokens

```css
/* apps/web/src/styles/globals.css */
@layer base {
  :root {
    /* Brand colors */
    --color-primary: 222 84% 55%;       /* Deep blue */
    --color-primary-light: 222 84% 70%;
    --color-primary-dark: 222 84% 40%;
    --color-accent: 167 72% 52%;        /* Teal growth */
    --color-accent-light: 167 72% 65%;

    /* Revenue colors */
    --color-revenue: 142 72% 45%;       /* Green — revenue achieved */
    --color-pipeline: 43 96% 56%;       /* Amber — pipeline */
    --color-risk: 0 84% 60%;            /* Red — risk/churn */
    --color-opportunity: 262 72% 58%;   /* Purple — opportunity */
    --color-forecast: 201 96% 56%;      /* Cyan — forecast */

    /* Status colors */
    --color-success: 142 72% 45%;
    --color-warning: 43 96% 56%;
    --color-error: 0 84% 60%;
    --color-info: 201 96% 56%;

    /* Spacing scale */
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --space-12: 3rem;
    --space-16: 4rem;

    /* Typography */
    --font-sans: 'Inter', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', monospace;

    /* Border radius */
    --radius-sm: 0.375rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;
  }
}
```

---

# 10. AI Growth Copilot — Architecture technique

## 10.1 Architecture du Copilot

```
┌──────────────────────────────────────────────────────────────┐
│                    COPILOT ORCHESTRATOR                       │
│                                                              │
│  1. Receive user question                                    │
│  2. Classify intent (data query, analysis, action, report)   │
│  3. Extract entities (period, channel, campaign, segment)    │
│  4. Query Data Layer (Prisma) for relevant context           │
│  5. Build system prompt + data context                       │
│  6. Call Claude API with structured prompt                   │
│  7. Validate response (no hallucinated numbers)              │
│  8. Return formatted response with sources                   │
│                                                              │
│  ┌─────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Intent  │  │ Data Context │  │ Claude API           │   │
│  │ Router  │──│ Builder      │──│ (claude-4-sonnet)    │   │
│  └─────────┘  └──────────────┘  └──────────────────────┘   │
│        │              │                    │                  │
│  ┌─────▼──────────────▼────────────────────▼──────────────┐ │
│  │              RESPONSE VALIDATOR                         │ │
│  │  • Cross-check numbers against DB                       │ │
│  │  • Add source references                                │ │
│  │  • Flag low-confidence answers                          │ │
│  │  • Refuse if data insufficient                          │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

## 10.2 Principes de sécurité IA

| Règle | Implémentation |
| --- | --- |
| Pas d'invention de données | Toute donnée chiffrée est extraite de la DB avant envoi à Claude |
| RBAC respecté | Le contexte data est filtré par les permissions du user |
| Isolation tenant | Seules les données du tenant courant sont incluses dans le prompt |
| Traçabilité | Chaque réponse inclut les IDs des données sources |
| Fallback explicite | Si les données sont insuffisantes, le Copilot refuse de répondre |
| Journalisation | Chaque session et message est stocké en DB |

## 10.3 Configuration Claude

```typescript
// apps/api/src/config/claude.ts
import Anthropic from '@anthropic-ai/sdk';

export const claude = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export const CLAUDE_CONFIG = {
  model: 'claude-sonnet-4-20250514',
  maxTokens: 4096,
  temperature: 0.3,        // Low for factual accuracy
  systemPrompt: `
    Tu es le Growth Copilot de YADEC Growth OS™, un assistant IA expert
    en Revenue Marketing Intelligence. Tu analyses les données marketing,
    commerciales et client pour aider les CMO à piloter leur croissance.

    RÈGLES ABSOLUES :
    1. Ne jamais inventer de chiffre. Utilise UNIQUEMENT les données fournies.
    2. Cite toujours tes sources (campagne, période, segment).
    3. Si les données sont insuffisantes, dis-le explicitement.
    4. Formate les montants en FCFA avec séparateurs de milliers.
    5. Réponds en français sauf si on te demande une autre langue.
    6. Propose des actions concrètes avec impact estimé quand pertinent.
  `,
};
```

---

# 11. Jobs asynchrones & Event Processing

## 11.1 Architecture BullMQ

```
┌────────────────────────────────────────────────────────────┐
│                  BULLMQ JOB SYSTEM                         │
│                                                            │
│  Queues:                                                   │
│  ┌─────────────────┐  ┌──────────────────┐                │
│  │ sync-queue       │  │ attribution-queue │                │
│  │ • CRM sync       │  │ • Compute models  │                │
│  │ • Ads sync       │  │ • Recalculate     │                │
│  │ • Analytics sync │  │ • Trace chains    │                │
│  └─────────────────┘  └──────────────────┘                │
│                                                            │
│  ┌─────────────────┐  ┌──────────────────┐                │
│  │ forecast-queue   │  │ scoring-queue     │                │
│  │ • Revenue fcst   │  │ • Engagement      │                │
│  │ • Pipeline fcst  │  │ • Churn risk      │                │
│  │ • Accuracy eval  │  │ • Revenue pot.    │                │
│  └─────────────────┘  └──────────────────┘                │
│                                                            │
│  ┌─────────────────┐  ┌──────────────────┐                │
│  │ scan-queue       │  │ notification-queue│                │
│  │ • Opp. detection │  │ • KPI alerts      │                │
│  │ • Anomaly detect │  │ • Email notifs    │                │
│  │ • Recommandations│  │ • In-app notifs   │                │
│  └─────────────────┘  └──────────────────┘                │
│                                                            │
│  Workers: Separate processes, auto-retry, dead-letter      │
│  Dashboard: bull-board UI for monitoring                   │
│  Scheduling: Cron-based recurring jobs (sync every 15min)  │
└────────────────────────────────────────────────────────────┘
```

## 11.2 Configuration Worker

```typescript
// apps/api/src/services/queue/queue.service.ts
import { Queue, Worker, QueueEvents } from 'bullmq';
import { redis } from '../../config/redis';

export const syncQueue = new Queue('sync', {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 },
    removeOnComplete: { count: 1000 },
    removeOnFail: { count: 5000 },
  },
});

// Worker
const syncWorker = new Worker('sync', async (job) => {
  switch (job.name) {
    case 'hubspot-sync':
      return await hubspotSyncHandler(job.data);
    case 'meta-ads-sync':
      return await metaAdsSyncHandler(job.data);
    // ...
  }
}, {
  connection: redis,
  concurrency: 5,
  limiter: { max: 10, duration: 1000 },
});
```

---

# 12. Connecteurs & Intégrations

## 12.1 Architecture Connecteur

```typescript
// apps/api/src/services/connectors/base.connector.ts
export abstract class BaseConnector {
  abstract readonly type: ConnectorType;

  abstract connect(config: ConnectorConfig): Promise<void>;
  abstract disconnect(): Promise<void>;
  abstract testConnection(): Promise<boolean>;
  abstract sync(options: SyncOptions): Promise<SyncResult>;
  abstract getFieldMapping(): FieldMapping[];

  protected async logSync(result: SyncResult): Promise<void> {
    // Persist sync log to DB
  }
}
```

## 12.2 Connecteurs MVP

| Connecteur | Données synchronisées | Fréquence |
| --- | --- | --- |
| **HubSpot** | Contacts, Companies, Deals, Activities, Pipelines | Toutes les 15 min |
| **Meta Ads** | Campaigns, Ad Sets, Ads, Insights (spend, impressions, clicks) | Toutes les heures |
| **Google Ads** | Campaigns, Ad Groups, Keywords, Conversions, Costs | Toutes les heures |
| **Google Analytics 4** | Sessions, Events, Conversions, Traffic sources | Toutes les heures |
| **Brevo** | Campaigns, Contacts, Statistics (opens, clicks) | Toutes les 30 min |
| **CSV Import** | Revenues, Transactions, Contacts (bulk) | Manuel |

## 12.3 Mapping de données

Chaque connecteur transforme les données source vers le modèle YADEC via un système de field mapping configurable :

```typescript
interface FieldMapping {
  sourceField: string;     // Champ API source (e.g., "properties.dealname")
  targetField: string;     // Champ Prisma cible (e.g., "name")
  transform?: TransformFn; // Transformation optionnelle
  required: boolean;
}
```

---

# 13. Sécurité

## 13.1 Checklist sécurité

| Mesure | Implémentation |
| --- | --- |
| **HTTPS everywhere** | TLS termination par Render.com |
| **JWT tokens** | Access (15 min) + Refresh (7 jours, httpOnly cookie) |
| **Password hashing** | bcrypt, 12 rounds |
| **MFA** | TOTP (authenticator app) pour ADMIN+ |
| **Rate limiting** | Redis-backed, par IP + par user + par tenant |
| **CORS** | Whitelist stricte (domaine front uniquement) |
| **Helmet** | Headers sécurité HTTP (CSP, HSTS, X-Frame-Options) |
| **Input validation** | Zod schemas sur chaque endpoint |
| **SQL injection** | Prisma parameterized queries (natif) |
| **XSS** | React auto-escaping + DOMPurify pour contenu riche |
| **CSRF** | SameSite cookies + CSRF token |
| **Secrets management** | Variables d'env Render.com (chiffrées au repos) |
| **Connector tokens** | Chiffrés AES-256 en DB, déchiffrés uniquement à l'usage |
| **Audit logging** | Toute action sensible journalisée |
| **Data export/delete** | API admin pour export RGPD et suppression |
| **Consent management** | Flags par canal par contact |

## 13.2 Rate Limiting (Redis-backed)

```typescript
// Configuration par rôle et endpoint
const rateLimits = {
  auth: { windowMs: 15 * 60 * 1000, max: 10 },      // 10 tentatives / 15 min
  api: { windowMs: 60 * 1000, max: 100 },             // 100 req/min
  copilot: { windowMs: 60 * 1000, max: 20 },          // 20 questions/min
  export: { windowMs: 60 * 60 * 1000, max: 10 },      // 10 exports/heure
};
```

---

# 14. Observabilité & Monitoring

## 14.1 Stack monitoring

```
┌─────────────────────────────────────────────────┐
│              OBSERVABILITY STACK                 │
│                                                  │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐ │
│  │ Winston   │  │ Morgan   │  │ Sentry        │ │
│  │ (app logs)│  │ (HTTP)   │  │ (errors +     │ │
│  │           │  │          │  │  performance) │ │
│  └─────┬────┘  └────┬─────┘  └──────┬────────┘ │
│        │             │               │           │
│        ▼             ▼               ▼           │
│  ┌──────────────────────────────────────────┐   │
│  │          Render.com Log Stream            │   │
│  │          + Sentry Dashboard               │   │
│  └──────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

## 14.2 Logging structuré

```typescript
// apps/api/src/utils/logger.ts
import winston from 'winston';

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: 'yadec-api' },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ],
});

// Chaque log inclut: timestamp, level, message, requestId, tenantId, userId
```

## 14.3 Health Check

```typescript
// GET /health
{
  "status": "healthy",
  "version": "1.0.0",
  "uptime": 86400,
  "checks": {
    "database": "connected",
    "redis": "connected",
    "claude": "available"
  }
}
```

---

# 15. Déploiement & Infrastructure

## 15.1 Architecture Render.com

| Service | Type Render | Specs recommandées (MVP) | Scaling |
| --- | --- | --- | --- |
| **API Express** | Web Service | Standard (2 GB RAM, 1 CPU) | Horizontal (2+ instances) |
| **Workers BullMQ** | Background Worker | Standard (2 GB RAM) | 1 instance MVP |
| **React SPA** | Static Site | Free tier | CDN global |
| **PostgreSQL** | Managed Database | Standard (4 GB RAM, 25 GB SSD) | Vertical |
| **Redis** | Managed Redis | Standard (256 MB) | Vertical |

## 15.2 Variables d'environnement

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/yadec_growth_os

# Redis
REDIS_URL=redis://user:pass@host:6379

# JWT
JWT_ACCESS_SECRET=<64-char random>
JWT_REFRESH_SECRET=<64-char random>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Claude AI
CLAUDE_API_KEY=sk-ant-...

# Sentry
SENTRY_DSN=https://...@sentry.io/...

# App
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://app.yadec-growth.com
API_VERSION=v1

# Connector encryption
CONNECTOR_ENCRYPTION_KEY=<32-byte hex key>

# HubSpot
HUBSPOT_CLIENT_ID=...
HUBSPOT_CLIENT_SECRET=...

# Meta Ads
META_ADS_APP_ID=...
META_ADS_APP_SECRET=...

# Google Ads
GOOGLE_ADS_CLIENT_ID=...
GOOGLE_ADS_CLIENT_SECRET=...
```

## 15.3 Topologie réseau

```
                    ┌──────────────────────┐
                    │    Internet          │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │   Render.com CDN     │
                    │   (Static Site)      │
                    │   app.yadec-growth   │
                    └──────────┬───────────┘
                               │ API calls
                    ┌──────────▼───────────┐
                    │   Render.com         │
                    │   Web Service (API)  │
                    │   api.yadec-growth   │
                    └──┬───────┬───────┬───┘
                       │       │       │
              ┌────────▼─┐ ┌──▼────┐ ┌▼──────────┐
              │PostgreSQL│ │ Redis │ │ BG Worker  │
              │ (private)│ │(priv.)│ │ (private)  │
              └──────────┘ └───────┘ └────────────┘
```

## 15.4 Estimation des coûts Render.com (MVP)

| Service | Plan | Coût mensuel estimé |
| --- | --- | --- |
| API Web Service | Standard | ~$25/mois |
| BG Worker | Standard | ~$25/mois |
| Static Site (React) | Free / Starter | $0–$1/mois |
| PostgreSQL | Standard (4 GB) | ~$30/mois |
| Redis | Standard (256 MB) | ~$10/mois |
| **Total infrastructure** | | **~$90–95/mois** |
| Claude API (estimé) | Pay-per-use | ~$50–150/mois |
| Sentry | Developer plan | $0 (gratuit) |
| **Total MVP** | | **~$140–245/mois** |

---

# 16. CI/CD Pipeline

## 16.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '22' }
      - run: npm ci
      - run: npx turbo lint
      - run: npx turbo type-check
      - run: npx turbo test -- --coverage

  build:
    needs: quality
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx turbo build

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Render Staging
        uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_STAGING_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}

  deploy-production:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Render Production
        uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_PROD_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}
```

## 16.2 Branching Strategy

```
main          ──●──────●──────────────●───────  (production)
                │      ▲              ▲
develop       ──●──●───┤──●──●───●────┤───────  (staging)
                   │   │  ▲      ▲    │
feature/*     ─────●───┘──┤──────┘    │
hotfix/*      ────────────┘───────────┘
```

---

# 17. Internationalisation

## 17.1 Configuration i18next

```typescript
// apps/web/src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  lng: 'fr',
  fallbackLng: 'fr',
  supportedLngs: ['fr', 'en'],
  ns: [
    'common',
    'command-center',
    'attribution',
    'forecast',
    'copilot',
    'admin',
  ],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});
```

## 17.2 Formatage des devises

```typescript
// packages/shared/src/utils/currency.ts
export function formatCurrency(
  amount: number,
  currency: string = 'XOF',
  locale: string = 'fr-FR'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'XOF' ? 0 : 2,
    maximumFractionDigits: currency === 'XOF' ? 0 : 2,
  }).format(amount);
}

// formatCurrency(15000000) → "15 000 000 FCFA"
```

---

# 18. Stratégie de tests

## 18.1 Pyramide de tests

```
         ╱╲
        ╱ E2E ╲           Playwright — 5% des tests
       ╱  (UI)  ╲         Parcours CMO, onboarding, dashboard
      ╱──────────╲
     ╱ Integration ╲      Vitest — 25% des tests
    ╱  (API + DB)   ╲     Routes Express + Prisma + Redis
   ╱────────────────╲
  ╱     Unit Tests    ╲   Vitest — 70% des tests
 ╱  Services, Utils,   ╲  Attribution engine, Forecast, Scoring
╱   Validators, Hooks    ╲
╱─────────────────────────╲
```

## 18.2 Configuration Vitest

```typescript
// vitest.config.ts (racine)
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      thresholds: {
        branches: 70,
        functions: 70,
        lines: 70,
        statements: 70,
      },
    },
  },
});
```

## 18.3 Tests critiques MVP

| Module | Tests prioritaires |
| --- | --- |
| Auth | Login, register, refresh, RBAC, MFA |
| Multi-tenant | Isolation des données, RLS verification |
| Attribution | Calcul First/Last/Linear/Weighted touch |
| Forecast | Prédiction accuracy, scénarios |
| Copilot | Réponses factuelles, refus si données insuffisantes |
| Connectors | Sync HubSpot, mapping, idempotence |

---

# 19. Performance & Scalabilité

## 19.1 Objectifs de performance

| Métrique | Objectif | Mesure |
| --- | --- | --- |
| Temps de chargement dashboard | < 3 secondes | LCP (Largest Contentful Paint) |
| Temps réponse API (P95) | < 500 ms | Sentry Performance |
| Temps réponse Copilot | < 10 secondes | Monitoring custom |
| Temps premier dashboard | < 30 min post-connexion | Onboarding tracking |
| Précision Copilot vs dashboard | 100% | Validation croisée automatique |

## 19.2 Stratégies d'optimisation

| Technique | Application |
| --- | --- |
| **Indexes PostgreSQL** | Sur chaque `tenantId`, `createdAt`, colonnes de filtrage |
| **Select partiel** | Prisma `select` pour ne charger que les champs nécessaires |
| **Batch fetching** | Prévention N+1 via `include` et batch queries |
| **Redis caching** | Dashboard KPIs (TTL 5 min), lookups fréquents |
| **TanStack Query** | Cache client, stale-while-revalidate |
| **Code splitting** | React.lazy + Suspense par route |
| **Virtualization** | Tables longues avec @tanstack/virtual |
| **Compression** | gzip/brotli via Render.com |
| **Connection pooling** | Prisma connection pool (min: 5, max: 20) |
| **Materialized views** | Pour les agrégations lourdes (attribution, KPIs) |

---

# 20. Phasage technique

## Phase 0 — Fondations (Semaines 1–4)

| Tâche | Détail |
| --- | --- |
| Setup monorepo Turborepo | apps/web, apps/api, packages/shared, packages/prisma |
| Prisma schema v1 | Tous les modèles core (tenant → audit_log) |
| Migrations initiales | PostgreSQL + RLS policies |
| Auth system complet | Register, login, refresh, JWT, RBAC middleware |
| Multi-tenant middleware | Prisma Client Extension RLS |
| CI/CD GitHub Actions | Lint, type-check, test, deploy staging |
| Deploy Render.com | API + Static Site + PostgreSQL + Redis |
| Design system setup | shadcn/ui + Tailwind v4 + tokens YADEC |
| Layout principal | Sidebar, navbar, shell authenticated |
| i18n setup | i18next, namespace common |

## Phase 1A — Data Foundation (Semaines 5–10)

| Tâche | Détail |
| --- | --- |
| HubSpot connector | OAuth + sync contacts, companies, deals |
| Data Hub import CSV | Upload, parsing, mapping, validation |
| Data quality engine | Score de complétude par entité |
| Customer 360 fiche | Fiche unifiée, timeline, scores |
| Segment engine | Segments dynamiques avec rules JSON |
| Scoring engine | Engagement, churn risk, revenue potential |
| BullMQ workers | Sync queue, scoring queue |

## Phase 1B — Intelligence (Semaines 8–14)

| Tâche | Détail |
| --- | --- |
| Command Center v1 | Dashboard KPIs, objectifs, gap, filtres |
| Attribution engine | First/Last/Linear + touchpoint tracing |
| Revenue Forecast v1 | 30/60/90 jours, 3 scénarios |
| Opportunity Scanner v1 | Détection anomalies + churn risk + segments sous-exploités |
| KPI Alerts | Alertes dérive configurable |
| Recharts dashboards | Graphiques revenue, pipeline, attribution |

## Phase 1C — Action & AI (Semaines 12–18)

| Tâche | Détail |
| --- | --- |
| AI Copilot v1 | Claude integration, chat, données contextualisées |
| Action Center | Recommandations → actions, workflow de validation |
| Meta Ads connector | Sync campagnes + insights |
| Google Ads connector | Sync campagnes + conversions |
| GA4 connector | Sessions, events, traffic sources |
| Export CODIR | PDF/PowerPoint Command Center |

## Phase 1D — Polish & Launch (Semaines 16–22)

| Tâche | Détail |
| --- | --- |
| Onboarding guidé | Wizard connexion CRM → premier dashboard |
| Admin panel | Users, roles, settings, audit logs |
| Brevo connector | Sync emails + stats |
| E2E tests critiques | Parcours CMO complet |
| Performance tuning | Indexes, caching, code splitting |
| Pilote 3–5 clients | Déploiement, support, feedback |

## Phase 2 — Industrialisation (Mois 6–12)

- Campaign Manager complet
- Marketing Automation Engine (workflow builder + n8n)
- Experiment Lab (A/B testing)
- Attribution multi-touch avancée + simulation What-If
- WhatsApp Business API connector
- Scoring IA avancé (ML models)
- Benchmark sectoriel

## Phase 3 — Expansion (Mois 12–24)

- Brand Intelligence
- Growth Academy
- Marketplace connecteurs
- Multi-pays / multi-devises avancé
- Mobile app (React Native)

---

# 21. Conventions & Standards

## 21.1 Code Style

| Règle | Standard |
| --- | --- |
| Language | TypeScript strict (`strict: true`, `noUncheckedIndexedAccess: true`) |
| Linting | ESLint + @typescript-eslint |
| Formatting | Prettier (2 spaces, single quotes, trailing comma) |
| Naming | camelCase (variables/functions), PascalCase (types/components), UPPER_SNAKE (env/const) |
| Imports | Absolute imports via path aliases (`@/`, `@shared/`) |
| Commits | Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`) |
| Branches | `feature/MODULE-description`, `fix/MODULE-description`, `hotfix/description` |

## 21.2 Structure des modules API

Chaque module suit la structure :

```
modules/
  my-module/
    my-module.controller.ts   # Route handlers (thin)
    my-module.service.ts      # Business logic
    my-module.routes.ts       # Express router definition
    my-module.schema.ts       # Zod validation schemas
    my-module.types.ts        # TypeScript interfaces
    __tests__/
      my-module.service.test.ts
      my-module.controller.test.ts
```

## 21.3 Gestion d'erreurs

```typescript
// apps/api/src/utils/errors.ts
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    public message: string,
    public details?: unknown
  ) {
    super(message);
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

// Codes d'erreur standardisés
export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  CONNECTOR_ERROR: 'CONNECTOR_ERROR',
  AI_ERROR: 'AI_ERROR',
  SYNC_ERROR: 'SYNC_ERROR',
} as const;
```

---

# 22. Annexes

## 22.1 Diagramme relationnel simplifié

```mermaid
erDiagram
    Tenant ||--o{ User : has
    Tenant ||--o{ Account : has
    Tenant ||--o{ Contact : has
    Tenant ||--o{ Campaign : has
    Tenant ||--o{ Channel : has
    Tenant ||--o{ Objective : has

    Account ||--o{ Contact : has
    Account ||--o{ Opportunity : has
    Account ||--o{ Sale : has

    Contact ||--o{ Interaction : generates
    Contact ||--o{ Lead : becomes
    Contact ||--o{ Score : has
    Contact ||--o{ AttributionTouchpoint : involved

    Campaign ||--o{ Interaction : generates
    Campaign ||--o{ Lead : sources
    Campaign ||--o{ AttributionTouchpoint : attributed

    Lead ||--o| Opportunity : converts
    Opportunity ||--o{ Sale : closes
    Sale ||--o{ Transaction : produces

    Recommendation ||--o{ GrowthAction : triggers
    User ||--o{ GrowthAction : assigned
    User ||--o{ CopilotSession : uses
```

## 22.2 Dépendances npm principales

### apps/api

```json
{
  "dependencies": {
    "express": "^5.0.0",
    "@prisma/client": "^6.0.0",
    "bullmq": "^5.0.0",
    "ioredis": "^5.0.0",
    "@anthropic-ai/sdk": "^1.0.0",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^3.0.0",
    "zod": "^3.23.0",
    "winston": "^3.0.0",
    "morgan": "^1.10.0",
    "helmet": "^8.0.0",
    "cors": "^2.8.0",
    "swagger-jsdoc": "^6.0.0",
    "swagger-ui-express": "^5.0.0",
    "@sentry/node": "^8.0.0",
    "multer": "^2.0.0",
    "csv-parse": "^5.0.0",
    "pdfkit": "^0.15.0",
    "otplib": "^12.0.0"
  }
}
```

### apps/web

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router": "^7.0.0",
    "@tanstack/react-query": "^5.0.0",
    "zustand": "^5.0.0",
    "recharts": "^2.0.0",
    "axios": "^1.7.0",
    "i18next": "^25.0.0",
    "react-i18next": "^15.0.0",
    "date-fns": "^4.0.0",
    "lucide-react": "^0.400.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^3.0.0",
    "@radix-ui/react-dialog": "^1.0.0",
    "@radix-ui/react-dropdown-menu": "^2.0.0",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-tabs": "^1.0.0",
    "@radix-ui/react-tooltip": "^1.0.0",
    "react-hook-form": "^7.0.0",
    "@hookform/resolvers": "^4.0.0",
    "sonner": "^2.0.0",
    "@sentry/react": "^8.0.0"
  }
}
```

## 22.3 Références

| Document | Lien |
| --- | --- |
| Cahier des charges fonctionnel | [CAHIER_DES_CHARGES_YADEC_GROWTH_OS_AMELIORE.md](file:///c:/Projets/growth_OS/CAHIER_DES_CHARGES_YADEC_GROWTH_OS_AMELIORE.md) |
| Design system | [DESIGN-growth.md](file:///c:/Projets/growth_OS/DESIGN-growth.md) |
| Prisma docs (multi-tenant RLS) | https://www.prisma.io/docs |
| Express.js 5 | https://expressjs.com/ |
| React Router v7 | https://reactrouter.com/ |
| BullMQ | https://docs.bullmq.io/ |
| Anthropic Claude API | https://docs.anthropic.com/ |
| Render.com | https://render.com/docs |
| shadcn/ui | https://ui.shadcn.com/ |
| TanStack Query | https://tanstack.com/query |

---

> [!NOTE]
> Ce cahier des charges technique est un document vivant. Il sera mis à jour au fur et à mesure de l'avancement du projet, notamment lors des phases de validation avec les clients pilotes.

---

**Document rédigé par : YADEC Consulting — Direction Technique**
**Date : Août 2026**
**Version : 1.0**
