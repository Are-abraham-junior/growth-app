import { z } from 'zod';
import { CampaignType, CampaignStatus, CampaignObjective, ChannelType } from '../enums.js';

export const createCampaignSchema = z.object({
  name: z.string().min(3, 'Le nom de la campagne doit comporter au moins 3 caractères'),
  type: z.nativeEnum(CampaignType),
  objective: z.nativeEnum(CampaignObjective).default(CampaignObjective.REVENUE),
  status: z.nativeEnum(CampaignStatus).default(CampaignStatus.ACTIVE),
  budget: z.number().positive('Le budget doit être supérieur à 0'),
  currency: z.string().default('XOF'),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
  targetRevenue: z.number().nonnegative().optional().nullable(),
  targetLeads: z.number().int().nonnegative().optional().nullable(),
  targetConversions: z.number().int().nonnegative().optional().nullable(),
  channelTypes: z.array(z.nativeEnum(ChannelType)).min(1, 'Au moins un canal doit être sélectionné'),
  owner: z.string().optional().nullable(),
  tags: z.array(z.string()).default([]),
  fromActionId: z.string().optional().nullable(),
});

export type CreateCampaignInput = z.infer<typeof createCampaignSchema>;

export const updateCampaignSchema = createCampaignSchema.partial().extend({
  budgetSpent: z.number().nonnegative().optional(),
});

export type UpdateCampaignInput = z.infer<typeof updateCampaignSchema>;

export const campaignFilterSchema = z.object({
  channel: z.string().optional(),
  status: z.nativeEnum(CampaignStatus).optional(),
  objective: z.nativeEnum(CampaignObjective).optional(),
  search: z.string().optional(),
  sortBy: z.enum(['roas', 'revenue', 'budget', 'spent', 'date', 'name']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type CampaignFilterInput = z.infer<typeof campaignFilterSchema>;
