import { prisma } from '../../config/database.js';
import {
  CampaignType,
  CampaignStatus,
  CampaignObjective,
  ChannelType,
  CampaignDTO,
  CampaignKpisDTO,
  CampaignAlertDTO,
  CampaignDetailDTO,
  CreateCampaignInput,
  UpdateCampaignInput,
  CampaignFilterInput,
  PacingStatus,
} from '@yadec/shared';

// Initial baseline mock data that integrates seamlessly with Attribution Engine & Data Hub
let inMemoryCampaigns: CampaignDTO[] = [
  {
    id: 'cmp-1',
    tenantId: 'tenant-demo',
    name: 'Campagne Lead Gen WhatsApp Direct — B2B Côte d’Ivoire & Sénégal',
    type: CampaignType.WHATSAPP,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.REVENUE,
    budget: 1500000,
    budgetSpent: 950000,
    currency: 'XOF',
    pacingPercentage: 63,
    pacingStatus: 'ON_TRACK',
    startDate: '2026-07-01T00:00:00.000Z',
    endDate: '2026-09-30T23:59:59.000Z',
    targetRevenue: 20000000,
    targetLeads: 350,
    targetConversions: 30,
    owner: 'Awa Diallo (Growth Lead)',
    tags: ['WhatsApp B2B', 'LeadGen', 'Haute Intention', 'WA-API'],
    channels: [
      { id: 'ch-wa', type: ChannelType.WHATSAPP, name: 'WhatsApp Business API' },
    ],
    metrics: {
      impressions: 48500,
      clicks: 8420,
      ctr: 17.36,
      leadsMql: 310,
      leadsSql: 92,
      dealsWon: 24,
      costPerMql: 3064,
      costPerSql: 10326,
      cac: 39583,
      attributedRevenue: 16800000,
      roas: 17.7,
      targetRevenue: 20000000,
      revenueAttainment: 84,
    },
    recommendation: 'Canal n°1 en efficacité budgétaire. Accélérer la diffusion et doubler l’enveloppe de relance.',
    createdAt: '2026-07-01T08:00:00.000Z',
    updatedAt: '2026-08-20T14:30:00.000Z',
  },
  {
    id: 'cmp-2',
    tenantId: 'tenant-demo',
    name: 'Google Search Mots-Clés Haute Intention « Logiciel CRM & ERP Afrique »',
    type: CampaignType.PAID_SEARCH,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.PIPELINE,
    budget: 5000000,
    budgetSpent: 3800000,
    currency: 'XOF',
    pacingPercentage: 76,
    pacingStatus: 'ON_TRACK',
    startDate: '2026-06-01T00:00:00.000Z',
    endDate: '2026-09-30T23:59:59.000Z',
    targetRevenue: 30000000,
    targetLeads: 220,
    targetConversions: 20,
    owner: 'Marc Yao (Digital Acquisition)',
    tags: ['Google Ads', 'Search Intent', 'B2B Software', 'High Intent'],
    channels: [
      { id: 'ch-google', type: ChannelType.GOOGLE_ADS, name: 'Google Ads Search' },
    ],
    metrics: {
      impressions: 62400,
      clicks: 3410,
      ctr: 5.46,
      leadsMql: 185,
      leadsSql: 64,
      dealsWon: 16,
      costPerMql: 20540,
      costPerSql: 59375,
      cac: 237500,
      attributedRevenue: 24200000,
      roas: 6.4,
      targetRevenue: 30000000,
      revenueAttainment: 80.7,
    },
    recommendation: 'Maintenir les enchères sur les expressions exactes et exclure les requêtes B2C hors cible.',
    createdAt: '2026-06-01T08:00:00.000Z',
    updatedAt: '2026-08-21T10:15:00.000Z',
  },
  {
    id: 'cmp-3',
    tenantId: 'tenant-demo',
    name: 'Meta Ads — Vidéo Témoignage Client Grands Comptes (Banque Atlantique)',
    type: CampaignType.PAID_SOCIAL,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.CONVERSION,
    budget: 6000000,
    budgetSpent: 4200000,
    currency: 'XOF',
    pacingPercentage: 70,
    pacingStatus: 'ON_TRACK',
    startDate: '2026-06-15T00:00:00.000Z',
    endDate: '2026-09-15T23:59:59.000Z',
    targetRevenue: 25000000,
    targetLeads: 280,
    targetConversions: 18,
    owner: 'Awa Diallo (Growth Lead)',
    tags: ['Meta Ads', 'Video Case Study', 'Brand Authority', 'Facebook/Insta'],
    channels: [
      { id: 'ch-meta', type: ChannelType.META_ADS, name: 'Meta Ads (FB/IG)' },
    ],
    metrics: {
      impressions: 185000,
      clicks: 5820,
      ctr: 3.15,
      leadsMql: 240,
      leadsSql: 78,
      dealsWon: 14,
      costPerMql: 17500,
      costPerSql: 53846,
      cac: 300000,
      attributedRevenue: 21500000,
      roas: 5.1,
      targetRevenue: 25000000,
      revenueAttainment: 86.0,
    },
    recommendation: 'Excellente découverte (First-Touch). Convertir les vues vidéo à 75% via une audience de reciblage WhatsApp.',
    createdAt: '2026-06-15T08:00:00.000Z',
    updatedAt: '2026-08-22T09:00:00.000Z',
  },
  {
    id: 'cmp-4',
    tenantId: 'tenant-demo',
    name: 'Séquence Nurturing Email Brevo — Baromètre Revenue Marketing 2026',
    type: CampaignType.EMAIL,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.RETENTION,
    budget: 1000000,
    budgetSpent: 600000,
    currency: 'XOF',
    pacingPercentage: 60,
    pacingStatus: 'ON_TRACK',
    startDate: '2026-07-10T00:00:00.000Z',
    endDate: '2026-10-30T23:59:59.000Z',
    targetRevenue: 12000000,
    targetLeads: 200,
    targetConversions: 15,
    owner: 'Fatou Ndiaye (CRM Specialist)',
    tags: ['Email Brevo', 'Nurturing', 'Livre Blanc', 'Automated'],
    channels: [
      { id: 'ch-brevo', type: ChannelType.EMAIL, name: 'Brevo Email Marketing' },
    ],
    metrics: {
      impressions: 12500,
      clicks: 2950,
      ctr: 23.6,
      leadsMql: 190,
      leadsSql: 85,
      dealsWon: 11,
      costPerMql: 3157,
      costPerSql: 7058,
      cac: 54545,
      attributedRevenue: 8900000,
      roas: 14.8,
      targetRevenue: 12000000,
      revenueAttainment: 74.2,
    },
    recommendation: 'Activer le trigger automatique de transmission aux commerciaux dès qu’un contact ouvre 3 fois l’email.',
    createdAt: '2026-07-10T08:00:00.000Z',
    updatedAt: '2026-08-19T11:20:00.000Z',
  },
  {
    id: 'cmp-5',
    tenantId: 'tenant-demo',
    name: 'LinkedIn Ads — Ciblage Directeurs Généraux & Décideurs C-Level',
    type: CampaignType.PAID_SOCIAL,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.LEADS,
    budget: 4500000,
    budgetSpent: 3200000,
    currency: 'XOF',
    pacingPercentage: 71,
    pacingStatus: 'OVER_PACING',
    startDate: '2026-05-01T00:00:00.000Z',
    endDate: '2026-09-30T23:59:59.000Z',
    targetRevenue: 18000000,
    targetLeads: 120,
    targetConversions: 10,
    owner: 'Marc Yao (Digital Acquisition)',
    tags: ['LinkedIn Ads', 'C-Level', 'ABM', 'Sponsored Content'],
    channels: [
      { id: 'ch-linkedin', type: ChannelType.LINKEDIN_ADS, name: 'LinkedIn Campaign Manager' },
    ],
    metrics: {
      impressions: 34000,
      clicks: 980,
      ctr: 2.88,
      leadsMql: 85,
      leadsSql: 38,
      dealsWon: 6,
      costPerMql: 37647,
      costPerSql: 84210,
      cac: 533333,
      attributedRevenue: 12400000,
      roas: 3.9,
      targetRevenue: 18000000,
      revenueAttainment: 68.9,
    },
    recommendation: 'CAC élevé (533k FCFA). Réallouer 25% du budget restant vers WhatsApp Business API pour baisser le coût d’acquisition.',
    createdAt: '2026-05-01T08:00:00.000Z',
    updatedAt: '2026-08-18T16:45:00.000Z',
  },
  {
    id: 'cmp-6',
    tenantId: 'tenant-demo',
    name: 'Sommet Finance & Fintech Abidjan 2026 — Sponsoring & Stand VIP',
    type: CampaignType.EVENT,
    status: CampaignStatus.ACTIVE,
    objective: CampaignObjective.REVENUE,
    budget: 8000000,
    budgetSpent: 5500000,
    currency: 'XOF',
    pacingPercentage: 68,
    pacingStatus: 'ON_TRACK',
    startDate: '2026-06-01T00:00:00.000Z',
    endDate: '2026-10-15T23:59:59.000Z',
    targetRevenue: 40000000,
    targetLeads: 150,
    targetConversions: 12,
    owner: 'Awa Diallo (Growth Lead)',
    tags: ['Event', 'Sponsoring', 'Abidjan Fintech', 'High ACV'],
    channels: [
      { id: 'ch-events', type: ChannelType.EVENTS, name: 'Événements & Salons' },
    ],
    metrics: {
      impressions: 5000,
      clicks: 1420,
      ctr: 28.4,
      leadsMql: 140,
      leadsSql: 52,
      dealsWon: 8,
      costPerMql: 39285,
      costPerSql: 105769,
      cac: 687500,
      attributedRevenue: 34000000,
      roas: 6.2,
      targetRevenue: 40000000,
      revenueAttainment: 85.0,
    },
    recommendation: 'Panier moyen très élevé (4,25M FCFA / deal). Finaliser les 6 opportunités SQL encore en négociation.',
    createdAt: '2026-06-01T08:00:00.000Z',
    updatedAt: '2026-08-22T08:30:00.000Z',
  },
];

