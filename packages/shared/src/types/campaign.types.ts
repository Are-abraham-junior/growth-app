import { CampaignType, CampaignStatus, CampaignObjective, ChannelType } from '../enums.js';

export type PacingStatus = 'ON_TRACK' | 'OVER_PACING' | 'UNDER_PACING';

export interface CampaignChannelSummary {
  id: string;
  type: ChannelType;
  name: string;
}

export interface CampaignMetrics {
  impressions: number;
  clicks: number;
  ctr: number;
  leadsMql: number;
  leadsSql: number;
  dealsWon: number;
  costPerMql: number;
  costPerSql: number;
  cac: number;
  attributedRevenue: number;
  roas: number;
  targetRevenue: number;
  revenueAttainment: number; // in %
}

export interface CampaignDTO {
  id: string;
  tenantId: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  objective: CampaignObjective;
  budget: number;
  budgetSpent: number;
  currency: string;
  pacingPercentage: number;
  pacingStatus: PacingStatus;
  startDate: string | null;
  endDate: string | null;
  targetRevenue: number | null;
  targetLeads: number | null;
  targetConversions: number | null;
  owner: string | null;
  tags: string[];
  channels: CampaignChannelSummary[];
  metrics: CampaignMetrics;
  recommendation?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChannelPerformanceSummary {
  channelType: ChannelType;
  channelName: string;
  campaignsCount: number;
  budget: number;
  spent: number;
  revenueAttributed: number;
  roas: number;
  cac: number;
  leadsMql: number;
}

export interface CampaignKpisDTO {
  totalBudget: number;
  totalSpent: number;
  overallPacingPercentage: number;
  overallRoas: number;
  totalAttributedRevenue: number;
  averageCac: number;
  totalMql: number;
  totalSql: number;
  activeCampaignsCount: number;
  channelBreakdown: ChannelPerformanceSummary[];
  currency: string;
}

export interface CampaignAlertDTO {
  id: string;
  campaignId: string;
  campaignName: string;
  channelType: ChannelType;
  severity: 'CRITICAL' | 'WARNING' | 'OPPORTUNITY';
  title: string;
  description: string;
  suggestedAction: string;
  impactPotential: string;
}

export interface CampaignDetailFunnelStage {
  stage: string;
  count: number;
  conversionRate: number; // vs previous stage
  costPerUnit?: number;
}

export interface CampaignPerformancePoint {
  date: string;
  spend: number;
  revenue: number;
  leads: number;
}

export interface CampaignDetailDTO extends CampaignDTO {
  funnel: CampaignDetailFunnelStage[];
  trend: CampaignPerformancePoint[];
  associatedAccounts: {
    id: string;
    name: string;
    dealAmount: number;
    stage: string;
    closedAt: string;
  }[];
}
