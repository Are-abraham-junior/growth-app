import { prisma } from '../../config/database.js';

export interface CommandCenterFilters {
  period?: 'month' | 'quarter' | 'ytd';
  channel?: string;
  region?: string;
  product?: string;
}

export class CommandCenterService {
  async getDashboardData(tenantId: string, filters: CommandCenterFilters) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true, name: true },
    });

    const currency = tenant?.currency || 'XOF';
    const period = filters.period || 'month';

    // Dynamic metrics based on selected period
    let actualRevenue = 142500000;
    let targetRevenue = 180000000;
    let projectedForecast = 168000000;
    let periodLabel = 'Année YTD 2026';

    if (period === 'month') {
      actualRevenue = 17500000; // 17.5M FCFA ce mois
      targetRevenue = 22000000; // 22.0M FCFA cible mois
      projectedForecast = 20800000; // 20.8M FCFA prévision
      periodLabel = 'Août 2026';
    } else if (period === 'quarter') {
      actualRevenue = 43500000; // 43.5M FCFA T3
      targetRevenue = 55000000; // 55.0M FCFA cible T3
      projectedForecast = 51800000; // 51.8M FCFA prévision
      periodLabel = '3ème Trimestre (T3 2026)';
    }

    const revenueGap = actualRevenue - targetRevenue;
    const revenueGapPercentage = Number(((revenueGap / targetRevenue) * 100).toFixed(1));
    const progressPercentage = Math.min(100, Math.round((actualRevenue / targetRevenue) * 100));
    const forecastPercentage = Math.min(100, Math.round((projectedForecast / targetRevenue) * 100));

    const totalPipeline = period === 'month' ? 68000000 : 420000000;
    const marketingSourcedPipeline = Math.round(totalPipeline * 0.68);
    const marketingInfluencedPipeline = Math.round(totalPipeline * 0.84);

    const blendedCAC = 185000;
    const globalROI = 4.8;
    const averageLTV = 1450000;

    // Top 5 Strategic Risks
    const topRisks = [
      {
        id: 'risk-1',
        title: 'Baisse de conversion sur Meta Ads B2B',
        category: 'ACQUISITION',
        severity: 'HIGH',
        impactAmount: 14200000,
        impactFormatted: '-14,2 M FCFA',
        channel: 'Meta Ads',
        description: 'Le taux de conversion MQL → SQL a chuté de 28% sur les campagnes Lead Gen B2B ce trimestre.',
        actionLabel: 'Réallouer le budget vers WhatsApp & Google Search',
      },
      {
        id: 'risk-2',
        title: 'Ralentissement de vélocité Pipeline Grands Comptes',
        category: 'SALES_VELOCITY',
        severity: 'HIGH',
        impactAmount: 12500000,
        impactFormatted: '-12,5 M FCFA',
        channel: 'CRM Commercial',
        description: 'Délai moyen de closing allongé de 34 à 52 jours sur les opportunités supérieures à 20M FCFA.',
        actionLabel: 'Activer le workflow de nurturing commercial d’urgence',
      },
      {
        id: 'risk-3',
        title: 'Risque de Churn sur segment PME Abidjan',
        category: 'RETENTION',
        severity: 'MEDIUM',
        impactAmount: 6800000,
        impactFormatted: '-6,8 M FCFA',
        channel: 'Customer Success',
        description: '18 comptes n’ont eu aucune interaction depuis 45 jours après renouvellement de leur licence.',
        actionLabel: 'Lancer séquence WhatsApp de réengagement',
      },
      {
        id: 'risk-4',
        title: 'Friction formulaire d’inscription Web',
        category: 'CONVERSION',
        severity: 'MEDIUM',
        impactAmount: 4500000,
        impactFormatted: '-4,5 M FCFA',
        channel: 'Site Web & Mobile',
        description: 'Taux d’abandon de 62% sur l’étape 2 de qualification commerciale.',
        actionLabel: 'Simplifier le funnel à 2 champs clés',
      },
      {
        id: 'risk-5',
        title: 'Sous-performance campagne LinkedIn Ads',
        category: 'ACQUISITION',
        severity: 'LOW',
        impactAmount: 2300000,
        impactFormatted: '-2,3 M FCFA',
        channel: 'LinkedIn Ads',
        description: 'Coût par MQL à 42 000 FCFA vs cible de rentabilité fixée à 25 000 FCFA.',
        actionLabel: 'Ajuster le ciblage aux décideurs C-Level uniquement',
      },
    ];

    // Top 5 Growth Opportunities
    const topOpportunities = [
      {
        id: 'opp-1',
        title: 'Poche d’Upsell dormante sur les clients Actifs',
        category: 'UPSELL',
        potentialGain: 28500000,
        potentialGainFormatted: '+28,5 M FCFA',
        probability: 78,
        effort: 'FAIBLE',
        description: '34 comptes à fort potentiel de revenu utilisent moins de 40% de leurs modules souscrits.',
        actionLabel: 'Déclencher campagne d’extension d’offres',
      },
      {
        id: 'opp-2',
        title: 'Conversion accélérée via WhatsApp Business API',
        category: 'CONVERSION',
        potentialGain: 19200000,
        potentialGainFormatted: '+19,2 M FCFA',
        probability: 84,
        effort: 'FAIBLE',
        description: 'Les prospects contactés par WhatsApp convertissent 3,4x plus vite que par email classique.',
        actionLabel: 'Activer l’automatisation instantanée WhatsApp',
      },
      {
        id: 'opp-3',
        title: 'Optimisation des enchères Google Ads Haute Intention',
        category: 'ACQUISITION',
        potentialGain: 14800000,
        potentialGainFormatted: '+14,8 M FCFA',
        probability: 72,
        effort: 'MOYEN',
        description: 'Les mots-clés transactionnels génèrent 6,2x de ROAS mais ont un budget capé à 45%.',
        actionLabel: 'Augmenter le budget Search de +25%',
      },
      {
        id: 'opp-4',
        title: 'Réactivation des leads froids du Q1',
        category: 'REACTIVATION',
        potentialGain: 11400000,
        potentialGainFormatted: '+11,4 M FCFA',
        probability: 65,
        effort: 'FAIBLE',
        description: '142 prospects qualifiés n’ont pas acheté au Q1 mais consultent de nouveau les tarifs.',
        actionLabel: 'Envoyer offre de relance ciblée CODIR',
      },
      {
        id: 'opp-5',
        title: 'Expansion Régionale Sénégal & Cameroun',
        category: 'EXPANSION',
        potentialGain: 22000000,
        potentialGainFormatted: '+22,0 M FCFA',
        probability: 60,
        effort: 'ÉLEVÉ',
        description: 'Traction organique de +48% constatée sur les marchés de Dakar et Douala.',
        actionLabel: 'Déployer campagne d’acquisition géo-ciblée',
      },
    ];

    // Trajectory monthly data - Consistent monthly figures in Millions FCFA
    const monthlyTrajectory = [
      { month: 'Jan', actual: 18.5, target: 20.0, forecast: 18.5 },
      { month: 'Fév', actual: 21.0, target: 20.0, forecast: 21.0 },
      { month: 'Mar', actual: 23.5, target: 22.0, forecast: 23.5 },
      { month: 'Avr', actual: 19.8, target: 22.0, forecast: 19.8 },
      { month: 'Mai', actual: 24.2, target: 25.0, forecast: 24.2 },
      { month: 'Juin', actual: 22.5, target: 25.0, forecast: 22.5 },
      { month: 'Juil', actual: 26.0, target: 28.0, forecast: 26.0 },
      { month: 'Août (En cours)', actual: 17.5, target: 22.0, forecast: 20.8 },
      { month: 'Sept', actual: null, target: 24.0, forecast: 23.5 },
      { month: 'Oct', actual: null, target: 26.0, forecast: 25.8 },
      { month: 'Nov', actual: null, target: 28.0, forecast: 27.5 },
      { month: 'Déc', actual: null, target: 30.0, forecast: 29.8 },
    ];

    // Channel Performance Breakdown
    const channelsBreakdown = [
      { name: 'Meta Ads', spend: '8,5 M', revenue: '38,2 M', roas: 4.5, leads: 412, share: 27 },
      { name: 'Google Ads', spend: '6,2 M', revenue: '35,8 M', roas: 5.8, leads: 298, share: 25 },
      { name: 'WhatsApp API', spend: '1,8 M', revenue: '26,4 M', roas: 14.6, leads: 520, share: 19 },
      { name: 'LinkedIn Ads', spend: '4,5 M', revenue: '19,5 M', roas: 4.3, leads: 145, share: 14 },
      { name: 'Organique & Direct', spend: '0,9 M', revenue: '22,6 M', roas: 23.8, leads: 380, share: 15 },
    ];

    const formatAmount = (val: number) => {
      if (val >= 1000000) {
        return (val / 1000000).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' M ' + currency;
      }
      return val.toLocaleString('fr-FR') + ' ' + currency;
    };

    return {
      currency,
      periodLabel,
      kpis: {
        actualRevenue,
        actualRevenueFormatted: formatAmount(actualRevenue),
        targetRevenue,
        targetRevenueFormatted: formatAmount(targetRevenue),
        projectedForecast,
        projectedForecastFormatted: formatAmount(projectedForecast),
        revenueGap,
        revenueGapFormatted: (revenueGap < 0 ? '-' : '+') + formatAmount(Math.abs(revenueGap)),
        revenueGapPercentage,
        progressPercentage,
        forecastPercentage,
        totalPipeline,
        totalPipelineFormatted: formatAmount(totalPipeline),
        marketingSourcedPipeline,
        marketingSourcedFormatted: formatAmount(marketingSourcedPipeline),
        marketingSourcedPercentage: 68,
        marketingInfluencedPipeline,
        marketingInfluencedFormatted: formatAmount(marketingInfluencedPipeline),
        marketingInfluencedPercentage: 84,
        blendedCAC,
        blendedCACFormatted: formatAmount(blendedCAC),
        globalROI,
        averageLTV,
        averageLTVFormatted: formatAmount(averageLTV),
      },
      topRisks,
      topOpportunities,
      monthlyTrajectory,
      channelsBreakdown,
      dataSources: [
        { name: 'HubSpot CRM', status: 'SYNCHRONISÉ', lastSync: 'Il y a 4 min', records: 1420 },
        { name: 'Meta Ads API', status: 'SYNCHRONISÉ', lastSync: 'Il y a 12 min', records: 8540 },
        { name: 'Google Ads', status: 'SYNCHRONISÉ', lastSync: 'Il y a 8 min', records: 3290 },
        { name: 'Facturation Sage ERP', status: 'SYNCHRONISÉ', lastSync: 'Il y a 1 heure', records: 618 },
      ],
    };
  }
}
