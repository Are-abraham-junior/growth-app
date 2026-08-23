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
      <div className="text-center py-20 font-mono text-xs text-[#6B6B6B]">
        Chargement de la fiche unifiée Customer 360...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20 text-xs text-[#6B6B6B]">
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
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au Data Hub & Comptes</span>
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant="green" size="sm">
            Fiche Certifiée 360°
          </Badge>
        </div>
      </div>

      {/* 1. Account Executive Header */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-primary-fixed/30 border border-[#E8E8EC] p-6 sm:p-8 rounded-3xl shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary to-primary-container text-white font-black flex items-center justify-center text-2xl shadow-btn-glow shrink-0">
              {profile.name.charAt(0)}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight">
                  {profile.name}
                </h1>
                <Badge variant="primary" size="sm">
                  {profile.segment}
                </Badge>
                <Badge variant="neutral" size="sm">
                  {profile.tier}
                </Badge>
              </div>

              <p className="text-xs text-[#6B6B6B] mt-1.5 font-medium flex flex-wrap items-center gap-3">
                <span>{profile.legalName}</span>
                <span>•</span>
                <span>{profile.sector}</span>
                <span>•</span>
                <span>{profile.city}</span>
              </p>

              <div className="flex items-center gap-4 mt-3 text-xs font-mono text-[#6B6B6B]">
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
            <div className="p-3.5 rounded-[12px] bg-surface-lowest/90 border border-[#E8E8EC] text-right">
              <div className="text-[10px] font-bold font-mono uppercase text-[#6B6B6B]">
                Chiffre d'Affaires Encaissé (LTV)
              </div>
              <div className="text-xl font-black text-primary font-mono mt-0.5">
                {(profile.metrics.ltv / 1000000).toFixed(1)} M FCFA
              </div>
            </div>

            <div className="p-3.5 rounded-[12px] bg-surface-lowest/90 border border-[#E8E8EC] text-right">
              <div className="text-[10px] font-bold font-mono uppercase text-[#6B6B6B]">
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
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#6B6B6B]">
              Potentiel de Revenu IA
            </span>
            <div className="w-8 h-8 rounded-[8px] bg-primary/8 text-primary flex items-center justify-center font-bold font-mono text-xs">
              {profile.scores.revenuePotential}
            </div>
          </div>

          <div className="text-xl font-bold text-[#0A0A0A]">
            {profile.scores.revenuePotentialLabel}
          </div>

          <div className="w-full h-2 bg-[#F0F0F2] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              style={{ width: `${profile.scores.revenuePotential}%` }}
            />
          </div>

          <div className="text-xs text-[#6B6B6B] flex justify-between font-mono pt-1">
            <span>Probabilité expansion :</span>
            <strong className="text-secondary">{profile.scores.expansionProbability}%</strong>
          </div>
        </Card>

        {/* Card 2: Churn Risk */}
        <Card variant="glass" padding="lg" className="space-y-3 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#6B6B6B]">
              Score de Risque de Churn
            </span>
            <Badge variant="success" size="sm">
              Faible ({profile.scores.churnRiskScore}%)
            </Badge>
          </div>

          <div className="text-xl font-bold text-secondary">
            Rétention & Engagement Sécurisés
          </div>

          <div className="w-full h-2 bg-[#F0F0F2] rounded-full overflow-hidden">
            <div
              className="h-full bg-semantic-success rounded-full"
              style={{ width: `${100 - profile.scores.churnRiskScore}%` }}
            />
          </div>

          <div className="text-xs text-[#6B6B6B] flex justify-between font-mono pt-1">
            <span>Score engagement :</span>
            <strong className="text-[#0A0A0A]">{profile.scores.engagementScore}%</strong>
          </div>
        </Card>

        {/* Card 3: ROAS & Efficacité Client */}
        <Card variant="glass" padding="lg" className="space-y-3 bg-white/95 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#6B6B6B]">
              Efficacité Commerciale
            </span>
            <div className="w-8 h-8 rounded-[8px] bg-[#F59E0B]/10 text-tertiary flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>

          <div className="text-xl font-bold text-secondary font-mono">
            {profile.metrics.roasAttributed}x ROAS Attribué
          </div>

          <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-xs font-mono">
            <span className="text-[#6B6B6B]">CAC Rapproché :</span>
            <strong className="text-[#0A0A0A]">{(profile.metrics.blendedCac).toLocaleString()} FCFA</strong>
          </div>
        </Card>
      </div>

      {/* 3. Next Best Action Recommendation Banner */}
      <div className="p-5 rounded-3xl bg-[#20970B]/10/50 border border-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase text-secondary">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>Next Best Action (Recommandation Stratégique IA)</span>
          </div>
          <h3 className="text-sm font-bold text-[#0A0A0A]">
            {profile.nextBestAction.title}
          </h3>
          <p className="text-xs text-[#6B6B6B] leading-relaxed">
            {profile.nextBestAction.rationale}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right font-mono">
            <div className="text-[10px] text-[#6B6B6B]">Impact Prévu</div>
            <div className="text-sm font-bold text-secondary">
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
              <div className="flex items-center gap-2 font-bold text-base text-[#0A0A0A]">
                <Clock className="w-4 h-4 text-primary" />
                <span>Timeline d'Interactions Omnicanale Unifiée</span>
              </div>
              <p className="text-xs text-[#6B6B6B] mt-0.5">
                Historique consolidé : WhatsApp, Meta Ads, Emails, CRM HubSpot et Factures Sage ERP.
              </p>
            </div>

            <span className="text-[11px] font-mono text-[#6B6B6B]">
              5 événements récents
            </span>
          </div>

          {/* Timeline Items */}
          <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-[#F0F0F2]">
            {profile.timeline.map((event: any) => (
              <div key={event.id} className="relative flex items-start gap-4 pl-1">
                {/* Channel Icon Badge */}
                <div className="w-8 h-8 rounded-full bg-surface-lowest border border-[#E8E8EC] flex items-center justify-center text-xs shrink-0 relative z-10 shadow-sm">
                  {event.channel === 'WHATSAPP' && <WhatsAppLogo size={16} />}
                  {event.channel === 'INVOICE' && <SageLogo size={16} />}
                  {event.channel === 'ADS' && <MetaLogo size={16} />}
                  {event.channel === 'CRM' && <HubSpotLogo size={16} />}
                  {event.channel === 'EMAIL' && <Mail className="w-4 h-4 text-purple-600" />}
                </div>

                {/* Event Card */}
                <div className="flex-1 p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] shadow-sm space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-bold text-xs text-[#0A0A0A]">{event.title}</h4>
                    <span className="text-[10px] font-mono text-[#6B6B6B] shrink-0">
                      {event.date}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B6B6B] leading-relaxed">
                    {event.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-[10px] font-mono border-t border-surface-container-highest/60 text-[#6B6B6B]">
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
              <div className="flex items-center gap-2 font-bold text-sm text-[#0A0A0A]">
                <Building className="w-4 h-4 text-primary" />
                <span>Interlocuteurs Clés ({profile.contacts.length})</span>
              </div>
            </div>

            <div className="space-y-3">
              {profile.contacts.map((c: any) => (
                <div
                  key={c.id}
                  className="p-3 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-bold text-xs text-[#0A0A0A]">{c.name}</div>
                      <div className="text-[11px] text-[#6B6B6B]">{c.role}</div>
                    </div>
                    {c.isPrimary && (
                      <span className="text-[9px] font-bold font-mono bg-primary/8 text-primary px-1.5 py-0.5 rounded">
                        Principal
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] font-mono text-[#6B6B6B] space-y-1 pt-1 border-t border-surface-container-highest/50">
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
              <div className="flex items-center gap-2 font-bold text-sm text-[#0A0A0A]">
                <FileText className="w-4 h-4 text-secondary" />
                <span>Facturation Sage ERP</span>
              </div>
              <span className="text-[10px] font-mono text-[#6B6B6B]">Rapproché</span>
            </div>

            <div className="space-y-2.5">
              {profile.invoices.map((inv: any) => (
                <div
                  key={inv.id}
                  className="p-3 rounded-[8px] bg-surface-lowest border border-[#E8E8EC] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-[#0A0A0A]">{inv.id}</span>
                    <span className="font-bold text-secondary">
                      +{(inv.amount / 1000000).toFixed(1)} M FCFA
                    </span>
                  </div>
                  <div className="text-[10px] text-[#6B6B6B]">{inv.description}</div>
                  <div className="text-[9px] font-mono text-[#9C9C9C] flex justify-between pt-1">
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