export class CampaignsService {
  /**
   * Get Campaigns list with filtering, searching, and sorting
   */
  async getCampaignsList(tenantId: string, filters: CampaignFilterInput = {}): Promise<CampaignDTO[]> {
    let list = [...inMemoryCampaigns];

    // Filter by Channel
    if (filters.channel && filters.channel !== 'ALL') {
      list = list.filter((c) =>
        c.channels.some((ch) => ch.type.toLowerCase() === filters.channel?.toLowerCase() || ch.id === filters.channel)
      );
    }

    // Filter by Status
    if (filters.status) {
      list = list.filter((c) => c.status === filters.status);
    }

    // Filter by Objective
    if (filters.objective) {
      list = list.filter((c) => c.objective === filters.objective);
    }

    // Search query
    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.owner?.toLowerCase().includes(q)
      );
    }

    // Sorting
    const sortBy = filters.sortBy || 'roas';
    const sortOrder = filters.sortOrder || 'desc';

    list.sort((a, b) => {
      let valA = 0;
      let valB = 0;

      switch (sortBy) {
        case 'roas':
          valA = a.metrics.roas;
          valB = b.metrics.roas;
          break;
        case 'revenue':
          valA = a.metrics.attributedRevenue;
          valB = b.metrics.attributedRevenue;
          break;
        case 'budget':
          valA = a.budget;
          valB = b.budget;
          break;
        case 'spent':
          valA = a.budgetSpent;
          valB = b.budgetSpent;
          break;
        case 'date':
          valA = new Date(a.createdAt).getTime();
          valB = new Date(b.createdAt).getTime();
          break;
        case 'name':
          return sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        default:
          valA = a.metrics.roas;
          valB = b.metrics.roas;
      }

      return sortOrder === 'asc' ? valA - valB : valB - valA;
    });

    return list;
  }

  /**
   * Get Overall KPIs for the Campaign Cockpit
   */
  async getCampaignKpis(tenantId: string): Promise<CampaignKpisDTO> {
    const list = inMemoryCampaigns;

    const totalBudget = list.reduce((acc, c) => acc + c.budget, 0);
    const totalSpent = list.reduce((acc, c) => acc + c.budgetSpent, 0);
    const totalAttributedRevenue = list.reduce((acc, c) => acc + c.metrics.attributedRevenue, 0);
    const totalMql = list.reduce((acc, c) => acc + c.metrics.leadsMql, 0);
    const totalSql = list.reduce((acc, c) => acc + c.metrics.leadsSql, 0);
    const totalDealsWon = list.reduce((acc, c) => acc + c.metrics.dealsWon, 0);

    const overallRoas = totalSpent > 0 ? Number((totalAttributedRevenue / totalSpent).toFixed(2)) : 0;
    const overallPacingPercentage = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
    const averageCac = totalDealsWon > 0 ? Math.round(totalSpent / totalDealsWon) : 0;
    const activeCampaignsCount = list.filter((c) => c.status === CampaignStatus.ACTIVE).length;

    // Channel breakdown
    const channelMap = new Map<ChannelType, {
      name: string;
      budget: number;
      spent: number;
      revenue: number;
      mql: number;
      deals: number;
      count: number;
    }>();

    for (const c of list) {
      for (const ch of c.channels) {
        const existing = channelMap.get(ch.type) || {
          name: ch.name,
          budget: 0,
          spent: 0,
          revenue: 0,
          mql: 0,
          deals: 0,
          count: 0,
        };
        existing.budget += c.budget;
        existing.spent += c.budgetSpent;
        existing.revenue += c.metrics.attributedRevenue;
        existing.mql += c.metrics.leadsMql;
        existing.deals += c.metrics.dealsWon;
        existing.count += 1;
        channelMap.set(ch.type, existing);
      }
    }

    const channelBreakdown = Array.from(channelMap.entries()).map(([type, stats]) => ({
      channelType: type,
      channelName: stats.name,
      campaignsCount: stats.count,
      budget: stats.budget,
      spent: stats.spent,
      revenueAttributed: stats.revenue,
      roas: stats.spent > 0 ? Number((stats.revenue / stats.spent).toFixed(1)) : 0,
      cac: stats.deals > 0 ? Math.round(stats.spent / stats.deals) : 0,
      leadsMql: stats.mql,
    }));

    return {
      totalBudget,
      totalSpent,
      overallPacingPercentage,
      overallRoas,
      totalAttributedRevenue,
      averageCac,
      totalMql,
      totalSql,
      activeCampaignsCount,
      channelBreakdown,
      currency: 'XOF',
    };
  }

  /**
   * Get Strategic Optimization Alerts
   */
  async getCampaignAlerts(tenantId: string): Promise<CampaignAlertDTO[]> {
    return [
      {
        id: 'alert-1',
        campaignId: 'cmp-5',
        campaignName: 'LinkedIn Ads — Ciblage Directeurs Généraux',
        channelType: ChannelType.LINKEDIN_ADS,
        severity: 'WARNING',
        title: 'CAC Élevé (533k FCFA) sur LinkedIn Ads',
        description: 'La campagne consomme 71% de son budget avec un ROAS de 3.9x inférieur au standard cible (5.0x).',
        suggestedAction: 'Réallouer 1 000 000 FCFA vers WhatsApp Business API pour capter plus de MQLs à coût réduit.',
        impactPotential: '+3,4 M FCFA de CA additionnel',
      },
      {
        id: 'alert-2',
        campaignId: 'cmp-1',
        campaignName: 'Campagne Lead Gen WhatsApp Direct — B2B',
        channelType: ChannelType.WHATSAPP,
        severity: 'OPPORTUNITY',
        title: 'Surperformance Exceptionnelle WhatsApp (ROAS 17.7x)',
        description: 'Le canal WhatsApp surperforme avec un coût d’acquisition de seulement 39k FCFA par client signé.',
        suggestedAction: 'Augmenter le plafond budgétaire de +500 000 FCFA sur le segment PME / ETI.',
        impactPotential: '+8,8 M FCFA de pipeline qualifié',
      },
      {
        id: 'alert-3',
        campaignId: 'cmp-3',
        campaignName: 'Meta Ads — Vidéo Témoignage Client Banque Atlantique',
        channelType: ChannelType.META_ADS,
        severity: 'CRITICAL',
        title: 'Décroissance de Conversion MQL → SQL sur Meta Ads',
        description: 'Baisse de 18% du taux de qualification des leads issus de Facebook depuis 14 jours.',
        suggestedAction: 'Activer le formulaire de pré-qualification WhatsApp immédiat après le lead form Facebook.',
        impactPotential: '+12 SQLs additionnels estimés',
      },
    ];
  }

  /**
   * Get Detailed Campaign info by ID
   */
  async getCampaignById(tenantId: string, id: string): Promise<CampaignDetailDTO | null> {
    const campaign = inMemoryCampaigns.find((c) => c.id === id);
    if (!campaign) return null;

    // Funnel stages
    const funnel = [
      { stage: 'Impressions & Vues', count: campaign.metrics.impressions, conversionRate: 100 },
      { stage: 'Clics & Visites Qualifiées', count: campaign.metrics.clicks, conversionRate: campaign.metrics.ctr, costPerUnit: Math.round(campaign.budgetSpent / campaign.metrics.clicks) },
      { stage: 'Leads MQL Générés', count: campaign.metrics.leadsMql, conversionRate: Number(((campaign.metrics.leadsMql / campaign.metrics.clicks) * 100).toFixed(1)), costPerUnit: campaign.metrics.costPerMql },
      { stage: 'Opportunités SQL Validées', count: campaign.metrics.leadsSql, conversionRate: Number(((campaign.metrics.leadsSql / campaign.metrics.leadsMql) * 100).toFixed(1)), costPerUnit: campaign.metrics.costPerSql },
      { stage: 'Contrats & Deals Gagnés', count: campaign.metrics.dealsWon, conversionRate: Number(((campaign.metrics.dealsWon / campaign.metrics.leadsSql) * 100).toFixed(1)), costPerUnit: campaign.metrics.cac },
    ];

    // Weekly performance trend points
    const trend = [
      { date: 'Semaine 1', spend: Math.round(campaign.budgetSpent * 0.15), revenue: Math.round(campaign.metrics.attributedRevenue * 0.1), leads: Math.round(campaign.metrics.leadsMql * 0.12) },
      { date: 'Semaine 2', spend: Math.round(campaign.budgetSpent * 0.22), revenue: Math.round(campaign.metrics.attributedRevenue * 0.18), leads: Math.round(campaign.metrics.leadsMql * 0.2) },
      { date: 'Semaine 3', spend: Math.round(campaign.budgetSpent * 0.28), revenue: Math.round(campaign.metrics.attributedRevenue * 0.32), leads: Math.round(campaign.metrics.leadsMql * 0.3) },
      { date: 'Semaine 4', spend: Math.round(campaign.budgetSpent * 0.35), revenue: Math.round(campaign.metrics.attributedRevenue * 0.4), leads: Math.round(campaign.metrics.leadsMql * 0.38) },
    ];

    // Associated CRM Accounts
    const associatedAccounts = [
      { id: 'acc-1', name: 'Banque Atlantique Côte d’Ivoire', dealAmount: 8500000, stage: 'CLOSED_WON', closedAt: '2026-08-04' },
      { id: 'acc-2', name: 'CFAO Retail Sénégal', dealAmount: 4800000, stage: 'CLOSED_WON', closedAt: '2026-08-11' },
      { id: 'acc-3', name: 'Société Générale Cameroun', dealAmount: 12000000, stage: 'NEGOTIATION', closedAt: '2026-08-18' },
      { id: 'acc-4', name: 'Orange Digital Center', dealAmount: 3500000, stage: 'CLOSED_WON', closedAt: '2026-08-20' },
    ];

    return {
      ...campaign,
      funnel,
      trend,
      associatedAccounts,
    };
  }

  /**
   * Create a new Campaign
   */
  async createCampaign(tenantId: string, input: CreateCampaignInput): Promise<CampaignDTO> {
    const id = `cmp-${Date.now()}`;
    const budget = input.budget;
    const budgetSpent = 0;
    const targetRevenue = input.targetRevenue || budget * 5;
    const targetLeads = input.targetLeads || 100;

    const channelSummaries = input.channelTypes.map((type) => {
      const name = this.formatChannelName(type);
      return { id: `ch-${type.toLowerCase()}`, type, name };
    });

    const newCampaign: CampaignDTO = {
      id,
      tenantId,
      name: input.name,
      type: input.type,
      status: input.status || CampaignStatus.ACTIVE,
      objective: input.objective || CampaignObjective.REVENUE,
      budget,
      budgetSpent,
      currency: input.currency || 'XOF',
      pacingPercentage: 0,
      pacingStatus: 'ON_TRACK',
      startDate: input.startDate || new Date().toISOString(),
      endDate: input.endDate || null,
      targetRevenue,
      targetLeads,
      targetConversions: input.targetConversions || 10,
      owner: input.owner || 'Équipe Growth Marketing',
      tags: input.tags.length > 0 ? input.tags : ['Nouvelle Campagne', 'Q3 2026'],
      channels: channelSummaries,
      metrics: {
        impressions: 0,
        clicks: 0,
        ctr: 0,
        leadsMql: 0,
        leadsSql: 0,
        dealsWon: 0,
        costPerMql: 0,
        costPerSql: 0,
        cac: 0,
        attributedRevenue: 0,
        roas: 0,
        targetRevenue,
        revenueAttainment: 0,
      },
      recommendation: 'Campagne nouvellement lancée. Les premières métriques d’attribution seront synchronisées sous 24h.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    inMemoryCampaigns = [newCampaign, ...inMemoryCampaigns];
    return newCampaign;
  }

  /**
   * Update existing campaign
   */
  async updateCampaign(tenantId: string, id: string, input: UpdateCampaignInput): Promise<CampaignDTO | null> {
    const index = inMemoryCampaigns.findIndex((c) => c.id === id);
    if (index === -1) return null;

    const existing = inMemoryCampaigns[index];
    const budget = input.budget !== undefined ? input.budget : existing.budget;
    const budgetSpent = input.budgetSpent !== undefined ? input.budgetSpent : existing.budgetSpent;
    const pacingPercentage = budget > 0 ? Math.round((budgetSpent / budget) * 100) : 0;
    const pacingStatus: PacingStatus = pacingPercentage > 90 ? 'OVER_PACING' : pacingPercentage < 30 ? 'UNDER_PACING' : 'ON_TRACK';

    const updated: CampaignDTO = {
      ...existing,
      ...input,
      budget,
      budgetSpent,
      pacingPercentage,
      pacingStatus,
      updatedAt: new Date().toISOString(),
    };

    inMemoryCampaigns[index] = updated;
    return updated;
  }

  /**
   * Toggle or update Campaign status
   */
  async updateCampaignStatus(tenantId: string, id: string, status: CampaignStatus): Promise<CampaignDTO | null> {
    const campaign = inMemoryCampaigns.find((c) => c.id === id);
    if (!campaign) return null;

    campaign.status = status;
    campaign.updatedAt = new Date().toISOString();
    return campaign;
  }

  /**
   * Delete or archive campaign
   */
  async deleteCampaign(tenantId: string, id: string): Promise<boolean> {
    const index = inMemoryCampaigns.findIndex((c) => c.id === id);
    if (index === -1) return false;

    inMemoryCampaigns.splice(index, 1);
    return true;
  }

  private formatChannelName(type: ChannelType): string {
    switch (type) {
      case ChannelType.META_ADS:
        return 'Meta Ads (Facebook & Instagram)';
      case ChannelType.GOOGLE_ADS:
        return 'Google Ads Search & Display';
      case ChannelType.LINKEDIN_ADS:
        return 'LinkedIn Campaign Manager';
      case ChannelType.WHATSAPP:
        return 'WhatsApp Business API';
      case ChannelType.EMAIL:
        return 'Brevo Emailing Automation';
      case ChannelType.EVENTS:
        return 'Événements & Salons Professionnels';
      case ChannelType.SMS:
        return 'Campagnes SMS Direct';
      case ChannelType.CONTENT:
        return 'Content Marketing & SEO';
      case ChannelType.PARTNER:
        return 'Partenariats Stratégiques';
      default:
        return type;
    }
  }
}

export const campaignsService = new CampaignsService();
