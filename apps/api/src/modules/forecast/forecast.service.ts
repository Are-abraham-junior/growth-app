import { prisma } from '../../config/database.js';

export type ForecastHorizon = '30D' | '60D' | '90D' | 'EOY';
export type ForecastScenario = 'CONSERVATIVE' | 'REALISTIC' | 'AGGRESSIVE';

export interface LeversSimulationInput {
  leadVolumeMultiplier: number; // e.g. 1.0 = baseline, 1.2 = +20%
  conversionRateMultiplier: number; // e.g. 1.15 = +15%
  acvMultiplier: number; // e.g. 1.1 = +10% Average Contract Value
  retentionRateMultiplier: number; // e.g. 1.05 = +5% retention
}

export class ForecastService {
  /**
   * Get Forecast Summary and Projection Trajectories
   */
  async getForecastSummary(
    tenantId: string,
    horizon: ForecastHorizon = '90D',
    scenario: ForecastScenario = 'REALISTIC'
  ) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });

    const currency = tenant?.currency || 'XOF';

    // Scenario parameters
    const scenarioConfigs = {
      CONSERVATIVE: {
        name: 'Conservateur (Prudent / Base)',
        tag: 'P10 - Pessimiste',
        description: 'Maintien des budgets actuels, prise en compte des ralentissements saisonniers et conversion prudente.',
        projectedRevenue: 158000000,
        targetProbability: 96.5,
        targetVariance: -12000000,
        color: '#9F4122',
      },
      REALISTIC: {
        name: 'Réaliste (Tendance Actuelle)',
        tag: 'P50 - Médian (Recommandé)',
        description: 'Poursuite de la cadence de croissance actuelle avec efficacité constante des campagnes WhatsApp et Search.',
        projectedRevenue: 185000000,
        targetProbability: 87.4,
        targetVariance: 15000000,
        color: '#556500',
      },
      AGGRESSIVE: {
        name: 'Agressif (Expansion Stratégique)',
        tag: 'P90 - Optimiste',
        description: 'Accélération budgétaire sur les canaux à fort ROAS (+35%), optimisation du closing sales et expansion grands comptes.',
        projectedRevenue: 218000000,
        targetProbability: 64.2,
        targetVariance: 48000000,
        color: '#34A853',
      },
    };

    const activeConfig = scenarioConfigs[scenario];

    // Monthly historical (Months 1-6) + Projections (Months 7-12)
    // Scale in Millions FCFA (consistent scale)
    const trajectoryData = [
      { month: 'Jan', actual: 18.2, target: 17.0, p10: 18.2, p50: 18.2, p90: 18.2, isForecast: false },
      { month: 'Fév', actual: 21.5, target: 19.0, p10: 21.5, p50: 21.5, p90: 21.5, isForecast: false },
      { month: 'Mar', actual: 23.8, target: 22.0, p10: 23.8, p50: 23.8, p90: 23.8, isForecast: false },
      { month: 'Avr', actual: 25.1, target: 24.0, p10: 25.1, p50: 25.1, p90: 25.1, isForecast: false },
      { month: 'Mai', actual: 26.4, target: 25.0, p10: 26.4, p50: 26.4, p90: 26.4, isForecast: false },
      { month: 'Juin', actual: 27.5, target: 26.0, p10: 27.5, p50: 27.5, p90: 27.5, isForecast: false },
      // Projected months
      { month: 'Juil', actual: null, target: 27.0, p10: 25.5, p50: 28.5, p90: 32.0, isForecast: true },
      { month: 'Août', actual: null, target: 28.0, p10: 26.0, p50: 30.2, p90: 35.5, isForecast: true },
      { month: 'Sep', actual: null, target: 29.0, p10: 27.2, p50: 32.8, p90: 39.0, isForecast: true },
      { month: 'Oct', actual: null, target: 30.0, p10: 28.0, p50: 35.0, p90: 43.5, isForecast: true },
      { month: 'Nov', actual: null, target: 31.0, p10: 29.5, p50: 37.5, p90: 47.0, isForecast: true },
      { month: 'Déc', actual: null, target: 32.0, p10: 31.0, p50: 41.0, p90: 52.0, isForecast: true },
    ];

    // Key Horizon targets
    const targetRevenue = 170000000; // 170M Target
    const weightedPipeline = 64500000; // 64.5M Weighted Pipeline
    const totalPipeline = 118000000; // 118M Unweighted Pipeline

    // Growth Levers Breakdown
    const baselineLevers = {
      monthlyLeads: 2450,
      salesConversionRate: 14.2, // in %
      averageContractValue: 12500000, // 12.5M FCFA
      retentionRate: 92.5, // in %
    };

    return {
      currency,
      horizon,
      scenario,
      activeScenarioInfo: activeConfig,
      kpis: {
        projectedRevenue: activeConfig.projectedRevenue,
        projectedRevenueFormatted: (activeConfig.projectedRevenue / 1000000).toFixed(1) + ' M ' + currency,
        targetRevenue,
        targetRevenueFormatted: (targetRevenue / 1000000).toFixed(1) + ' M ' + currency,
        targetProbability: activeConfig.targetProbability,
        targetVariance: activeConfig.targetVariance,
        targetVarianceFormatted:
          (activeConfig.targetVariance >= 0 ? '+' : '') +
          (activeConfig.targetVariance / 1000000).toFixed(1) +
          ' M ' +
          currency,
        weightedPipeline,
        weightedPipelineFormatted: (weightedPipeline / 1000000).toFixed(1) + ' M ' + currency,
        totalPipeline,
        totalPipelineFormatted: (totalPipeline / 1000000).toFixed(1) + ' M ' + currency,
      },
      trajectoryData,
      baselineLevers,
    };
  }

  /**
   * Simulate Growth Levers (Sensitivity & Waterfall analysis)
   */
  async simulateLevers(tenantId: string, input: LeversSimulationInput) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    const baseRevenue = 185000000; // Baseline 185M FCFA

    // Calculate incremental impacts per lever (Waterfall calculation)
    const leadImpact = Math.round(baseRevenue * (input.leadVolumeMultiplier - 1) * 0.35);
    const convImpact = Math.round(baseRevenue * (input.conversionRateMultiplier - 1) * 0.45);
    const acvImpact = Math.round(baseRevenue * (input.acvMultiplier - 1) * 0.4);
    const retentionImpact = Math.round(baseRevenue * (input.retentionRateMultiplier - 1) * 0.3);

    const totalSimulatedRevenue = baseRevenue + leadImpact + convImpact + acvImpact + retentionImpact;
    const netRevenueDelta = totalSimulatedRevenue - baseRevenue;
    const percentageGain = Number(((netRevenueDelta / baseRevenue) * 100).toFixed(1));

    const waterfallSteps = [
      {
        name: 'CA Prévisionnel de Base',
        amount: baseRevenue,
        amountFormatted: (baseRevenue / 1000000).toFixed(1) + ' M ' + currency,
        type: 'BASE',
      },
      {
        name: 'Levier 1 : Volume de Leads',
        multiplier: input.leadVolumeMultiplier,
        amount: leadImpact,
        amountFormatted: (leadImpact >= 0 ? '+' : '') + (leadImpact / 1000000).toFixed(1) + ' M',
        type: 'INCREMENT',
      },
      {
        name: 'Levier 2 : Taux de Conversion Sales',
        multiplier: input.conversionRateMultiplier,
        amount: convImpact,
        amountFormatted: (convImpact >= 0 ? '+' : '') + (convImpact / 1000000).toFixed(1) + ' M',
        type: 'INCREMENT',
      },
      {
        name: 'Levier 3 : Panier Moyen (ACV)',
        multiplier: input.acvMultiplier,
        amount: acvImpact,
        amountFormatted: (acvImpact >= 0 ? '+' : '') + (acvImpact / 1000000).toFixed(1) + ' M',
        type: 'INCREMENT',
      },
      {
        name: 'Levier 4 : Rétention & Expansion',
        multiplier: input.retentionRateMultiplier,
        amount: retentionImpact,
        amountFormatted: (retentionImpact >= 0 ? '+' : '') + (retentionImpact / 1000000).toFixed(1) + ' M',
        type: 'INCREMENT',
      },
      {
        name: 'CA Projeté Optimisé',
        amount: totalSimulatedRevenue,
        amountFormatted: (totalSimulatedRevenue / 1000000).toFixed(1) + ' M ' + currency,
        type: 'TOTAL',
      },
    ];

    return {
      currency,
      baseRevenue,
      totalSimulatedRevenue,
      totalSimulatedRevenueFormatted: (totalSimulatedRevenue / 1000000).toFixed(1) + ' M ' + currency,
      netRevenueDelta,
      netRevenueDeltaFormatted: (netRevenueDelta >= 0 ? '+' : '') + (netRevenueDelta / 1000000).toFixed(1) + ' M ' + currency,
      percentageGain,
      waterfallSteps,
    };
  }

  /**
   * Get Stage-Weighted Pipeline Health Breakdown
   */
  async getPipelineHealth(tenantId: string) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    const pipelineStages = [
      {
        stage: 'QUALIFICATION',
        label: '1. Qualification & Cadrage Initial',
        dealsCount: 24,
        rawAmount: 36000000,
        winProbability: 15,
        weightedAmount: 5400000,
        averageCycleDays: 14,
        healthStatus: 'HEALTHY',
      },
      {
        stage: 'DEMO_MEETING',
        label: '2. Démonstration & Diagnostic Copilot',
        dealsCount: 16,
        rawAmount: 32000000,
        winProbability: 35,
        weightedAmount: 11200000,
        averageCycleDays: 22,
        healthStatus: 'HEALTHY',
      },
      {
        stage: 'PROPOSAL',
        label: '3. Proposition Financière & Attribution',
        dealsCount: 10,
        rawAmount: 28000000,
        winProbability: 60,
        weightedAmount: 16800000,
        averageCycleDays: 35,
        healthStatus: 'WARNING', // Slight delay on proposals
      },
      {
        stage: 'NEGOTIATION',
        label: '4. Négociation & Validation Juridique',
        dealsCount: 6,
        rawAmount: 18000000,
        winProbability: 80,
        weightedAmount: 14400000,
        averageCycleDays: 48,
        healthStatus: 'HEALTHY',
      },
      {
        stage: 'CLOSING',
        label: '5. Signature & Facturation Sage ERP',
        dealsCount: 4,
        rawAmount: 17500000,
        winProbability: 95,
        weightedAmount: 16625000,
        averageCycleDays: 12,
        healthStatus: 'HEALTHY',
      },
    ];

    const totalRaw = pipelineStages.reduce((sum, s) => sum + s.rawAmount, 0);
    const totalWeighted = pipelineStages.reduce((sum, s) => sum + s.weightedAmount, 0);

    return {
      currency,
      totalRaw,
      totalRawFormatted: (totalRaw / 1000000).toFixed(1) + ' M ' + currency,
      totalWeighted,
      totalWeightedFormatted: (totalWeighted / 1000000).toFixed(1) + ' M ' + currency,
      pipelineStages: pipelineStages.map((s) => ({
        ...s,
        rawAmountFormatted: (s.rawAmount / 1000000).toFixed(1) + ' M ' + currency,
        weightedAmountFormatted: (s.weightedAmount / 1000000).toFixed(1) + ' M ' + currency,
      })),
    };
  }
}
