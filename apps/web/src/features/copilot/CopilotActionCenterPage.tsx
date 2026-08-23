import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Send,
  Bot,
  User,
  Zap,
  ArrowRight,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  Building,
  Target,
  TrendingUp,
  Share2,
  Layers,
  ChevronRight,
  RefreshCw,
  Sliders,
  DollarSign,
  Plus,
  X,
  Printer,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';

import { Badge } from '../../components/ui/Badge.js';
import { Modal } from '../../components/ui/Modal.js';
import { apiClient } from '../../lib/api-client.js';
import {
  HubSpotLogo,
  MetaLogo,
  WhatsAppLogo,
  SageLogo,
  BrevoLogo,
  GoogleAdsLogo,
  LinkedInLogo,
} from '../../components/icons/BrandLogos.js';

export type TabType = 'COPILOT' | 'ACTION_CENTER';
export type ActionStatus = 'BACKLOG' | 'IN_PROGRESS' | 'CODIR_VALIDATED' | 'COMPLETED';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: any[];
}

export const CopilotActionCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('COPILOT');


  // Copilot Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      role: 'assistant',
      content: `👋 Bonjour ! Je suis votre **AI Growth Copilot**, directement branché sur vos données financières et votre CRM.

Je peux analyser vos écarts de chiffre d'affaires, auditer le churn, rédiger vos mémos CODIR ou recommander les arbitrages budgétaires optimaux.

**Que souhaitez-vous examiner aujourd'hui ?**`,
      timestamp: '11:42',
      suggestedActions: [
        {
          title: 'Augmenter le budget WhatsApp API de +1,5M FCFA',
          impact: '+19,2 M FCFA',
          priority: 'CRITICAL',
        },
      ],
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isSending, setIsSending] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Action Center States
  const [actionsData, setActionsData] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedBriefAction, setSelectedBriefAction] = useState<any>(null);
  const [briefContent, setBriefContent] = useState<any>(null);
  const [isLoadingBrief, setIsLoadingBrief] = useState(false);
  const [copiedSection, setCopiedSection] = useState<number | null>(null);

  // Quick Prompt Templates
  const quickPrompts = [
    { label: '🔍 Analyser l’écart de 4,5M FCFA', query: 'Analyse en détail l’écart de 4,5M FCFA du mois en cours et identifie les causes racines.' },
    { label: '🏛️ Rédiger la note d’arbitrage CODIR', query: 'Rédige la note d’arbitrage budgétaire pour le CODIR pour sécuriser l’objectif de 170M FCFA.' },
    { label: '⚠️ Auditer les comptes à risque de Churn', query: 'Identifie les comptes en risque de churn et propose un plan de sauvetage immédiat.' },
    { label: '💬 Comment optimiser WhatsApp Business ?', query: 'Comment exploiter au maximum le ROAS de 14.6x de WhatsApp Business API ?' },
  ];

  // Fetch Action Center Data
  const fetchActions = async () => {
    try {
      const response = await apiClient.get('/copilot/actions');
      setActionsData(response.data.data);
    } catch (err) {
      console.error('Erreur chargement actions :', err);
    }
  };

  useEffect(() => {
    fetchActions();
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle Send Message
  const handleSendMessage = async (promptToSend?: string) => {
    const text = promptToSend || inputPrompt;
    if (!text.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsSending(true);

    try {
      const response = await apiClient.post('/copilot/chat', {
        message: text,
        history: messages.map((m) => ({ role: m.role, content: m.content })),
      });

      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        content: response.data.data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: response.data.data.suggestedActions,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Erreur Copilot :', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: 'Désolé, une erreur est survenue lors de la communication avec l’IA. Veuillez réessayer.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSending(false);
    }
  };

  // Move action to another column
  const handleMoveStatus = async (actionId: string, newStatus: ActionStatus) => {
    try {
      await apiClient.patch(`/copilot/actions/${actionId}/status`, { status: newStatus });
      setActionsData((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          actions: prev.actions.map((act: any) =>
            act.id === actionId ? { ...act, status: newStatus } : act
          ),
        };
      });
    } catch (err) {
      console.error('Erreur changement statut :', err);
    }
  };

  // Open Brief Modal
  const handleOpenBrief = async (action: any) => {
    setSelectedBriefAction(action);
    setIsLoadingBrief(true);
    try {
      const res = await apiClient.post(`/copilot/actions/${action.id}/generate-brief`);
      setBriefContent(res.data.data);
    } catch (err) {
      console.error('Erreur génération brief :', err);
    } finally {
      setIsLoadingBrief(false);
    }
  };

  // Render Channel Logo Helper
  const renderChannelIcon = (channelKey: string) => {
    switch (channelKey) {
      case 'whatsapp':
        return <WhatsAppLogo size={20} />;
      case 'meta_ads':
        return <MetaLogo size={20} />;
      case 'google_ads':
        return <GoogleAdsLogo size={20} />;
      case 'brevo':
        return <BrevoLogo size={20} />;
      case 'sage_erp':
        return <SageLogo size={20} />;
      default:
        return <Building className="w-5 h-5 text-primary" />;
    }
  };

  const filteredActions = (actionsData?.actions || []).filter((a: any) =>
    selectedCategory === 'ALL' ? true : a.category === selectedCategory
  );

  const columns: { id: ActionStatus; title: string; badge: string; color: string }[] = [
    { id: 'BACKLOG', title: '📋 À Déclencher (Backlog)', badge: 'Prioritaire', color: 'border-[#E8E8EC]' },
    { id: 'IN_PROGRESS', title: '⚡ En Cours d’Exécution', badge: 'Actif', color: 'border-primary/40' },
    { id: 'CODIR_VALIDATED', title: '🏛️ Validé CODIR', badge: 'Approuvé', color: 'border-secondary/40' },
    { id: 'COMPLETED', title: '🎯 Terminé & Mesuré', badge: 'Clôturé', color: 'border-semantic-success/40' },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* 1. Header with Tab Switcher */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-secondary-container/20 border border-[#E8E8EC] p-6 sm:p-8 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20970B]/10 text-[#20970B] text-xs font-bold uppercase tracking-wider mb-2 font-mono border border-secondary/30">
              <Sparkles className="w-3.5 h-3.5 text-secondary" />
              Prescription Stratégique & Orchestration des Plans d’Action
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight">
              AI Growth & Action
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6B6B] mt-1 max-w-2xl font-medium">
              Transformez les diagnostics prédictifs en décisions concrètes : dialoguez avec l'IA et orchestrez vos plans d'action avec mesure de l'impact en FCFA.
            </p>
          </div>

          {/* Unified Tab Switcher */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] shadow-sm shrink-0">
            <button
              onClick={() => setActiveTab('COPILOT')}
              className={`flex items-center gap-2 px-4 py-2 rounded-[8px] text-xs font-bold font-mono transition-all ${
                activeTab === 'COPILOT'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-white'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>AI Growth Copilot</span>
            </button>
            <button
              onClick={() => setActiveTab('ACTION_CENTER')}
              className={`flex items-center gap-2 px-4 py-2 rounded-[8px] text-xs font-bold font-mono transition-all ${
                activeTab === 'ACTION_CENTER'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Action Center (Kanban)</span>
              {actionsData?.summary?.totalActions && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-[#20970B]/10 text-[#20970B]">
                  {actionsData.summary.totalActions}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Action Center KPI Summary (Visible on both tabs) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-surface-container-highest/60 text-xs font-mono">
          <div className="p-2.5 rounded-[8px] bg-surface-lowest border border-[#E8E8EC]/50">
            <div className="text-[10px] text-[#6B6B6B] uppercase">Impact CA Total Estimé</div>
            <div className="text-base font-black text-secondary mt-0.5">
              {actionsData?.summary?.totalPotentialImpactFormatted || '+123,3 M FCFA'}
            </div>
          </div>
          <div className="p-2.5 rounded-[8px] bg-surface-lowest border border-[#E8E8EC]/50">
            <div className="text-[10px] text-[#6B6B6B] uppercase">Actions en Cours</div>
            <div className="text-base font-black text-primary mt-0.5">
              {actionsData?.summary?.inProgressCount || 2} chantiers actifs
            </div>
          </div>
          <div className="p-2.5 rounded-[8px] bg-surface-lowest border border-[#E8E8EC]/50">
            <div className="text-[10px] text-[#6B6B6B] uppercase">Validées en CODIR</div>
            <div className="text-base font-black text-[#0A0A0A] mt-0.5">
              {actionsData?.summary?.codirValidatedCount || 1} arbitrages
            </div>
          </div>
          <div className="p-2.5 rounded-[8px] bg-surface-lowest border border-[#E8E8EC]/50">
            <div className="text-[10px] text-[#6B6B6B] uppercase">Boucle de Rétroaction</div>
            <div className="text-base font-black text-semantic-success mt-0.5">
              100% Mesuré Sage ERP
            </div>
          </div>
        </div>
      </div>

      {/* 2. TAB 1: AI Growth Copilot (Conversational Advisor) */}
      {activeTab === 'COPILOT' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chat Flow (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            {/* Chat Box */}
            <Card variant="glass" padding="none" className="bg-white/95 shadow-sm rounded-3xl overflow-hidden flex flex-col h-[560px]">
              {/* Chat Header */}
              <div className="p-4 border-b border-surface-container-highest bg-white/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[12px] bg-[#20970B]/10 text-secondary flex items-center justify-center font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0A0A0A]">AI Growth Copilot</h3>
                    <p className="text-[11px] text-[#6B6B6B] font-mono">
                      Connecté à Sage ERP, HubSpot CRM, Google & Meta Ads
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
                  <span className="text-[11px] font-mono text-[#6B6B6B]">Prêt</span>
                </div>
              </div>

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-[8px] bg-[#20970B]/10 text-secondary flex items-center justify-center shrink-0 mt-1 shadow-sm">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-2xl rounded-[12px] p-4 text-xs space-y-3 shadow-sm ${
                        msg.role === 'user'
                          ? 'bg-primary text-white font-medium'
                          : 'bg-surface-lowest border border-[#E8E8EC]/70 text-[#0A0A0A]'
                      }`}
                    >
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                      </div>

                      {/* Suggested Action Cards Embedded in Assistant Response */}
                      {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                        <div className="pt-2 border-t border-surface-container-highest space-y-2">
                          <div className="text-[10px] font-mono font-bold uppercase text-[#6B6B6B]">
                            Actions Prescrites par l'IA :
                          </div>
                          {msg.suggestedActions.map((act: any, i: number) => (
                            <div
                              key={i}
                              className="p-2.5 rounded-[8px] bg-white border border-[#E8E8EC]/50 flex items-center justify-between gap-3 text-xs"
                            >
                              <div>
                                <span className="font-bold text-[#0A0A0A]">{act.title}</span>
                                <div className="text-[10px] font-mono text-secondary font-bold">
                                  Impact : {act.impact}
                                </div>
                              </div>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setActiveTab('ACTION_CENTER')}
                              >
                                Ouvrir dans le Kanban →
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        className={`text-[9px] font-mono text-right ${
                          msg.role === 'user' ? 'text-white/80' : 'text-[#6B6B6B]'
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>

                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-[8px] bg-primary/8 text-primary flex items-center justify-center shrink-0 mt-1 shadow-sm font-bold text-xs">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-4 border-t border-surface-container-highest bg-surface-lowest">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputPrompt}
                    onChange={(e) => setInputPrompt(e.target.value)}
                    placeholder="Posez une question stratégique (ex: Analyse l’écart de 4,5M FCFA, Rédige le mémo CODIR...)"
                    className="flex-1 bg-white border border-[#E8E8EC] rounded-[12px] px-4 py-3 text-xs text-[#0A0A0A] placeholder:text-[#6B6B6B] focus:outline-none focus:border-primary font-medium"
                    disabled={isSending}
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={!inputPrompt.trim() || isSending}
                    isLoading={isSending}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    Envoyer
                  </Button>
                </form>
              </div>
            </Card>
          </div>

          {/* Quick Prompts & Strategic Recommendations (1 col) */}
          <div className="space-y-4">
            <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0A0A0A]">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Suggestions Exécutives 1-Clic</span>
              </div>
              <p className="text-[11px] text-[#6B6B6B]">
                Cliquez pour exécuter instantanément une requête d'analyse approfondie :
              </p>

              <div className="space-y-2 pt-1">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p.query)}
                    className="w-full text-left p-3 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] hover:border-primary hover:bg-white transition-all text-xs font-bold text-[#0A0A0A] shadow-sm flex items-center justify-between group"
                  >
                    <span>{p.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#6B6B6B] group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </Card>

            <Card variant="glass" padding="lg" className="bg-white/95 shadow-sm space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-xs uppercase font-mono text-secondary">
                <Target className="w-4 h-4" />
                <span>Objectif de Clôture Q3</span>
              </div>
              <div className="text-xl font-black text-[#0A0A0A] font-mono">
                170,0 M FCFA
              </div>
              <div className="w-full h-2 bg-[#F0F0F2] rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: '84%' }} />
              </div>
              <div className="text-[11px] font-mono text-[#6B6B6B] flex justify-between">
                <span>84% Réalisé</span>
                <span className="font-bold text-secondary">Forecast : 185,0 M</span>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* 3. TAB 2: Action Center (Kanban Execution Board) */}
      {activeTab === 'ACTION_CENTER' && (
        <div className="space-y-5">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-[12px] bg-white/70 border border-[#E8E8EC]/50 text-xs">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" />
              <span className="font-bold font-mono uppercase text-[#6B6B6B]">Filtrer par type :</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'ALL', label: 'Toutes les actions' },
                  { id: 'ARBITRAGE_BUDGETAIRE', label: 'Arbitrage Budgétaire' },
                  { id: 'RETENTION_CHURN', label: 'Rétention & Churn' },
                  { id: 'ACQUISITION', label: 'Acquisition & ROAS' },
                  { id: 'NURTURING', label: 'Nurturing Leads' },
                  { id: 'GOUVERNANCE', label: 'Gouvernance CODIR' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded-[8px] text-xs font-mono font-bold transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-surface-lowest text-[#6B6B6B] border border-[#E8E8EC] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-[11px] font-mono text-[#6B6B6B]">
              {filteredActions.length} actions affichées
            </span>
          </div>

          {/* Kanban Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {columns.map((col) => {
              const colActions = filteredActions.filter((a: any) => a.status === col.id);

              return (
                <div
                  key={col.id}
                  className={`p-4 rounded-3xl bg-white/40 border ${col.color} space-y-4 min-h-[500px] flex flex-col`}
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest">
                    <span className="font-bold text-xs text-[#0A0A0A] font-mono">
                      {col.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-surface-lowest border border-[#E8E8EC] text-[#0A0A0A]">
                      {colActions.length}
                    </span>
                  </div>

                  {/* Column Action Cards */}
                  <div className="space-y-3.5 flex-1">
                    {colActions.map((action: any) => (
                      <div
                        key={action.id}
                        className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC]/70 hover:border-primary/50 transition-all shadow-sm space-y-3 relative group"
                      >
                        {/* Channel & Priority */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {renderChannelIcon(action.channelKey)}
                            <span className="text-[11px] font-mono font-bold text-[#6B6B6B] truncate max-w-[120px]">
                              {action.channel}
                            </span>
                          </div>

                          <Badge
                            variant={
                              action.priority === 'CRITICAL'
                                ? 'error'
                                : action.priority === 'HIGH'
                                ? 'warning'
                                : 'green'
                            }
                            size="sm"
                          >
                            {action.priority}
                          </Badge>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="font-bold text-xs text-[#0A0A0A] line-clamp-2 leading-snug">
                            {action.title}
                          </h4>
                          <p className="text-[11px] text-[#6B6B6B] mt-1 line-clamp-2 leading-relaxed">
                            {action.description}
                          </p>
                        </div>

                        {/* Impact Revenue in FCFA */}
                        <div className="p-2 rounded-[8px] bg-[#20970B]/10/30 border border-secondary/20 flex items-center justify-between text-xs font-mono">
                          <span className="text-[10px] text-[#6B6B6B] uppercase font-bold">Gain Estimé</span>
                          <span className="font-bold text-secondary text-sm">
                            {action.estimatedRevenueImpactFormatted}
                          </span>
                        </div>

                        {/* Footer: Owner, Effort & Status Buttons */}
                        <div className="pt-2 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5">
                            <div className="w-6 h-6 rounded-full bg-primary/8 text-primary font-bold text-[10px] flex items-center justify-center">
                              {action.owner?.initials || 'MK'}
                            </div>
                            <span className="text-[10px] text-[#6B6B6B] font-mono">
                              Effort : <strong>{action.effort}</strong>
                            </span>
                          </div>

                          {/* Quick Brief Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenBrief(action)}
                            leftIcon={<FileText className="w-3.5 h-3.5 text-primary" />}
                          >
                            Brief IA
                          </Button>
                        </div>

                        {/* Move Actions Switcher */}
                        <div className="pt-2 flex items-center justify-between gap-1 text-[10px] font-mono border-t border-surface-container-highest/40">
                          <span className="text-[#6B6B6B]">Déplacer :</span>
                          <div className="flex items-center gap-1">
                            {col.id !== 'BACKLOG' && (
                              <button
                                onClick={() => handleMoveStatus(action.id, 'BACKLOG')}
                                className="px-1.5 py-0.5 rounded bg-white hover:bg-[#F0F0F2] text-[#6B6B6B]"
                              >
                                ← Backlog
                              </button>
                            )}
                            {col.id === 'BACKLOG' && (
                              <button
                                onClick={() => handleMoveStatus(action.id, 'IN_PROGRESS')}
                                className="px-1.5 py-0.5 rounded bg-primary/8 text-primary font-bold hover:bg-primary hover:text-white transition-colors"
                              >
                                En Cours →
                              </button>
                            )}
                            {col.id === 'IN_PROGRESS' && (
                              <button
                                onClick={() => handleMoveStatus(action.id, 'CODIR_VALIDATED')}
                                className="px-1.5 py-0.5 rounded bg-[#20970B]/10 text-secondary font-bold hover:bg-secondary hover:text-white transition-colors"
                              >
                                CODIR →
                              </button>
                            )}
                            {col.id === 'CODIR_VALIDATED' && (
                              <button
                                onClick={() => handleMoveStatus(action.id, 'COMPLETED')}
                                className="px-1.5 py-0.5 rounded bg-semantic-success text-white font-bold"
                              >
                                Terminer ✓
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {colActions.length === 0 && (
                      <div className="p-8 text-center border-2 border-dashed border-[#E8E8EC] rounded-[12px] text-[#6B6B6B] text-xs font-mono">
                        Aucune action dans cette colonne
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Operational Brief Modal (One-Click AI Generator) */}
      <Modal
        isOpen={Boolean(selectedBriefAction)}
        onClose={() => {
          setSelectedBriefAction(null);
          setBriefContent(null);
        }}
        title="Plan d’Exécution & Brief Opérationnel IA"
        description={`Généré pour l’action : ${selectedBriefAction?.title || ''}`}
        maxWidth="lg"
      >
        <div className="space-y-5">
          {isLoadingBrief ? (
            <div className="p-12 text-center space-y-3 font-mono text-xs text-[#6B6B6B]">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto text-primary" />
              <div>Génération du brief opérationnel par l'IA en cours...</div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header meta */}
              <div className="p-4 rounded-[12px] bg-white border border-[#E8E8EC] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div>
                  <span className="text-[#6B6B6B]">Canal cible :</span>{' '}
                  <strong className="text-[#0A0A0A]">{selectedBriefAction?.channel}</strong>
                </div>
                <div>
                  <span className="text-[#6B6B6B]">Responsable :</span>{' '}
                  <strong className="text-[#0A0A0A]">{selectedBriefAction?.owner?.name}</strong>
                </div>
                <div className="text-secondary font-bold">
                  Impact : {selectedBriefAction?.estimatedRevenueImpactFormatted}
                </div>
              </div>

              {/* Sections generated */}
              <div className="space-y-3">
                {briefContent?.sections?.map((sec: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] bg-surface-lowest border border-[#E8E8EC] space-y-2 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-[#0A0A0A] font-mono">
                        {sec.title}
                      </h4>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(sec.content);
                          setCopiedSection(idx);
                          setTimeout(() => setCopiedSection(null), 2000);
                        }}
                        className="text-[10px] font-mono text-[#6B6B6B] hover:text-primary flex items-center gap-1"
                      >
                        {copiedSection === idx ? (
                          <>
                            <Check className="w-3 h-3 text-semantic-success" />
                            <span>Copié !</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copier</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-[#6B6B6B] leading-relaxed whitespace-pre-wrap">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-surface-container-highest">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSelectedBriefAction(null);
                    setBriefContent(null);
                  }}
                >
                  Fermer
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    leftIcon={<Printer className="w-4 h-4" />}
                    onClick={() => window.print()}
                  >
                    Imprimer le Brief
                  </Button>
                  <Button
                    variant="primary"
                    leftIcon={<Layers className="w-4 h-4" />}
                    onClick={() => {
                      if (selectedBriefAction) {
                        handleMoveStatus(selectedBriefAction.id, 'IN_PROGRESS');
                        navigate(
                          `/campaigns?actionId=${selectedBriefAction.id}&name=${encodeURIComponent(
                            selectedBriefAction.title
                          )}&channel=${encodeURIComponent(selectedBriefAction.channel || '')}`
                        );
                      }
                      setSelectedBriefAction(null);
                      setBriefContent(null);
                    }}
                  >
                    Lancer en Campagne →
                  </Button>
                </div>

              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
