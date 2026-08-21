import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Layers,
  Sparkles,
  DollarSign,
  ArrowRight,
  Filter,
  RefreshCw,
  Sliders,
  CheckCircle,
  HelpCircle,
  Clock,
  Zap,
  Info,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Badge } from '../../components/ui/Badge.js';
import { apiClient } from '../../lib/api-client.js';
import {
  HubSpotLogo,
  MetaLogo,
  WhatsAppLogo,
  SageLogo,
  BrevoLogo,
  GoogleAnalyticsLogo,
  GoogleAdsLogo,
  LinkedInLogo,
} from '../../components/icons/BrandLogos.js';

export type AttributionModelKey =
  | 'FIRST_TOUCH'
  | 'LAST_TOUCH'
  | 'LINEAR'
  | 'TIME_DECAY'
  | 'U_SHAPED'
  | 'MARKOV_DATA_DRIVEN';

export const AttributionEnginePage: React.FC = () => {
  // Active Model
  const [activeModel, setActiveModel] = useState<AttributionModelKey>('MARKOV_DATA_DRIVEN');
  const [summaryData, setSummaryData] = useState<any>(null);
  const [campaignsData, setCampaignsData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Budget Simulator State
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [simulatedBudgets, setSimulatedBudgets] = useState<Record<string, number>>({
    whatsapp: 1800000,
    meta_ads: 8500000,
    google_ads: 6200000,
    brevo_email: 1200000,
    linkedin_ads: 4500000,
    organic_direct: 950000,
  });
  const [simulationResult, setSimulationResult] = useState<any>(null);

  // Fetch summary based on selected model
  const fetchAttributionData = async () => {
    setIsLoading(true);
    try {
      const [summaryRes, campaignsRes] = await Promise.all([
        apiClient.get('/attribution/summary', { params: { model: activeModel } }),
        apiClient.get('/attribution/campaigns', { params: { model: activeModel } }),
      ]);
      setSummaryData(summaryRes.data.data);
      setCampaignsData(campaignsRes.data.data.campaigns);
    } catch (err) {
      console.error('Erreur chargement attribution :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttributionData();
  }, [activeModel]);

  // Run budget simulation
  const handleSimulateBudget = async (newBudgets: Record<string, number>) => {
    try {
      const response = await apiClient.post('/attribution/simulate-budget', {
        channelBudgets: newBudgets,
      });
      setSimulationResult(response.data.data);
    } catch (err) {
      console.error('Erreur simulation budget :', err);
    }
  };

  useEffect(() => {
    handleSimulateBudget(simulatedBudgets);
  }, [simulatedBudgets]);

  const handleSliderChange = (channelId: string, value: number) => {
    setSimulatedBudgets((prev) => ({
      ...prev,
      [channelId]: value,
    }));
  };

  const renderChannelLogo = (channelKey: string) => {
    switch (channelKey) {
      case 'whatsapp':
        return <WhatsAppLogo size={22} />;
      case 'meta_ads':
        return <MetaLogo size={22} />;
      case 'google_ads':
        return <GoogleAdsLogo size={22} />;
      case 'brevo_email':
        return <BrevoLogo size={22} />;
      case 'linkedin_ads':
        return <LinkedInLogo size={22} />;
      default:
        return <Layers className="w-5 h-5 text-primary" />;
    }
  };

  const kpis = summaryData?.kpis;
  const modelInfo = summaryData?.modelInfo;

  return (
    <div className="space-y-6 pb-20">
      {/* 1. Header & Attribution Engine Intro */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-tertiary-fixed/25 border border-outline-variant p-6 sm:p-8 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-fixed text-tertiary-on-container text-xs font-bold uppercase tracking-wider mb-2 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              Moteur d'Attribution Multi-Touch & Rentabilité Réelle
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              Revenue Attribution Engine
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl font-medium">
              Mesurez l'impact réel de chaque point de contact sur le chiffre d'affaires encaissé et éliminez les biais des modèles Last-Touch classiques.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant={isSimulatorOpen ? 'primary' : 'secondary'}
              size="sm"
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              onClick={() => setIsSimulatorOpen(!isSimulatorOpen)}
            >
              {isSimulatorOpen ? 'Masquer le Simulateur' : 'Simulateur de Réallocation'}
            </Button>
          </div>
        </div>

        {/* 2. Interactive 6-Model Selector (Pills) */}
        <div className="pt-2 border-t border-surface-container-highest/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase text-on-surface-variant flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-primary" />
              Sélection du Modèle d'Attribution en Direct :
            </span>
            <span className="text-[11px] font-mono text-secondary font-bold">
              ● Recalcul instantané du CA & ROAS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'MARKOV_DATA_DRIVEN', label: 'Markov Data-Driven (IA)', tag: 'Recommandé' },
              { id: 'U_SHAPED', label: 'Position-Based (U-Shape)', tag: '40/20/40' },
              { id: 'TIME_DECAY', label: 'Time-Decay', tag: 'Demi-vie 7j' },
              { id: 'LINEAR', label: 'Linéaire', tag: 'Égalitaire' },
              { id: 'FIRST_TOUCH', label: 'First-Touch', tag: 'Acquisition' },
              { id: 'LAST_TOUCH', label: 'Last-Touch', tag: 'Standard GA' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveModel(m.id as AttributionModelKey)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border shadow-sm ${
                  activeModel === m.id
                    ? 'bg-primary text-white border-primary shadow-glow-terracotta'
                    : 'bg-surface-lowest text-on-surface-variant border-outline-variant/60 hover:border-primary/40 hover:text-on-surface'
                }`}
              >
                <span>{m.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full ${
                    activeModel === m.id
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {m.tag}
                </span>
              </button>
            ))}
          </div>

          {/* Model Description Box */}
          {modelInfo && (
            <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="space-y-0.5">
                <div className="font-bold text-on-surface flex items-center gap-2">
                  <span className="text-primary font-mono">{modelInfo.name}</span>
                  <span className="text-[10px] text-on-surface-variant font-normal">({modelInfo.tag})</span>
                </div>
                <p className="text-on-surface-variant text-[11px] leading-relaxed">
                  {modelInfo.description}
                </p>
              </div>
              <div className="text-[10px] font-mono text-primary bg-primary-fixed/40 px-2.5 py-1 rounded-xl shrink-0 border border-primary/20 font-bold">
                {modelInfo.formula}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Hero KPI Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-on-surface-variant">
            CA Attribué ({activeModel === 'MARKOV_DATA_DRIVEN' ? 'Markov' : activeModel})
          </div>
          <div className="text-2xl font-black text-on-surface font-mono">
            {kpis?.totalAttributedRevenueFormatted || '142,5 M XOF'}
          </div>
          <div className="text-[11px] text-secondary font-bold font-mono flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> 100% rapproché avec Sage ERP
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-on-surface-variant">
            ROAS Global Attribué
          </div>
          <div className="text-2xl font-black text-secondary font-mono">
            {kpis?.averageRoas || 4.8}x
          </div>
          <div className="text-[11px] text-on-surface-variant font-mono">
            Dépense totale : <strong className="text-on-surface">{kpis?.totalSpendFormatted || '29,7 M XOF'}</strong>
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2">
          <div className="text-xs font-bold font-mono uppercase text-on-surface-variant">
            Canal N°1 en Rentabilité
          </div>
          <div className="text-sm font-extrabold text-on-surface mt-1">
            WhatsApp Business API
          </div>
          <div className="text-[11px] font-mono text-secondary font-bold">
            14.6x ROAS • CAC 19 200 FCFA
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2 border-primary/20">
          <div className="text-xs font-bold font-mono uppercase text-primary">
            Insight Biais Last-Touch
          </div>
          <div className="text-xs font-bold text-on-surface leading-tight mt-1">
            Meta Ads sous-évalué de +54%
          </div>
          <p className="text-[10px] text-on-surface-variant leading-tight">
            Génère la majorité des leads initiaux mais ignoré par le Last-Touch.
          </p>
        </Card>
      </div>

      {/* 4. Interactive Budget Reallocation Simulator (Collapsible) */}
      {isSimulatorOpen && simulationResult && (
        <div className="p-6 rounded-3xl bg-surface-container border border-primary/30 shadow-lg space-y-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-container-highest pb-4">
            <div>
              <div className="flex items-center gap-2 font-bold text-lg text-on-surface">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                <span>Simulateur d'Optimisation Budgétaire Prédictif</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Ajustez les budgets alloués par canal pour visualiser en temps réel l'impact marginal sur le chiffre d'affaires.
              </p>
            </div>

            <div className="flex items-center gap-4 bg-surface-lowest px-4 py-2 rounded-2xl border border-outline-variant/60">
              <div className="text-right">
                <div className="text-[10px] font-mono text-on-surface-variant uppercase">Gain Net Projeté</div>
                <div className="text-lg font-black text-secondary font-mono">
                  {simulationResult.revenueDeltaFormatted} ({simulationResult.revenueDeltaPercentage > 0 ? '+' : ''}{simulationResult.revenueDeltaPercentage}%)
                </div>
              </div>
            </div>
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(simulatedBudgets).map(([key, budget]) => {
              const channelNames: Record<string, string> = {
                whatsapp: 'WhatsApp Business API',
                meta_ads: 'Meta Ads',
                google_ads: 'Google Ads Search',
                brevo_email: 'Brevo Emailing',
                linkedin_ads: 'LinkedIn Ads B2B',
                organic_direct: 'Organique & Réseau',
              };

              return (
                <div key={key} className="p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {renderChannelLogo(key)}
                      <span className="font-bold text-xs text-on-surface">
                        {channelNames[key] || key}
                      </span>
                    </div>
                    <span className="font-mono font-extrabold text-xs text-primary">
                      {(budget / 1000000).toFixed(1)} M FCFA
                    </span>
                  </div>

                  <input
                    type="range"
                    min={500000}
                    max={20000000}
                    step={250000}
                    value={budget}
                    onChange={(e) => handleSliderChange(key, Number(e.target.value))}
                    className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                  />

                  <div className="flex justify-between text-[10px] text-on-surface-variant font-mono">
                    <span>Min : 0.5M</span>
                    <span className="text-secondary font-bold">
                      CA Est. : {((budget * (key === 'whatsapp' ? 12.8 : key === 'google_ads' ? 5.6 : 4.4)) / 1000000).toFixed(1)}M
                    </span>
                    <span>Max : 20M</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-surface-container-highest flex items-center justify-between text-xs font-mono text-on-surface-variant">
            <span>Budget Total Simulé : <strong>{simulationResult.simulatedTotalSpendFormatted}</strong></span>
            <span className="text-secondary font-bold">CA Total Prévisionnel : {simulationResult.simulatedTotalRevenueFormatted}</span>
          </div>
        </div>
      )}

      {/* 5. Revenue Journey Flow Diagram (Visual Funnel) */}
      <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-surface-container-highest pb-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-base text-on-surface">
              <Layers className="w-4 h-4 text-primary" />
              <span>Diagramme de Flux du Revenu (Journey Flow Sankey)</span>
            </div>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Traçabilité complète : Du premier point de contact publicitaire jusqu'au closing et encaissement financier.
            </p>
          </div>
          <Badge variant="olive" size="sm">
            4 Étapes Unifiées
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {summaryData?.journeyFlow?.map((step: any, i: number) => (
            <div
              key={step.stage}
              className="p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 relative space-y-3 shadow-sm hover:border-primary/40 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-mono uppercase text-primary">
                  Étape {i + 1}
                </span>
                <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">
                  {step.dropoffRate}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-xs text-on-surface">{step.label}</h4>
                <div className="text-sm font-black text-on-surface font-mono mt-1">
                  {step.volume}
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-surface-container-highest/60 text-[11px]">
                <div className="text-[10px] font-mono text-on-surface-variant uppercase font-bold">
                  Top Canaux Actifs :
                </div>
                {step.topChannels.map((ch: string, j: number) => (
                  <div key={j} className="text-xs text-on-surface flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{ch}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 6. Channels & Campaigns Performance Breakdown Table */}
      <Card variant="glass" padding="none" className="bg-white/95 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-surface-container-highest flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-on-surface">
              Performance & Attribution Détaillée par Canal
            </h3>
            <p className="text-xs text-on-surface-variant">
              Calculé sous le modèle <strong>{modelInfo?.name || 'Markov Data-Driven'}</strong>
            </p>
          </div>
          <span className="text-xs font-mono text-on-surface-variant">
            6 canaux audités
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-container-highest bg-surface-container/60 text-[11px] font-mono font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3.5 px-4">Canal d'Acquisition</th>
                <th className="py-3.5 px-4">Budget Dépensé</th>
                <th className="py-3.5 px-4">CA Attribué</th>
                <th className="py-3.5 px-4">ROAS Net</th>
                <th className="py-3.5 px-4">CAC Réel</th>
                <th className="py-3.5 px-4">Part du CA</th>
                <th className="py-3.5 px-4 text-right">Écart vs Last-Touch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-highest/60 text-xs">
              {summaryData?.channels?.map((c: any) => (
                <tr key={c.id} className="hover:bg-surface-container/50 transition-colors">
                  {/* Channel with Logo */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/40">
                        {renderChannelLogo(c.id)}
                      </div>
                      <span className="font-bold text-on-surface text-xs">{c.name}</span>
                    </div>
                  </td>

                  {/* Spend */}
                  <td className="py-3.5 px-4 font-mono text-on-surface-variant font-medium">
                    {c.spendFormatted}
                  </td>

                  {/* Attributed Revenue */}
                  <td className="py-3.5 px-4 font-mono font-extrabold text-on-surface">
                    {c.attributedRevenueFormatted}
                  </td>

                  {/* ROAS */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-secondary bg-secondary-container px-2.5 py-1 rounded-full text-xs">
                      {c.roas}x ROAS
                    </span>
                  </td>

                  {/* CAC */}
                  <td className="py-3.5 px-4 font-mono text-on-surface-variant">
                    {c.cacFormatted}
                  </td>

                  {/* Share of Revenue */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs">{c.shareOfRevenue}%</span>
                      <div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${c.shareOfRevenue * 2.5}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Delta vs Last-Touch */}
                  <td className="py-3.5 px-4 text-right">
                    {c.deltaVsLastTouch > 0 ? (
                      <span className="inline-flex items-center gap-1 font-mono font-bold text-secondary text-xs">
                        <TrendingUp className="w-3.5 h-3.5" />
                        +{c.deltaVsLastTouch}%
                      </span>
                    ) : c.deltaVsLastTouch < 0 ? (
                      <span className="inline-flex items-center gap-1 font-mono font-bold text-semantic-error text-xs">
                        <TrendingDown className="w-3.5 h-3.5" />
                        {c.deltaVsLastTouch}%
                      </span>
                    ) : (
                      <span className="font-mono text-on-surface-variant text-xs">0% (Réf.)</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 7. Detailed Top Active Campaigns */}
      <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
          <div className="flex items-center gap-2 font-bold text-base text-on-surface">
            <Zap className="w-4 h-4 text-primary" />
            <span>Top 5 Campagnes Actives & Recommandations d'Arbitrage</span>
          </div>
          <span className="text-xs font-mono text-on-surface-variant">
            {campaignsData.length} campagnes pilotées
          </span>
        </div>

        <div className="space-y-3">
          {campaignsData.map((cmp) => (
            <div
              key={cmp.id}
              className="p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 hover:border-primary/40 transition-all space-y-2 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center shrink-0 border border-outline-variant/40">
                    {renderChannelLogo(cmp.channelId)}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-on-surface">{cmp.name}</h4>
                    <span className="text-[10px] text-on-surface-variant font-mono">{cmp.channel}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <span>Dépense : <strong>{(cmp.spend / 1000000).toFixed(1)}M</strong></span>
                  <span className="text-primary font-bold">CA : {(cmp.revenueAttributed / 1000000).toFixed(1)}M FCFA</span>
                  <span className="bg-secondary-container text-secondary px-2 py-0.5 rounded-full font-bold">
                    {cmp.roas}x ROAS
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
                <div className="text-[11px] text-on-surface-variant flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span><strong>Action Recommandée :</strong> {cmp.recommendation}</span>
                </div>

                <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                  Ajuster le budget →
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
