import React, { useState, useEffect, useRef } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Target,
  DollarSign,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Filter,
  Download,
  Building,
  Layers,
  ChevronRight,
  X,
  Database,
  BarChart3,
  CheckCircle,
  HelpCircle,
  Clock,
  Printer,
  Shield,
  Zap,
} from 'lucide-react';
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import gsap from 'gsap';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Badge } from '../../components/ui/Badge.js';
import { Modal } from '../../components/ui/Modal.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';

export const GrowthCommandCenterPage: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const containerRef = useRef<HTMLDivElement>(null);

  // States
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [period, setPeriod] = useState<'month' | 'quarter' | 'ytd'>('month');
  const [selectedChannel, setSelectedChannel] = useState('ALL');
  const [selectedRegion, setSelectedRegion] = useState('ALL');
  const [drillDownMetric, setDrillDownMetric] = useState<string | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Fetch Command Center data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get('/command-center', {
        params: { period, channel: selectedChannel, region: selectedRegion },
      });
      setData(response.data.data);
    } catch (err) {
      console.error('Erreur chargement cockpit :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [period, selectedChannel, selectedRegion]);

  // Safe GSAP animation with clearProps
  useEffect(() => {
    if (!isLoading && data && containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.animate-hero',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'all' }
        );
      }, containerRef);

      return () => ctx.revert();
    }
  }, [isLoading, data]);

  const kpis = data?.kpis;

  return (
    <div ref={containerRef} className="space-y-6 pb-16">
      {/* 1. Header Banner */}
      <div className="animate-hero flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-gradient-to-r from-surface-container via-surface-container-low to-primary-fixed/30 border border-outline-variant p-6 sm:p-8 rounded-3xl shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider mb-2 font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            Cockpit Stratégique Direction Marketing & Générale
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Growth Command Center
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl font-medium">
            Pilotage unifié du chiffre d'affaires, mesure d'écart à l'objectif et arbitrage des leviers de croissance en temps réel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Period Filter Buttons */}
          <div className="bg-surface-lowest border border-outline-variant/60 p-1 rounded-full flex items-center shadow-sm">
            <button
              onClick={() => setPeriod('month')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                period === 'month'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Ce Mois
            </button>
            <button
              onClick={() => setPeriod('quarter')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                period === 'quarter'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              T3 2026
            </button>
            <button
              onClick={() => setPeriod('ytd')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                period === 'ytd'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Année YTD
            </button>
          </div>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() => setIsExportModalOpen(true)}
          >
            Export CODIR
          </Button>
        </div>
      </div>

      {/* 2. Dimensional Filter Bar */}
      <div className="animate-hero flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/50 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold font-mono uppercase text-on-surface-variant">
            <Filter className="w-3.5 h-3.5 text-primary" />
            Filtres Dimensionnels :
          </div>

          <select
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-1.5 font-medium focus:outline-none focus:border-primary"
          >
            <option value="ALL">Tous les canaux marketing</option>
            <option value="META">Meta Ads (Facebook / Insta)</option>
            <option value="GOOGLE">Google Ads (Search / Display)</option>
            <option value="WHATSAPP">WhatsApp Business API</option>
            <option value="LINKEDIN">LinkedIn B2B</option>
            <option value="ORGANIC">Organique & Réseau</option>
          </select>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-1.5 font-medium focus:outline-none focus:border-primary"
          >
            <option value="ALL">Toutes les régions (UEMOA / CEMAC / Global)</option>
            <option value="CI">Côte d'Ivoire (Abidjan)</option>
            <option value="SN">Sénégal (Dakar)</option>
            <option value="CM">Cameroun (Douala)</option>
            <option value="FR">France / Europe</option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-on-surface-variant font-mono text-[11px]">
          <span className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
          <span>4 sources de données connectées ({data?.periodLabel || 'Août 2026'})</span>
        </div>
      </div>

      {/* 3. Hero KPI Banner (4 distinct high-contrast cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: CA Réel vs Objectif */}
        <Card
          variant="glass"
          padding="lg"
          className="animate-hero cursor-pointer hover:border-primary/50 transition-all hover:shadow-glow-terracotta relative overflow-hidden group bg-white/95"
          onClick={() => setDrillDownMetric('REVENUE')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              CA Réel vs Objectif
            </span>
            <span className="text-[10px] text-primary bg-primary-fixed px-2 py-0.5 rounded-full font-mono font-bold flex items-center gap-1">
              Détail <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-black text-on-surface font-mono tracking-tight">
              {kpis?.actualRevenueFormatted || '17,5 M XOF'}
            </div>
            <div className="text-xs text-on-surface-variant mt-1 flex items-center justify-between">
              <span>Cible : <strong className="text-on-surface">{kpis?.targetRevenueFormatted || '22,0 M XOF'}</strong></span>
              <span className="font-bold text-primary font-mono">{kpis?.progressPercentage || 80}%</span>
            </div>
          </div>

          {/* Dual-Color Progress Bar */}
          <div className="mt-4 w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden flex relative">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full relative z-10"
              style={{ width: `${kpis?.progressPercentage || 80}%` }}
            />
            <div
              className="h-full bg-secondary-container absolute top-0 left-0"
              style={{ width: `${kpis?.forecastPercentage || 94}%` }}
            />
          </div>
          <div className="mt-2 text-[10px] text-on-surface-variant flex justify-between font-mono">
            <span className="text-primary font-bold">● Réalisé ({kpis?.progressPercentage || 80}%)</span>
            <span className="text-secondary font-bold">● Forecast ({kpis?.forecastPercentage || 94}%)</span>
          </div>
        </Card>

        {/* Card 2: Gap de Revenu Net */}
        <Card
          variant="glass"
          padding="lg"
          className="animate-hero cursor-pointer hover:border-semantic-error/40 transition-all relative overflow-hidden group bg-white/95"
          onClick={() => setDrillDownMetric('GAP')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Écart / Gap de Revenu
            </span>
            <div className="w-8 h-8 rounded-xl bg-semantic-error-container text-semantic-error flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-black text-semantic-error font-mono tracking-tight">
              {kpis?.revenueGapFormatted || '-4,5 M XOF'}
            </div>
            <div className="text-xs text-semantic-on-error-container font-semibold mt-1">
              <span>{kpis?.revenueGapPercentage || -20.5}% par rapport à la cible</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
            <span className="text-on-surface-variant">Opportunités :</span>
            <span className="font-bold text-secondary font-mono">+95,9 M XOF identifiés</span>
          </div>
        </Card>

        {/* Card 3: Pipeline Total & Poids Marketing */}
        <Card
          variant="glass"
          padding="lg"
          className="animate-hero cursor-pointer hover:border-secondary/40 transition-all hover:shadow-glow-olive relative overflow-hidden group bg-white/95"
          onClick={() => setDrillDownMetric('PIPELINE')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Pipeline Total & Marketing
            </span>
            <div className="w-8 h-8 rounded-xl bg-secondary-container text-secondary flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-black text-on-surface font-mono tracking-tight">
              {kpis?.totalPipelineFormatted || '68,0 M XOF'}
            </div>
            <div className="text-xs text-secondary font-bold mt-1">
              {kpis?.marketingSourcedPercentage || 68}% sourcé par le Marketing
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
            <span className="text-on-surface-variant">Influence globale :</span>
            <span className="font-mono font-bold text-on-surface">
              {kpis?.marketingInfluencedPercentage || 84}% du CA
            </span>
          </div>
        </Card>

        {/* Card 4: CAC Réel & ROI Global */}
        <Card
          variant="glass"
          padding="lg"
          className="animate-hero cursor-pointer hover:border-tertiary/40 transition-all hover:shadow-glow-teal relative overflow-hidden group bg-white/95"
          onClick={() => setDrillDownMetric('EFFICIENCY')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Efficacité & ROI Global
            </span>
            <div className="w-8 h-8 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-3">
            <div className="text-2xl font-black text-secondary font-mono tracking-tight">
              {kpis?.globalROI || 4.8}x ROAS
            </div>
            <div className="text-xs text-on-surface-variant mt-1">
              CAC Blended : <span className="font-bold text-on-surface font-mono">{kpis?.blendedCACFormatted || '185 000 XOF'}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
            <span className="text-on-surface-variant">LTV Client moyen :</span>
            <span className="font-mono font-bold text-on-surface">
              {kpis?.averageLTVFormatted || '1,45 M XOF'}
            </span>
          </div>
        </Card>
      </div>

      {/* 4. Main Section: Trajectory Chart & Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trajectory Multi-Scénarios (Recharts with Smooth Bézier & High Contrast Tooltip) */}
        <Card variant="glass" padding="lg" className="animate-hero lg:col-span-2 space-y-5 bg-white/95 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-container-highest pb-4">
            <div>
              <div className="flex items-center gap-2 font-bold text-lg text-on-surface">
                <BarChart3 className="w-5 h-5 text-primary" />
                <span>Trajectoire Mensuelle de CA & Prévision IA (M FCFA)</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Comparaison : Réalisé vs Objectif budgétaire vs Scénario prédictif
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono font-bold">
              <div className="flex items-center gap-1.5 text-primary">
                <span className="w-3 h-1 bg-primary rounded-full" />
                <span>Réel Encaissé</span>
              </div>
              <div className="flex items-center gap-1.5 text-secondary">
                <span className="w-3 h-1 bg-secondary rounded-full" />
                <span>Forecast IA</span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-outline-variant" />
                <span>Objectif</span>
              </div>
            </div>
          </div>

          {/* Area / Composed Chart Container */}
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={data?.monthlyTrajectory || []}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="actualCcGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9F4122" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#9F4122" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="forecastCcGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#556500" stopOpacity={0.20} />
                    <stop offset="95%" stopColor="#556500" stopOpacity={0.0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e0e2d5" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={{ stroke: '#DDC0B8' }}
                  tick={{ fill: '#575850', fontSize: 11, fontWeight: 600 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={{ stroke: '#DDC0B8' }}
                  tick={{ fill: '#575850', fontSize: 11, fontWeight: 600, fontFamily: 'JetBrains Mono' }}
                  tickFormatter={(val) => `${val}M`}
                />

                {/* High Contrast Pure White Tooltip */}
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0]?.payload;
                      const actual = item?.actual;
                      const forecast = item?.forecast;
                      const target = item?.target;
                      const isCurrent = String(label).includes('En cours');
                      const isForecastOnly = actual === null || actual === undefined;

                      const variance = isForecastOnly
                        ? Number((forecast - target).toFixed(1))
                        : Number((actual - target).toFixed(1));

                      return (
                        <div className="bg-white/98 backdrop-blur-md p-4 rounded-2xl border border-outline-variant/80 shadow-2xl space-y-2.5 min-w-[240px] text-on-surface animate-in fade-in zoom-in-95 duration-150">
                          <div className="flex items-center justify-between border-b border-surface-container-highest/80 pb-2">
                            <span className="font-extrabold text-sm text-on-surface font-mono">
                              {label} 2026
                            </span>
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                                isForecastOnly
                                  ? 'bg-secondary-container text-secondary-on-container border border-secondary/30'
                                  : isCurrent
                                  ? 'bg-primary-fixed text-primary border border-primary/30'
                                  : 'bg-primary-fixed text-primary-on-container border border-primary/20'
                              }`}
                            >
                              {isForecastOnly ? '● Forecast IA' : isCurrent ? '⏳ En Cours' : '✓ Encaissé'}
                            </span>
                          </div>

                          <div className="space-y-1.5 text-xs font-mono">
                            {actual !== null && actual !== undefined && (
                              <div className="flex items-center justify-between bg-primary-fixed/30 p-2 rounded-xl border border-primary/20">
                                <span className="font-bold text-primary flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-primary" />
                                  CA Réel Encaissé :
                                </span>
                                <span className="font-extrabold text-primary text-sm">
                                  {actual} M FCFA
                                </span>
                              </div>
                            )}

                            {forecast !== null && forecast !== undefined && (
                              <div className="flex items-center justify-between bg-secondary-container/40 p-2 rounded-xl border border-secondary/30">
                                <span className="font-bold text-secondary flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-secondary" />
                                  Prévision IA :
                                </span>
                                <span className="font-extrabold text-secondary text-sm">
                                  {forecast} M FCFA
                                </span>
                              </div>
                            )}

                            <div className="flex items-center justify-between text-on-surface-variant px-1 border-t border-surface-container-highest/60 pt-1.5 text-[11px]">
                              <span>Objectif Quota :</span>
                              <span className="font-bold text-on-surface">{target} M FCFA</span>
                            </div>

                            <div className="flex items-center justify-between px-1 text-[11px]">
                              <span>Écart vs Objectif :</span>
                              <span
                                className={`font-extrabold ${
                                  variance >= 0 ? 'text-secondary font-bold' : 'text-semantic-error font-bold'
                                }`}
                              >
                                {variance >= 0 ? `+${variance}` : variance} M FCFA
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />

                {/* Reference Line for Today */}
                <ReferenceLine
                  x="Août (En cours)"
                  stroke="#9F4122"
                  strokeDasharray="3 3"
                  label={{
                    value: 'Mois Actuel',
                    position: 'insideTopRight',
                    fill: '#9F4122',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                />

                {/* Actual Area and Line */}
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="CA Réalisé"
                  stroke="#9F4122"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#actualCcGradient)"
                />

                {/* Forecast Line */}
                <Line
                  type="monotone"
                  dataKey="forecast"
                  name="Prévision IA"
                  stroke="#556500"
                  strokeWidth={2.5}
                  strokeDasharray="4 4"
                  dot={{ r: 3.5, fill: '#556500', stroke: '#ffffff', strokeWidth: 1.5 }}
                />

                {/* Target Line */}
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Objectif Budgétaire"
                  stroke="#77786F"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Canaux de Rentabilité */}
        <Card variant="glass" padding="lg" className="animate-hero space-y-4 bg-white/95">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
            <div className="font-bold text-base text-on-surface flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-secondary" />
              <span>Rentabilité par Canal</span>
            </div>
            <span className="text-xs font-mono text-on-surface-variant font-bold">ROAS</span>
          </div>

          <div className="space-y-3">
            {data?.channelsBreakdown?.map((ch: any) => (
              <div key={ch.name} className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/50 space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-on-surface">{ch.name}</span>
                  <span className="font-mono font-bold text-secondary bg-secondary-container px-2 py-0.5 rounded-full text-[11px]">
                    {ch.roas}x ROAS
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-mono">
                  <span>Dépense : {ch.spend}</span>
                  <span className="font-bold text-primary">CA : {ch.revenue} FCFA</span>
                </div>

                {/* Mini Share Bar */}
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-secondary to-primary rounded-full"
                    style={{ width: `${ch.share * 3}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 5. Double Volet « Top 5 Risques » & « Top 5 Opportunités » */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 5 Strategic Risks */}
        <Card variant="glass" padding="lg" className="animate-hero space-y-4 border-semantic-error/20 bg-white/95">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
            <div className="flex items-center gap-2 font-bold text-base text-on-surface">
              <AlertTriangle className="w-4 h-4 text-semantic-error" />
              <span>Top 5 Risques & Frictions Détectés</span>
            </div>
            <Badge variant="error" size="sm">
              5 Risques Actifs
            </Badge>
          </div>

          <div className="space-y-3">
            {data?.topRisks?.map((risk: any, i: number) => (
              <div
                key={risk.id}
                className="p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 hover:border-semantic-error/40 transition-all shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-semantic-error-container text-semantic-error flex items-center justify-center font-bold font-mono text-xs shrink-0">
                      {i + 1}
                    </span>
                    <h4 className="font-bold text-sm text-on-surface">{risk.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-extrabold text-semantic-error shrink-0">
                    {risk.impactFormatted}
                  </span>
                </div>

                <p className="text-xs text-on-surface-variant pl-8 leading-relaxed">{risk.description}</p>

                <div className="pt-2 pl-8 flex items-center justify-between border-t border-surface-container-highest/50">
                  <span className="text-[10px] text-on-surface-variant font-mono bg-surface-container px-2 py-0.5 rounded">
                    Canal : {risk.channel}
                  </span>
                  <button
                    onClick={() => setDrillDownMetric(`RISK_${risk.id}`)}
                    className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
                  >
                    Corriger dans l'Action Center →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top 5 Growth Opportunities */}
        <Card variant="glass" padding="lg" className="animate-hero space-y-4 border-secondary/20 bg-white/95">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
            <div className="flex items-center gap-2 font-bold text-base text-on-surface">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span>Top 5 Poches d'Opportunités de Croissance</span>
            </div>
            <Badge variant="olive" size="sm">
              +95,9 M FCFA Potentiel
            </Badge>
          </div>

          <div className="space-y-3">
            {data?.topOpportunities?.map((opp: any, i: number) => (
              <div
                key={opp.id}
                className="p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 hover:border-secondary/40 transition-all shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-secondary-container text-secondary flex items-center justify-center font-bold font-mono text-xs shrink-0">
                      {i + 1}
                    </span>
                    <h4 className="font-bold text-sm text-on-surface">{opp.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-extrabold text-secondary shrink-0">
                    {opp.potentialGainFormatted}
                  </span>
                </div>

                <p className="text-xs text-on-surface-variant pl-8 leading-relaxed">{opp.description}</p>

                <div className="pt-2 pl-8 flex items-center justify-between border-t border-surface-container-highest/50">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-on-surface-variant">
                    <span className="bg-secondary-container/60 text-secondary-on-container px-2 py-0.5 rounded font-bold">
                      Succès : {opp.probability}%
                    </span>
                    <span>Effort : {opp.effort}</span>
                  </div>
                  <button
                    onClick={() => setDrillDownMetric(`OPP_${opp.id}`)}
                    className="text-xs text-secondary font-bold hover:underline flex items-center gap-1"
                  >
                    Activer l'opportunité →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 6. Lateral Drill-Down Drawer (480px) */}
      {drillDownMetric && (
        <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
          <div
            className="fixed inset-0 bg-inverse-surface/30 backdrop-blur-sm"
            onClick={() => setDrillDownMetric(null)}
          />

          <div className="relative z-10 w-full max-w-lg bg-surface-bright h-full shadow-2xl border-l border-outline-variant flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container-highest">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary-fixed text-primary flex items-center justify-center font-bold">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-on-surface">Drill-Down & Traçabilité</h3>
                  <p className="text-xs text-on-surface-variant font-mono">
                    Critère de transparence YADEC
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDrillDownMetric(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-highest text-on-surface-variant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-6 flex-1">
              {/* Formule de calcul transparente */}
              <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/60 space-y-2">
                <div className="text-[10px] font-bold font-mono uppercase text-primary">
                  Formule & Modélisation
                </div>
                <div className="text-xs font-mono text-on-surface bg-surface-lowest p-2.5 rounded-xl border border-outline-variant/40 leading-relaxed">
                  {drillDownMetric === 'REVENUE' && 'CA Réalisé = Somme(Factures encaissées) + Abonnements récurrents validés'}
                  {drillDownMetric === 'GAP' && 'Écart = CA Réel - Objectif Budgétaire Quota'}
                  {drillDownMetric === 'PIPELINE' && 'Poids Marketing = (Opportunités sourcées par campagnes / Total Pipeline) * 100'}
                  {drillDownMetric === 'EFFICIENCY' && 'ROAS = CA Attribué / Somme dépenses régies publicitaires'}
                  {drillDownMetric?.startsWith('RISK_') && 'Criticité = Impact Financier Estimé * Facteur de Vélocité Pipeline'}
                  {drillDownMetric?.startsWith('OPP_') && 'Gain Potentiel = Volume Comptes Dormants * Panier Moyen * Probabilité IA'}
                </div>
              </div>

              {/* Connecteurs Sources Vérifiés */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>Sources de données certifiées</span>
                </div>

                <div className="space-y-2">
                  {data?.dataSources?.map((src: any) => (
                    <div
                      key={src.name}
                      className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/40 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-bold text-on-surface">{src.name}</div>
                        <div className="text-[10px] text-on-surface-variant font-mono">
                          {src.records} enregistrements synchronisés
                        </div>
                      </div>
                      <Badge variant="success" size="sm">
                        {src.lastSync}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transactions récentes échantillon */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-on-surface">
                  Échantillon de transactions récentes (Sage ERP & CRM)
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-surface-lowest border border-outline-variant/40 flex justify-between">
                    <span>FAC-2026-0842 (Banque Atlantique)</span>
                    <span className="font-bold text-secondary">+12 500 000 FCFA</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-surface-lowest border border-outline-variant/40 flex justify-between">
                    <span>FAC-2026-0841 (Orange CI B2B)</span>
                    <span className="font-bold text-secondary">+8 200 000 FCFA</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-surface-lowest border border-outline-variant/40 flex justify-between">
                    <span>FAC-2026-0840 (CFAO Retail)</span>
                    <span className="font-bold text-secondary">+4 800 000 FCFA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-surface-container-highest flex justify-end">
              <Button variant="primary" onClick={() => setDrillDownMetric(null)}>
                Fermer le volet
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Modal Export CODIR */}
      <Modal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        title="Synthèse Stratégique CODIR — YADEC Growth OS"
        description="Génération instantanée du rapport exécutif pour le Comité de Direction"
        maxWidth="lg"
      >
        <div className="space-y-5 print:p-0">
          <div className="p-5 rounded-2xl bg-surface-container border border-outline-variant text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-surface-container-highest pb-2">
              <span className="font-extrabold text-sm text-on-surface">Rapport Synthétique Mensuel</span>
              <span className="font-mono text-[11px] text-on-surface-variant">Août 2026 • YADEC Consulting</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2 rounded-xl bg-surface-lowest">
                <div className="text-[10px] text-on-surface-variant font-mono">CA Réalisé</div>
                <div className="text-sm font-bold text-primary font-mono mt-0.5">{kpis?.actualRevenueFormatted || '17,5 M XOF'}</div>
              </div>
              <div className="p-2 rounded-xl bg-surface-lowest">
                <div className="text-[10px] text-on-surface-variant font-mono">Objectif</div>
                <div className="text-sm font-bold text-on-surface font-mono mt-0.5">{kpis?.targetRevenueFormatted || '22,0 M XOF'}</div>
              </div>
              <div className="p-2 rounded-xl bg-surface-lowest">
                <div className="text-[10px] text-on-surface-variant font-mono">Écart Net</div>
                <div className="text-sm font-bold text-semantic-error font-mono mt-0.5">{kpis?.revenueGapFormatted || '-4,5 M XOF'}</div>
              </div>
              <div className="p-2 rounded-xl bg-surface-lowest">
                <div className="text-[10px] text-on-surface-variant font-mono">Forecast</div>
                <div className="text-sm font-bold text-secondary font-mono mt-0.5">{kpis?.projectedForecastFormatted || '20,8 M XOF'}</div>
              </div>
            </div>

            <p className="text-on-surface-variant text-[11px] leading-relaxed">
              <strong>Décision Stratégique Recommandée :</strong> Pour combler l'écart d'ici la fin du cycle, il est recommandé de réallouer 4,5M FCFA de budget vers l'accélération WhatsApp Business (+19,2M de potentiel) et d'engager la campagne d'upsell sur les 34 comptes dormants.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-surface-container-highest">
            <Button variant="ghost" onClick={() => setIsExportModalOpen(false)}>
              Fermer
            </Button>
            <Button
              variant="primary"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={() => window.print()}
            >
              Imprimer / Enregistrer en PDF
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
