import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building,
  ArrowLeft,
  Globe,
  Mail,
  Phone,
  Sparkles,
  AlertTriangle,
  TrendingUp,
  MessageSquare,
  FileText,
  DollarSign,
  Layers,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
  Zap,
  Clock,
  Send,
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
} from '../../components/icons/BrandLogos.js';

export const Customer360DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get(`/data-hub/accounts/${id || 'acc-1'}`);
        setProfile(response.data.data);
      } catch (err) {
        console.error('Erreur chargement profil 360 :', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (isLoading) {
    return (
      <div className="text-center py-20 font-mono text-xs text-on-surface-variant">
        Chargement de la fiche unifiée Customer 360™...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20 text-xs text-on-surface-variant">
        Fiche client introuvable.
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Top Navigation & Back Button */}
      <div className="flex items-center justify-between">
        <Link
          to="/data-hub"
          className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au Data Hub & Comptes</span>
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant="olive" size="sm">
            Fiche Certifiée 360°
          </Badge>
        </div>
      </div>

      {/* 1. Account Executive Header */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-primary-fixed/30 border border-outline-variant p-6 sm:p-8 rounded-3xl shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary to-primary-container text-white font-black flex items-center justify-center text-2xl shadow-glow-terracotta shrink-0">
              {profile.name.charAt(0)}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                  {profile.name}
                </h1>
                <Badge variant="terracotta" size="sm">
                  {profile.segment}
                </Badge>
                <Badge variant="neutral" size="sm">
                  {profile.tier}
                </Badge>
              </div>

              <p className="text-xs text-on-surface-variant mt-1.5 font-medium flex flex-wrap items-center gap-3">
                <span>{profile.legalName}</span>
                <span>•</span>
                <span>{profile.sector}</span>
                <span>•</span>
                <span>{profile.city}</span>
              </p>

              <div className="flex items-center gap-4 mt-3 text-xs font-mono text-on-surface-variant">
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary flex items-center gap-1 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{profile.website}</span>
                </a>
                <span>Régistre : {profile.registrationNumber}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Banner */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60 text-right">
              <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
                Chiffre d'Affaires Encaissé (LTV)
              </div>
              <div className="text-xl font-black text-primary font-mono mt-0.5">
                {(profile.metrics.ltv / 1000000).toFixed(1)} M FCFA
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60 text-right">
              <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
                Pipeline Ouvert
              </div>
              <div className="text-xl font-black text-secondary font-mono mt-0.5">
                {(profile.metrics.activePipeline / 1000000).toFixed(1)} M FCFA
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Diagnostic & Predictive AI Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Revenue Potential Score */}
        <Card variant="glass" padding="lg" className="space-y-3 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-on-surface-variant">
              Potentiel de Revenu IA
            </span>
            <div className="w-8 h-8 rounded-xl bg-primary-fixed text-primary flex items-center justify-center font-bold font-mono text-xs">
              {profile.scores.revenuePotential}
            </div>
          </div>

          <div className="text-xl font-extrabold text-on-surface">
            {profile.scores.revenuePotentialLabel}
          </div>

          <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              style={{ width: `${profile.scores.revenuePotential}%` }}
            />
          </div>

          <div className="text-xs text-on-surface-variant flex justify-between font-mono pt-1">
            <span>Probabilité expansion :</span>
            <strong className="text-secondary">{profile.scores.expansionProbability}%</strong>
          </div>
        </Card>

        {/* Card 2: Churn Risk */}
        <Card variant="glass" padding="lg" className="space-y-3 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-on-surface-variant">
              Score de Risque de Churn
            </span>
            <Badge variant="success" size="sm">
              Faible ({profile.scores.churnRiskScore}%)
            </Badge>
          </div>

          <div className="text-xl font-extrabold text-secondary">
            Rétention & Engagement Sécurisés
          </div>

          <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
            <div
              className="h-full bg-semantic-success rounded-full"
              style={{ width: `${100 - profile.scores.churnRiskScore}%` }}
            />
          </div>

          <div className="text-xs text-on-surface-variant flex justify-between font-mono pt-1">
            <span>Score engagement :</span>
            <strong className="text-on-surface">{profile.scores.engagementScore}%</strong>
          </div>
        </Card>

        {/* Card 3: ROAS & Efficacité Client */}
        <Card variant="glass" padding="lg" className="space-y-3 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-on-surface-variant">
              Efficacité Commerciale
            </span>
            <div className="w-8 h-8 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>

          <div className="text-xl font-extrabold text-secondary font-mono">
            {profile.metrics.roasAttributed}x ROAS Attribué
          </div>

          <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-xs font-mono">
            <span className="text-on-surface-variant">CAC Rapproché :</span>
            <strong className="text-on-surface">{(profile.metrics.blendedCac).toLocaleString()} FCFA</strong>
          </div>
        </Card>
      </div>

      {/* 3. Next Best Action Recommendation Banner */}
      <div className="p-5 rounded-3xl bg-secondary-container/50 border border-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase text-secondary">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>Next Best Action (Recommandation Stratégique IA)</span>
          </div>
          <h3 className="text-sm font-bold text-on-surface">
            {profile.nextBestAction.title}
          </h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {profile.nextBestAction.rationale}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right font-mono">
            <div className="text-[10px] text-on-surface-variant">Impact Prévu</div>
            <div className="text-sm font-extrabold text-secondary">
              {profile.nextBestAction.estimatedRevenueImpact}
            </div>
          </div>
          <Button variant="primary" size="sm" rightIcon={<Zap className="w-3.5 h-3.5" />}>
            Déclencher l'action
          </Button>
        </div>
      </div>

      {/* 4. Main Details: Timeline Omnicanale vs Contacts & Factures */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Omnicanale Chronologique (2 Colonnes) */}
        <Card variant="glass" padding="lg" className="lg:col-span-2 space-y-6 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-4">
            <div>
              <div className="flex items-center gap-2 font-bold text-base text-on-surface">
                <Clock className="w-4 h-4 text-primary" />
                <span>Timeline d'Interactions Omnicanale Unifiée</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Historique consolidé : WhatsApp, Meta Ads, Emails, CRM HubSpot et Factures Sage ERP.
              </p>
            </div>

            <span className="text-[11px] font-mono text-on-surface-variant">
              5 événements récents
            </span>
          </div>

          {/* Timeline Items */}
          <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-surface-container-highest">
            {profile.timeline.map((event: any) => (
              <div key={event.id} className="relative flex items-start gap-4 pl-1">
                {/* Channel Icon Badge */}
                <div className="w-8 h-8 rounded-full bg-surface-lowest border border-outline-variant/60 flex items-center justify-center text-xs shrink-0 relative z-10 shadow-sm">
                  {event.channel === 'WHATSAPP' && <WhatsAppLogo size={16} />}
                  {event.channel === 'INVOICE' && <SageLogo size={16} />}
                  {event.channel === 'ADS' && <MetaLogo size={16} />}
                  {event.channel === 'CRM' && <HubSpotLogo size={16} />}
                  {event.channel === 'EMAIL' && <Mail className="w-4 h-4 text-purple-600" />}
                </div>

                {/* Event Card */}
                <div className="flex-1 p-4 rounded-2xl bg-surface-lowest border border-outline-variant/60 shadow-sm space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-bold text-xs text-on-surface">{event.title}</h4>
                    <span className="text-[10px] font-mono text-on-surface-variant shrink-0">
                      {event.date}
                    </span>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {event.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-[10px] font-mono border-t border-surface-container-highest/60 text-on-surface-variant">
                    <span>Source : {event.source}</span>
                    <span className="font-bold text-primary">ID : {event.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Contacts & Facturation (1 Colonne) */}
        <div className="space-y-6">
          {/* Key Contacts */}
          <Card variant="glass" padding="lg" className="space-y-4 bg-white/95 shadow-sm">
            <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
              <div className="flex items-center gap-2 font-bold text-sm text-on-surface">
                <Building className="w-4 h-4 text-primary" />
                <span>Interlocuteurs Clés ({profile.contacts.length})</span>
              </div>
            </div>

            <div className="space-y-3">
              {profile.contacts.map((c: any) => (
                <div
                  key={c.id}
                  className="p-3 rounded-2xl bg-surface-lowest border border-outline-variant/60 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-bold text-xs text-on-surface">{c.name}</div>
                      <div className="text-[11px] text-on-surface-variant">{c.role}</div>
                    </div>
                    {c.isPrimary && (
                      <span className="text-[9px] font-bold font-mono bg-primary-fixed text-primary px-1.5 py-0.5 rounded">
                        Principal
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] font-mono text-on-surface-variant space-y-1 pt-1 border-t border-surface-container-highest/50">
                    <div className="flex items-center gap-1.5 truncate">
                      <Mail className="w-3 h-3 shrink-0" />
                      <span className="truncate">{c.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{c.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Invoices & ERP Transactions */}
          <Card variant="glass" padding="lg" className="space-y-4 bg-white/95 shadow-sm">
            <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
              <div className="flex items-center gap-2 font-bold text-sm text-on-surface">
                <FileText className="w-4 h-4 text-secondary" />
                <span>Facturation Sage ERP</span>
              </div>
              <span className="text-[10px] font-mono text-on-surface-variant">Rapproché</span>
            </div>

            <div className="space-y-2.5">
              {profile.invoices.map((inv: any) => (
                <div
                  key={inv.id}
                  className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/60 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-on-surface">{inv.id}</span>
                    <span className="font-bold text-secondary">
                      +{(inv.amount / 1000000).toFixed(1)} M FCFA
                    </span>
                  </div>
                  <div className="text-[10px] text-on-surface-variant">{inv.description}</div>
                  <div className="text-[9px] font-mono text-on-surface-variant/80 flex justify-between pt-1">
                    <span>Date : {inv.date}</span>
                    <span className="text-secondary font-bold">● ENCAISSÉ</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
