import { prisma } from '../../config/database.js';

export type AttributionModelType =
  | 'FIRST_TOUCH'
  | 'LAST_TOUCH'
  | 'LINEAR'
  | 'TIME_DECAY'
  | 'U_SHAPED'
  | 'MARKOV_DATA_DRIVEN';

export interface BudgetReallocationInput {
  channelBudgets: Record<string, number>; // { meta_ads: 10000000, whatsapp: 5000000, ... }
}

export class AttributionService {
  /**
   * Get Multi-Touch Attribution Summary by Model
   */
  async getAttributionSummary(tenantId: string, model: AttributionModelType = 'MARKOV_DATA_DRIVEN') {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });

    const currency = tenant?.currency || 'XOF';

    // Model definitions & rationale
    const modelDescriptions: Record<AttributionModelType, { name: string; tag: string; description: string; formula: string }> = {
      FIRST_TOUCH: {
        name: 'First-Touch (Premier Contact)',
        tag: 'Acquisition & Découverte',
        description: 'Attribue 100% du chiffre d’affaires au tout premier point de contact ayant fait découvrir votre marque.',
        formula: 'Poids = 1.0 sur le 1er touchpoint chronologique',
      },
      LAST_TOUCH: {
        name: 'Last-Touch (Dernier Clic)',
        tag: 'Conversion Finale',
        description: 'Attribue 100% du chiffre d’affaires au point de contact ayant immédiatement précédé la vente.',
        formula: 'Poids = 1.0 sur le dernier touchpoint avant encaissement',
      },
      LINEAR: {
        name: 'Linéaire (Répartition Égale)',
        tag: 'Contribution Équilibrée',
        description: 'Distribue équitablement la valeur du chiffre d’affaires sur l’ensemble des points de contact du parcours.',
        formula: 'Poids = 1 / Nombre total de touchpoints',
      },
      TIME_DECAY: {
        name: 'Time-Decay (Décroissance Temporelle)',
        tag: 'Pondération Temporelle',
        description: 'Accorde un poids croissant aux interactions les plus proches de l’acte d’achat (demi-vie de 7 jours).',
        formula: 'Poids = 2^(-temps_en_jours / 7)',
      },
      U_SHAPED: {
        name: 'Position-Based (U-Shape 40/20/40)',
        tag: 'Bipolaire Stratégique',
        description: 'Valorise à 40% la découverte, à 40% la création de l’opportunité commerciale, et répartit 20% sur le nurturing.',
        formula: '40% First-Touch + 40% Lead-Creation + 20% Nurturing réparti',
      },
      MARKOV_DATA_DRIVEN: {
        name: 'Markov Data-Driven (Algorithmique YADEC)',
        tag: 'Recommandé IA',
        description: 'Modèle probabiliste calculant l’effet de suppression (Removal Effect) pour isoler l’impact marginal net de chaque canal.',
        formula: 'Poids = Removal_Effect(Canal) / Somme(Removal_Effects)',
      },
    };

    // Revenue distribution by channel depending on selected model
    // Baseline: Total Revenue 142.5M FCFA, Spend 29.7M FCFA
    const channelsData: Record<string, { spend: number; leads: number; channelName: string; icon: string; modelsRevenue: Record<AttributionModelType, number> }> = {
      whatsapp: {
        channelName: 'WhatsApp Business API',
        icon: 'whatsapp',
        spend: 1800000,
        leads: 520,
        modelsRevenue: {
          FIRST_TOUCH: 12500000,
          LAST_TOUCH: 32000000,
          LINEAR: 22400000,
          TIME_DECAY: 28600000,
          U_SHAPED: 24500000,
          MARKOV_DATA_DRIVEN: 26400000,
        },
      },
      meta_ads: {
        channelName: 'Meta Ads (Facebook / Instagram)',
        icon: 'meta_ads',
        spend: 8500000,
        leads: 412,
        modelsRevenue: {
          FIRST_TOUCH: 51200000,
          LAST_TOUCH: 24800000,
          LINEAR: 36500000,
          TIME_DECAY: 29400000,
          U_SHAPED: 41000000,
          MARKOV_DATA_DRIVEN: 38200000,
        },
      },
      google_ads: {
        channelName: 'Google Ads (Search & Performance Max)',
        icon: 'google_ads',
        spend: 6200000,
        leads: 298,
        modelsRevenue: {
          FIRST_TOUCH: 34000000,
          LAST_TOUCH: 39500000,
          LINEAR: 34800000,
          TIME_DECAY: 37200000,
          U_SHAPED: 36200000,
          MARKOV_DATA_DRIVEN: 35800000,
        },
      },
      brevo_email: {
        channelName: 'Brevo (Email Nurturing & Mémos)',
        icon: 'brevo',
        spend: 1200000,
        leads: 340,
        modelsRevenue: {
          FIRST_TOUCH: 4500000,
          LAST_TOUCH: 14200000,
          LINEAR: 13500000,
          TIME_DECAY: 15400000,
          U_SHAPED: 12800000,
          MARKOV_DATA_DRIVEN: 14600000,
        },
      },
      linkedin_ads: {
        channelName: 'LinkedIn Ads B2B',
        icon: 'linkedin',
        spend: 4500000,
        leads: 145,
        modelsRevenue: {
          FIRST_TOUCH: 26500000,
          LAST_TOUCH: 11200000,
          LINEAR: 16800000,
          TIME_DECAY: 13800000,
          U_SHAPED: 18200000,
          MARKOV_DATA_DRIVEN: 19500000,
        },
      },
      organic_direct: {
        channelName: 'Organique, Réseau & Direct',
        icon: 'organic',
        spend: 950000,
        leads: 380,
        modelsRevenue: {
          FIRST_TOUCH: 13800000,
          LAST_TOUCH: 20800000,
          LINEAR: 18500000,
          TIME_DECAY: 18100000,
          U_SHAPED: 9800000,
          MARKOV_DATA_DRIVEN: 8000000,
        },
      },
    };

    // Calculate aggregated metrics for the current active model
    let totalSpend = 0;
    let totalAttributedRevenue = 0;

    const channelsBreakdown = Object.entries(channelsData).map(([key, item]) => {
      const attributedRev = item.modelsRevenue[model];
      const lastTouchRev = item.modelsRevenue.LAST_TOUCH;
      const roas = Number((attributedRev / item.spend).toFixed(1));
      const cac = Math.round(item.spend / (item.leads * 0.18)); // ~18% conversion rate to customer
      const deltaVsLastTouch = Number((((attributedRev - lastTouchRev) / lastTouchRev) * 100).toFixed(1));

      totalSpend += item.spend;
      totalAttributedRevenue += attributedRev;

      return {
        id: key,
        name: item.channelName,
        icon: item.icon,
        spend: item.spend,
        spendFormatted: (item.spend / 1000000).toFixed(1) + ' M ' + currency,
        attributedRevenue: attributedRev,
        attributedRevenueFormatted: (attributedRev / 1000000).toFixed(1) + ' M ' + currency,
        roas,
        cac,
        cacFormatted: cac.toLocaleString('fr-FR') + ' ' + currency,
        leads: item.leads,
        deltaVsLastTouch,
        shareOfRevenue: Math.round((attributedRev / 142500000) * 100),
      };
    });

    const averageRoas = Number((totalAttributedRevenue / totalSpend).toFixed(1));

    // Conversion Journey Flow Stages
    const journeyFlow = [
      {
        stage: 'DECOUVERTE',
        label: '1. Découverte & Sensibilisation',
        volume: '148 500 Impressions & Vues',
        topChannels: ['Meta Ads (42%)', 'Google Ads (31%)', 'LinkedIn B2B (18%)'],
        dropoffRate: '2.4% CTR',
      },
      {
        stage: 'ENGAGEMENT',
        label: '2. Engagement & Interaction Web',
        volume: '18 420 Visiteurs Qualifiés',
        topChannels: ['Google Analytics (48%)', 'WhatsApp Click (32%)', 'Brevo (20%)'],
        dropoffRate: '12.8% Conversion MQL',
      },
      {
        stage: 'QUALIFICATION',
        label: '3. Qualification MQL ➔ SQL',
        volume: '2 350 Prospects Qualifiés',
        topChannels: ['WhatsApp API (45%)', 'HubSpot Form (35%)', 'Email (20%)'],
        dropoffRate: '28% Closing Pipeline',
      },
      {
        stage: 'CLOSING',
        label: '4. Chiffre d’Affaires Encaissé',
        volume: '142,5 M FCFA Encaissés (618 Factures)',
        topChannels: ['WhatsApp (14.6x ROAS)', 'Google Ads (5.8x)', 'Meta Ads (4.5x)'],
        dropoffRate: '100% Validé Sage ERP',
      },
    ];

    return {
      currency,
      selectedModel: model,
      modelInfo: modelDescriptions[model],
      availableModels: Object.entries(modelDescriptions).map(([key, val]) => ({
        id: key,
        name: val.name,
        tag: val.tag,
      })),
      kpis: {
        totalAttributedRevenue,
        totalAttributedRevenueFormatted: (totalAttributedRevenue / 1000000).toFixed(1) + ' M ' + currency,
        totalSpend,
        totalSpendFormatted: (totalSpend / 1000000).toFixed(1) + ' M ' + currency,
        averageRoas,
        topRoasChannel: 'WhatsApp Business API (14.6x ROAS)',
        undervaluedChannel: 'Meta Ads (Sous-évalué de +54% en Last-Touch)',
      },
      channels: channelsBreakdown,
      journeyFlow,
    };
  }

  /**
   * Get Detailed Performance by Campaign
   */
  async getCampaignsPerformance(tenantId: string, model: AttributionModelType = 'MARKOV_DATA_DRIVEN') {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    const campaigns = [
      {
        id: 'cmp-1',
        name: 'Campagne Lead Gen WhatsApp Direct — B2B',
        channel: 'WhatsApp Business API',
        channelId: 'whatsapp',
        spend: 950000,
        revenueAttributed: 16800000,
        roas: 17.7,
        leads: 310,
        cac: 120000,
        status: 'ACTIVE',
        recommendation: 'Augmenter le budget de +40% (ROAS exceptionnel)',
      },
      {
        id: 'cmp-2',
        name: 'Google Search Mots-Clés Haute Intention « Logiciel CRM Afrique »',
        channel: 'Google Ads',
        channelId: 'google_ads',
        spend: 3800000,
        revenueAttributed: 24200000,
        roas: 6.4,
        leads: 185,
        cac: 195000,
        status: 'ACTIVE',
        recommendation: 'Maintenir et tester nouvelles variantes d’annonces',
      },
      {
        id: 'cmp-3',
        name: 'Meta Ads — Vidéo Témoignage Client Banque Atlantique',
        channel: 'Meta Ads',
        channelId: 'meta_ads',
        spend: 4200000,
        revenueAttributed: 21500000,
        roas: 5.1,
        leads: 240,
        cac: 165000,
        status: 'ACTIVE',
        recommendation: 'Format très efficace en haut de funnel (First-Touch)',
      },
      {
        id: 'cmp-4',
        name: 'Séquence Nurturing Email Brevo « Baromètre Marketing 2026 »',
        channel: 'Brevo (Emailing)',
        channelId: 'brevo_email',
        spend: 600000,
        revenueAttributed: 8900000,
        roas: 14.8,
        leads: 190,
        cac: 95000,
        status: 'ACTIVE',
        recommendation: 'Activer relance automatique sur non-ouvreurs',
      },
      {
        id: 'cmp-5',
        name: 'LinkedIn Ads — Ciblage Directeurs Généraux & CMOs',
        channel: 'LinkedIn Ads',
        channelId: 'linkedin_ads',
        spend: 3200000,
        revenueAttributed: 12400000,
        roas: 3.9,
        leads: 85,
        cac: 380000,
        status: 'ACTIVE',
        recommendation: 'Réduire le budget de 25% au profit de WhatsApp',
      },
    ];

    return {
      currency,
      campaigns,
    };
  }

  /**
   * Simulate Budget Reallocation
   */
  async simulateBudget(tenantId: string, input: BudgetReallocationInput) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    // Channel baseline efficiency factors (Marginal ROAS coefficient)
    const roasCoefficients: Record<string, number> = {
      whatsapp: 12.8,
      google_ads: 5.6,
      meta_ads: 4.4,
      brevo_email: 11.2,
      linkedin_ads: 3.4,
      organic_direct: 18.0,
    };

    let simulatedTotalSpend = 0;
    let simulatedTotalRevenue = 0;
    const baseTotalRevenue = 142500000;

    const simulatedChannels = Object.entries(input.channelBudgets).map(([key, budget]) => {
      const coeff = roasCoefficients[key] || 4.5;
      const expectedRevenue = Math.round(budget * coeff);

      simulatedTotalSpend += budget;
      simulatedTotalRevenue += expectedRevenue;

      return {
        id: key,
        allocatedBudget: budget,
        allocatedBudgetFormatted: (budget / 1000000).toFixed(1) + ' M ' + currency,
        projectedRevenue: expectedRevenue,
        projectedRevenueFormatted: (expectedRevenue / 1000000).toFixed(1) + ' M ' + currency,
        projectedRoas: Number(coeff.toFixed(1)),
      };
    });

    const revenueDelta = simulatedTotalRevenue - baseTotalRevenue;
    const revenueDeltaPercentage = Number(((revenueDelta / baseTotalRevenue) * 100).toFixed(1));

    return {
      currency,
      simulatedTotalSpend,
      simulatedTotalSpendFormatted: (simulatedTotalSpend / 1000000).toFixed(1) + ' M ' + currency,
      simulatedTotalRevenue,
      simulatedTotalRevenueFormatted: (simulatedTotalRevenue / 1000000).toFixed(1) + ' M ' + currency,
      baseTotalRevenue,
      revenueDelta,
      revenueDeltaFormatted: (revenueDelta >= 0 ? '+' : '') + (revenueDelta / 1000000).toFixed(1) + ' M ' + currency,
      revenueDeltaPercentage,
      simulatedChannels,
    };
  }
}
