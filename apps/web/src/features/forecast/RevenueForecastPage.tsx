import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Target,
  Sparkles,
  DollarSign,
  ArrowRight,
  Filter,
  RefreshCw,
  Sliders,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  BarChart3,
  Calendar,
  Layers,
  ChevronRight,
  Shield,
  Percent,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ReferenceLine,
} from 'recharts';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Badge } from '../../components/ui/Badge.js';
import { apiClient } from '../../lib/api-client.js';

export type ForecastHorizon = '30D' | '60D' | '90D' | 'EOY';
export type ForecastScenario = 'CONSERVATIVE' | 'REALISTIC' | 'AGGRESSIVE';

// Custom High-Contrast Tooltip Component
const CustomForecastTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0]?.payload;
  if (!data) return null;

  const isForecast = data.isForecast;
  const actual = data.actual;
  const target = data.target;
  const p50 = data.p50;
  const p10 = data.p10;
  const p90 = data.p90;

  const varianceVsTarget = isForecast
    ? Number((p50 - target).toFixed(1))
    : actual
    ? Number((actual - target).toFixed(1))
    : 0;

  return (
    <div className="bg-white/98 backdrop-blur-md p-4 rounded-[12px] border border-[#E8E8EC]/80 shadow-2xl space-y-2.5 min-w-[240px] text-[#0A0A0A] animate-in fade-in zoom-in-95 duration-150">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-surface-container-highest/80 pb-2">
        <span className="font-bold text-sm text-[#0A0A0A] font-mono">
          Mois de {data.month} 2026
        </span>
        <span
          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
            isForecast
              ? 'bg-[#20970B]/10 text-[#20970B] border border-secondary/30'
              : 'bg-primary/8 text-primary border border-primary/30'
          }`}
        >
          {isForecast ? '● Projection IA' : '✓ Réel Encaissé'}
        </span>
      </div>

      {/* Metric details */}
      <div className="space-y-1.5 text-xs font-mono">
        {!isForecast && actual !== null && (
          <div className="flex items-center justify-between bg-primary/8/30 p-2 rounded-[8px] border border-primary/20">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Réel Encaissé :
            </span>
            <span className="font-bold text-primary text-sm">
              {actual} M FCFA
            </span>
          </div>
        )}

        {isForecast && (
          <>
            <div className="flex items-center justify-between bg-[#20970B]/10/40 p-2 rounded-[8px] border border-secondary/30">
              <span className="font-bold text-secondary flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Médian (P50) :
              </span>
              <span className="font-bold text-secondary text-sm">
                {p50} M FCFA
              </span>
            </div>

            <div className="flex items-center justify-between text-[#6B6B6B] px-1 text-[11px]">
              <span>Fourchette (P10 - P90) :</span>
              <span className="font-bold text-[#0A0A0A]">
                {p10} M - {p90} M FCFA
              </span>
            </div>
          </>
        )}

        <div className="flex items-center justify-between text-[#6B6B6B] px-1 border-t border-surface-container-highest/60 pt-1.5 text-[11px]">
          <span>Objectif Budgétaire :</span>
          <span className="font-bold text-[#0A0A0A]">{target} M FCFA</span>
        </div>

        <div className="flex items-center justify-between px-1 text-[11px]">
          <span>Écart vs Objectif :</span>
          <span
            className={`font-bold ${
              varianceVsTarget >= 0 ? 'text-secondary font-bold' : 'text-semantic-error font-bold'
            }`}
          >
            {varianceVsTarget >= 0 ? `+${varianceVsTarget}` : varianceVsTarget} M FCFA
          </span>
        </div>
      </div>
    </div>
  );
};

export const RevenueForecastPage: React.FC = () => {
  const [horizon, setHorizon] = useState<ForecastHorizon>('90D');
  const [scenario, setScenario] = useState<ForecastScenario>('REALISTIC');
  const [summaryData, setSummaryData] = useState<any>(null);
  const [pipelineData, setPipelineData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Levers Simulation State
  const [leadMultiplier, setLeadMultiplier] = useState(1.0);
  const [conversionMultiplier, setConversionMultiplier] = useState(1.0);
  const [acvMultiplier, setAcvMultiplier] = useState(1.0);
  const [retentionMultiplier, setRetentionMultiplier] = useState(1.0);
  const [waterfallResult, setWaterfallResult] = useState<any>(null);

  const fetchForecastData = async () => {
    setIsLoading(true);
    try {
      const [summaryRes, pipelineRes] = await Promise.all([
        apiClient.get('/forecast/summary', { params: { horizon, scenario } }),
        apiClient.get('/forecast/pipeline-health'),
      ]);
      setSummaryData(summaryRes.data.data);
      setPipelineData(pipelineRes.data.data);
    } catch (err) {
      console.error('Erreur chargement forecast :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchForecastData();
  }, [horizon, scenario]);

  // Run Levers Simulation
  const handleSimulateLevers = async () => {
    try {
      const response = await apiClient.post('/forecast/simulate-levers', {
        leadVolumeMultiplier: leadMultiplier,
        conversionRateMultiplier: conversionMultiplier,
        acvMultiplier: acvMultiplier,
        retentionRateMultiplier: retentionMultiplier,
      });
      setWaterfallResult(response.data.data);
    } catch (err) {
      console.error('Erreur simulation leviers :', err);
    }
  };

  useEffect(() => {
    handleSimulateLevers();
  }, [leadMultiplier, conversionMultiplier, acvMultiplier, retentionMultiplier]);

  const kpis = summaryData?.kpis;
  const activeScenarioInfo = summaryData?.activeScenarioInfo;

  return (
    <div className="space-y-6 pb-20">
      {/* 1. Header & Scenario Control Bar */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-secondary-container/25 border border-[#E8E8EC] p-6 sm:p-8 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20970B]/10 text-[#20970B] text-xs font-bold uppercase tracking-wider mb-2 font-mono border border-secondary/30">
              <Sparkles className="w-3.5 h-3.5 text-secondary" />
              Moteur de Prévision Financière & Modélisation CODIR
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight">
              Revenue Forecast
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6B6B] mt-1 max-w-2xl font-medium">
              Projections probabilistes du chiffre d'affaires (Simulations Monte Carlo) et modélisation de scénarios stratégiques à 30, 60, 90 jours.
            </p>
          </div>

          {/* Horizon Selector */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] shadow-sm shrink-0">
            {[
              { id: '30D', label: '30 Jours' },
              { id: '60D', label: '60 Jours' },
              { id: '90D', label: '90 Jours' },
              { id: 'EOY', label: 'Fin d’Année' },
            ].map((h) => (
              <button
                key={h.id}
                onClick={() => setHorizon(h.id as ForecastHorizon)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold font-mono transition-all ${
                  horizon === h.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-white'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scenario Switcher (3 Scenarios) */}
        <div className="pt-3 border-t border-surface-container-highest/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase text-[#6B6B6B] flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-primary" />
              Scénario Stratégique Actif :
            </span>
            <span className="text-[11px] font-mono text-secondary font-bold">
              ● Intervalle de confiance Monte Carlo à 90%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                id: 'CONSERVATIVE',
                title: '🛡️ Conservateur (Base)',
                tag: 'P10 - Prudent',
                desc: 'Maintien des budgets, conversion prudente.',
              },
              {
                id: 'REALISTIC',
                title: '⚖️ Réaliste (Tendance)',
                tag: 'P50 - Recommandé',
                desc: 'Cadence nominale avec saisonnalité UEMOA.',
              },
              {
                id: 'AGGRESSIVE',
                title: '🚀 Agressif (Expansion)',
                tag: 'P90 - Expansion',
                desc: 'Accélération budgétaire sur canaux à fort ROAS.',
              },
            ].map((s) => (
              <div
                key={s.id}
                onClick={() => setScenario(s.id as ForecastScenario)}
                className={`p-3.5 rounded-[12px] border transition-all cursor-pointer space-y-1 shadow-sm ${
                  scenario === s.id
                    ? 'bg-surface-lowest border-primary shadow-btn-glow ring-1 ring-primary'
                    : 'bg-surface-lowest/70 border-[#E8E8EC] hover:border-primary/40 hover:bg-surface-lowest'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#0A0A0A]">{s.title}</span>
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full ${
                      scenario === s.id ? 'bg-primary text-white font-bold' : 'bg-white text-[#6B6B6B]'
                    }`}
                  >
                    {s.tag}
                  </span>
                </div>
                <p className="text-[11px] text-[#6B6B6B]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Hero KPI Banner Prédictif */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2 border-primary/20">
          <div className="text-xs font-bold font-mono uppercase text-[#6B6B6B]">
            CA Projeté Fin de Période
          </div>
          <div className="text-2xl font-black text-[#0A0A0A] font-mono">
            {kpis?.projectedRevenueFormatted || '185,0 M XOF'}
          </div>
          <div className="text-[11px] font-mono text-secondary font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            Écart vs Objectif : {kpis?.targetVarianceFormatted || '+15,0 M XOF'}
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-[#6B6B6B]">
            Probabilité d'Atteinte Objectif
          </div>
          <div className="text-2xl font-black text-secondary font-mono">
            {kpis?.targetProbability || 87.4}%
          </div>
          <div className="text-[11px] text-[#6B6B6B] font-mono">
            Objectif CODIR : <strong className="text-[#0A0A0A]">{kpis?.targetRevenueFormatted || '170,0 M XOF'}</strong>
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-[#6B6B6B]">
            Pipeline Commercial Pondéré
          </div>
          <div className="text-2xl font-black text-[#0A0A0A] font-mono">
            {kpis?.weightedPipelineFormatted || '64,5 M XOF'}
          </div>
          <div className="text-[11px] text-[#6B6B6B] font-mono">
            Pipeline brut : <strong className="text-[#0A0A0A]">{kpis?.totalPipelineFormatted || '118,0 M XOF'}</strong>
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-[#6B6B6B]">
            Indice de Fiabilité Statistique
          </div>
          <div className="text-sm font-bold text-[#0A0A0A] mt-1">
            Niveau Élevé (R² = 0.94)
          </div>
          <div className="text-[11px] font-mono text-secondary font-bold">
            10 000 itérations Monte Carlo
          </div>
        </Card>
      </div>

      {/* 3. Recharts Trajectory & Forecast Horizon Chart with High Contrast */}
      <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-container-highest pb-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-base text-[#0A0A0A]">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span>Trajectoire Financière & Faisceau Prédictif Multi-Scénarios</span>
            </div>
            <p className="text-xs text-[#6B6B6B] mt-0.5">
              Historique réel encaissé (Jan-Juin) et faisceau prédictif P10 / P50 / P90 (Juil-Déc) en Millions FCFA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-primary rounded-full" />
              <strong className="text-primary font-bold">Réel Encaissé</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-secondary rounded-full" />
              <strong className="text-secondary font-bold">Projection P50</strong>
            </span>
            <span className="flex items-center gap-1.5 text-[#6B6B6B]">
              <span className="w-3 h-0.5 bg-outline-variant border border-dashed" />
              Objectif CODIR
            </span>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={summaryData?.trajectoryData || []}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                {/* Gradient for Actuals */}
                <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9F4122" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#9F4122" stopOpacity={0.0} />
                </linearGradient>
                {/* Gradient for Forecast P90-P10 Fan */}
                <linearGradient id="forecastFanGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#556500" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#556500" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e0e2d5" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#575850"
                fontSize={11}
                fontWeight={600}
                tickLine={false}
              />
              <YAxis
                stroke="#575850"
                fontSize={11}
                fontWeight={600}
                tickLine={false}
                tickFormatter={(v) => `${v}M`}
                domain={[10, 60]}
              />

              {/* High Contrast Custom Tooltip */}
              <Tooltip content={<CustomForecastTooltip />} />

              {/* Vertical Reference Line to mark transition */}
              <ReferenceLine
                x="Juin"
                stroke="#9F4122"
                strokeDasharray="3 3"
                label={{
                  value: 'Aujourd’hui',
                  position: 'insideTopRight',
                  fill: '#9F4122',
                  fontSize: 10,
                  fontWeight: 700,
                }}
              />

              {/* Confidence Fan Area (P90) */}
              <Area
                type="monotone"
                dataKey="p90"
                stroke="#556500"
                strokeWidth={1}
                strokeDasharray="2 2"
                fill="url(#forecastFanGradient)"
                name="p90"
              />

              {/* Masking Area below P10 */}
              <Area
                type="monotone"
                dataKey="p10"
                stroke="#77786F"
                strokeWidth={1}
                strokeDasharray="2 2"
                fill="#ffffff"
                fillOpacity={0.9}
                name="p10"
              />

              {/* Target Line */}
              <Line
                type="monotone"
                dataKey="target"
                stroke="#77786F"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                dot={false}
                name="target"
              />

              {/* Actual Historical Area & Line */}
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#9F4122"
                strokeWidth={3}
                fill="url(#actualGradient)"
                name="actual"
              />

              {/* Median Projection Line (P50) */}
              <Line
                type="monotone"
                dataKey="p50"
                stroke="#556500"
                strokeWidth={3}
                dot={{ r: 4, fill: '#556500', stroke: '#ffffff', strokeWidth: 2 }}
                name="p50"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* 4. Interactive Growth Levers Simulator & Waterfall Breakdown */}
      <div className="p-6 rounded-3xl bg-white border border-[#E8E8EC] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-container-highest pb-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-[#0A0A0A]">
              <Sliders className="w-5 h-5 text-primary" />
              <span>Simulateur de Sensibilité & Leviers de Croissance (Waterfall)</span>
            </div>
            <p className="text-xs text-[#6B6B6B] mt-0.5">
              Modifiez les curseurs des 4 leviers stratégiques pour calculer instantanément l'impact incrémental sur le chiffre d'affaires.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-surface-lowest px-4 py-2 rounded-[12px] border border-[#E8E8EC] shadow-sm">
            <div className="text-right">
              <div className="text-[10px] font-mono text-[#6B6B6B] uppercase">Gain Net Projeté</div>
              <div className="text-lg font-black text-secondary font-mono">
                {waterfallResult?.netRevenueDeltaFormatted || '+0.0 M XOF'} ({waterfallResult?.percentageGain > 0 ? '+' : ''}{waterfallResult?.percentageGain || 0}%)
              </div>
            </div>
          </div>
        </div>

        {/* 4 Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Levier 1: Leads */}
          <div className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0A0A0A]">1. Volume de Leads</span>
              <span className="font-mono font-bold text-primary">
                {leadMultiplier > 1 ? `+${Math.round((leadMultiplier - 1) * 100)}%` : leadMultiplier < 1 ? `-${Math.round((1 - leadMultiplier) * 100)}%` : '0% (Base)'}
              </span>
            </div>
            <input
              type="range"
              min={0.7}
              max={1.5}
              step={0.05}
              value={leadMultiplier}
              onChange={(e) => setLeadMultiplier(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 border border-slate-300 rounded-full cursor-pointer accent-primary transition-all hover:bg-slate-300 focus:outline-none"
            />
            <div className="text-[10px] font-mono text-[#6B6B6B] flex justify-between">
              <span>-30%</span>
              <span>2 450 leads/m</span>
              <span>+50%</span>
            </div>
          </div>

          {/* Levier 2: Conversion Sales */}
          <div className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0A0A0A]">2. Taux de Conversion</span>
              <span className="font-mono font-bold text-secondary">
                {conversionMultiplier > 1 ? `+${Math.round((conversionMultiplier - 1) * 100)}%` : conversionMultiplier < 1 ? `-${Math.round((1 - conversionMultiplier) * 100)}%` : '0% (Base)'}
              </span>
            </div>
            <input
              type="range"
              min={0.7}
              max={1.5}
              step={0.05}
              value={conversionMultiplier}
              onChange={(e) => setConversionMultiplier(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 border border-slate-300 rounded-full cursor-pointer accent-emerald-600 transition-all hover:bg-slate-300 focus:outline-none"
            />
            <div className="text-[10px] font-mono text-[#6B6B6B] flex justify-between">
              <span>-30%</span>
              <span>14.2% actuel</span>
              <span>+50%</span>
            </div>
          </div>

          {/* Levier 3: Panier Moyen ACV */}
          <div className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0A0A0A]">3. Panier Moyen (ACV)</span>
              <span className="font-mono font-bold text-primary">
                {acvMultiplier > 1 ? `+${Math.round((acvMultiplier - 1) * 100)}%` : acvMultiplier < 1 ? `-${Math.round((1 - acvMultiplier) * 100)}%` : '0% (Base)'}
              </span>
            </div>
            <input
              type="range"
              min={0.8}
              max={1.4}
              step={0.05}
              value={acvMultiplier}
              onChange={(e) => setAcvMultiplier(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 border border-slate-300 rounded-full cursor-pointer accent-primary transition-all hover:bg-slate-300 focus:outline-none"
            />
            <div className="text-[10px] font-mono text-[#6B6B6B] flex justify-between">
              <span>-20%</span>
              <span>12.5M FCFA/contrat</span>
              <span>+40%</span>
            </div>
          </div>

          {/* Levier 4: Rétention & Upsell */}
          <div className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0A0A0A]">4. Rétention & Upsell</span>
              <span className="font-mono font-bold text-secondary">
                {retentionMultiplier > 1 ? `+${Math.round((retentionMultiplier - 1) * 100)}%` : retentionMultiplier < 1 ? `-${Math.round((1 - retentionMultiplier) * 100)}%` : '0% (Base)'}
              </span>
            </div>
            <input
              type="range"
              min={0.9}
              max={1.2}
              step={0.02}
              value={retentionMultiplier}
              onChange={(e) => setRetentionMultiplier(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 border border-slate-300 rounded-full cursor-pointer accent-emerald-600 transition-all hover:bg-slate-300 focus:outline-none"
            />
            <div className="text-[10px] font-mono text-[#6B6B6B] flex justify-between">
              <span>-10%</span>
              <span>92.5% rétention</span>
              <span>+20%</span>
            </div>
          </div>
        </div>

        {/* Waterfall Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {waterfallResult?.waterfallSteps?.map((step: any, i: number) => (
            <div
              key={i}
              className={`p-3.5 rounded-[12px] border text-xs space-y-1 shadow-sm ${
                step.type === 'TOTAL'
                  ? 'bg-[#20970B]/10 text-[#20970B] border-secondary/40 font-bold'
                  : step.type === 'BASE'
                  ? 'bg-surface-lowest border-[#E8E8EC] text-[#0A0A0A]'
                  : 'bg-surface-lowest border-[#E8E8EC] text-[#0A0A0A]'
              }`}
            >
              <div className="text-[10px] font-mono text-[#6B6B6B] truncate">
                {step.name}
              </div>
              <div
                className={`text-sm font-black font-mono ${
                  step.type === 'TOTAL'
                    ? 'text-[#20970B] text-base'
                    : step.amount > 0 && step.type === 'INCREMENT'
                    ? 'text-secondary'
                    : step.amount < 0
                    ? 'text-semantic-error'
                    : 'text-[#0A0A0A]'
                }`}
              >
                {step.amountFormatted}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Stage-Weighted Pipeline Health Breakdown */}
      <Card variant="glass" padding="none" className="bg-white/95 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-surface-container-highest flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-[#0A0A0A]">
              Santé du Pipeline Commercial & Pondération par Étape
            </h3>
            <p className="text-xs text-[#6B6B6B]">
              Revue des opportunités CRM pondérées selon les probabilités historiques de closing.
            </p>
          </div>
          <div className="text-xs font-mono text-[#6B6B6B]">
            Total Brut : <strong>{pipelineData?.totalRawFormatted || '118,0 M XOF'}</strong> ➔ Pondéré : <strong className="text-primary">{pipelineData?.totalWeightedFormatted || '64,5 M XOF'}</strong>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-container-highest bg-white text-[11px] font-mono font-bold uppercase tracking-wider text-[#6B6B6B]">
                <th className="py-3.5 px-4">Étape du Pipeline</th>
                <th className="py-3.5 px-4">Deals Actifs</th>
                <th className="py-3.5 px-4">Montant Brut</th>
                <th className="py-3.5 px-4">Probabilité</th>
                <th className="py-3.5 px-4">Montant Pondéré</th>
                <th className="py-3.5 px-4">Cycle Moyen</th>
                <th className="py-3.5 px-4 text-right">Statut Santé</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-highest/60 text-xs">
              {pipelineData?.pipelineStages?.map((stage: any) => (
                <tr key={stage.stage} className="hover:bg-white/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#0A0A0A]">
                    {stage.label}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-[#6B6B6B]">
                    {stage.dealsCount} deals
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#6B6B6B]">
                    {stage.rawAmountFormatted}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-xs bg-white px-2 py-0.5 rounded">
                      {stage.winProbability}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-primary">
                    {stage.weightedAmountFormatted}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#6B6B6B]">
                    {stage.averageCycleDays} jours
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {stage.healthStatus === 'HEALTHY' ? (
                      <Badge variant="success" size="sm">
                        Fluide
                      </Badge>
                    ) : (
                      <Badge variant="warning" size="sm">
                        Ralentissement
                      </Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
