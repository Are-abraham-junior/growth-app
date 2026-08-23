import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Layers,
  Plus,
  Search,
  Filter,
  RefreshCw,
  Sparkles,
  ArrowDownUp,
  Download,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { campaignsApi } from './api/campaigns.api.js';
import {
  CampaignDTO,
  CampaignKpisDTO,
  CampaignAlertDTO,
  CampaignDetailDTO,
  CreateCampaignInput,
  CampaignStatus,
  CampaignObjective,
  ChannelType,
} from './types/campaign.types.js';
import { CampaignKpiCards } from './components/CampaignKpiCards.js';
import { CampaignAlertsBanner } from './components/CampaignAlertsBanner.js';
import { CampaignTable } from './components/CampaignTable.js';
import { CampaignDetailDrawer } from './components/CampaignDetailDrawer.js';
import { CreateCampaignModal } from './components/CreateCampaignModal.js';

export const GrowthCampaignManagerPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State
  const [campaigns, setCampaigns] = useState<CampaignDTO[]>([]);
  const [kpis, setKpis] = useState<CampaignKpisDTO | null>(null);
  const [alerts, setAlerts] = useState<CampaignAlertDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedObjective, setSelectedObjective] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'roas' | 'revenue' | 'budget' | 'spent' | 'date'>('roas');

  // Modals & Drawers
  const [selectedCampaignDetail, setSelectedCampaignDetail] = useState<CampaignDetailDTO | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<CampaignDTO | null>(null);
  const [initialCreateData, setInitialCreateData] = useState<Partial<CreateCampaignInput> | null>(null);

  // Toast / notification
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  // Initial Fetch
  const fetchData = async () => {
    try {
      setLoading(true);
      const [campaignsData, kpisData, alertsData] = await Promise.all([
        campaignsApi.getCampaigns(),
        campaignsApi.getKpis(),
        campaignsApi.getAlerts(),
      ]);
      setCampaigns(campaignsData);
      setKpis(kpisData);
      setAlerts(alertsData);
    } catch (err) {
      console.error('Failed to load campaigns data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle URL pre-fill from Action Center
  useEffect(() => {
    const actionId = searchParams.get('actionId');
    const prefillName = searchParams.get('name');
    const prefillChannel = searchParams.get('channel') as ChannelType;
    const prefillBudget = searchParams.get('budget');

    if (actionId || prefillName) {
      setInitialCreateData({
        name: prefillName ? decodeURIComponent(prefillName) : 'Campagne issue de l’Action Center',
        budget: prefillBudget ? Number(prefillBudget) : 2000000,
        channelTypes: prefillChannel ? [prefillChannel] : [ChannelType.WHATSAPP],
        fromActionId: actionId || undefined,
      });
      setIsCreateModalOpen(true);
      // Clean query params
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // Handle Actions
  const handleSelectCampaign = async (campaign: CampaignDTO) => {
    try {
      const detail = await campaignsApi.getCampaignById(campaign.id);
      setSelectedCampaignDetail(detail);
      setIsDetailOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (campaign: CampaignDTO) => {
    const newStatus =
      campaign.status === CampaignStatus.ACTIVE ? CampaignStatus.PAUSED : CampaignStatus.ACTIVE;
    try {
      await campaignsApi.updateCampaignStatus(campaign.id, newStatus);
      setCampaigns((prev) =>
        prev.map((c) => (c.id === campaign.id ? { ...c, status: newStatus } : c))
      );
      if (selectedCampaignDetail && selectedCampaignDetail.id === campaign.id) {
        setSelectedCampaignDetail((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
      showToast(
        `Campagne « ${campaign.name} » ${newStatus === CampaignStatus.ACTIVE ? 'activée' : 'mise en pause'}`
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateOrUpdate = async (input: CreateCampaignInput) => {
    if (editingCampaign) {
      await campaignsApi.updateCampaign(editingCampaign.id, input);
      showToast(`Campagne « ${input.name} » mise à jour avec succès`);
    } else {
      await campaignsApi.createCampaign(input);
      showToast(`Campagne « ${input.name} » créée et activée avec succès`);
    }
    setEditingCampaign(null);
    setInitialCreateData(null);
    await fetchData();
  };

  const handleDeleteCampaign = async (id: string) => {
    try {
      await campaignsApi.deleteCampaign(id);
      setCampaigns((prev) => prev.filter((c) => c.id !== id));
      if (selectedCampaignDetail && selectedCampaignDetail.id === id) {
        setIsDetailOpen(false);
      }
      showToast('Campagne supprimée');
    } catch (err) {
      console.error(err);
    }
  };

  const handleApplyAlert = (alert: CampaignAlertDTO) => {
    setInitialCreateData({
      name: `Optimisation : ${alert.campaignName}`,
      channelTypes: [alert.channelType],
      budget: 1500000,
      tags: ['Optimisation IA', 'Arbitrage Budgétaire'],
    });
    setIsCreateModalOpen(true);
  };

  // Filtered campaigns
  const filteredCampaigns = useMemo(() => {
    let result = [...campaigns];

    if (selectedChannel !== 'ALL') {
      result = result.filter((c) =>
        c.channels.some((ch) => ch.type.toLowerCase() === selectedChannel.toLowerCase())
      );
    }

    if (selectedStatus !== 'ALL') {
      result = result.filter((c) => c.status === selectedStatus);
    }

    if (selectedObjective !== 'ALL') {
      result = result.filter((c) => c.objective === selectedObjective);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.owner?.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'roas':
          return b.metrics.roas - a.metrics.roas;
        case 'revenue':
          return b.metrics.attributedRevenue - a.metrics.attributedRevenue;
        case 'budget':
          return b.budget - a.budget;
        case 'spent':
          return b.budgetSpent - a.budgetSpent;
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [campaigns, selectedChannel, selectedStatus, selectedObjective, searchQuery, sortBy]);

  return (
    <div className="py-12 px-6 lg:px-12 space-y-10 max-w-[1600px] mx-auto min-h-[100dvh]">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-primary/40 shadow-2xl rounded-[12px] p-4 flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-200">
          <div className="w-8 h-8 rounded-[8px] bg-primary/20 text-primary flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#0A0A0A]">{notification.message}</div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[12px] bg-primary/10 flex items-center justify-center text-primary shadow-glow-primary ring-1 ring-primary/20">
              <Layers className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-[#0A0A0A] tracking-tight">
              Growth Campaign Manager
            </h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1 max-w-2xl leading-relaxed">
            Orchestrez vos campagnes omnicanales (Meta, Google, WhatsApp, Brevo, Salons) et pilotez en temps réel le budget alloué, le CAC et le chiffre d'affaires attribué en FCFA.
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setRefreshing(true);
              fetchData();
            }}
            title="Rafraîchir les métriques"
            className="p-2.5 rounded-[8px] bg-white hover:bg-[#F0F0F2] border border-[#E8E8EC] text-[#6B6B6B] hover:text-[#0A0A0A] transition-all active:scale-[0.97]"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-primary' : ''}`} />
          </button>

          <button
            onClick={() => {
              setEditingCampaign(null);
              setInitialCreateData(null);
              setIsCreateModalOpen(true);
            }}
            className="px-4 py-2.5 bg-primary hover:bg-primary/90 text-white font-bold text-xs rounded-[8px] shadow-btn-glow transition-all active:scale-[0.97] flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Nouvelle Campagne</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Strip */}
      {kpis && (
        <CampaignKpiCards
          kpis={kpis}
          selectedChannel={selectedChannel}
          onSelectChannel={(ch) => setSelectedChannel(ch)}
        />
      )}

      {/* AI Real-Time Optimization Alerts */}
      {alerts.length > 0 && (
        <CampaignAlertsBanner alerts={alerts} onApplyAction={handleApplyAlert} />
      )}

      {/* Filter & Search Bar */}
      <div className="bg-white/80 border border-[#E8E8EC] rounded-[12px] p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher une campagne, un tag, un responsable..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] pl-9 pr-4 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Filters and Sorting */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-medium"
          >
            <option value="ALL">Tous les Statuts</option>
            <option value={CampaignStatus.ACTIVE}>Actives</option>
            <option value={CampaignStatus.PAUSED}>En Pause</option>
            <option value={CampaignStatus.COMPLETED}>Terminées</option>
            <option value={CampaignStatus.DRAFT}>Brouillons</option>
          </select>

          {/* Objective Filter */}
          <select
            value={selectedObjective}
            onChange={(e) => setSelectedObjective(e.target.value)}
            className="bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-medium"
          >
            <option value="ALL">Tous les Objectifs</option>
            <option value={CampaignObjective.REVENUE}>Revenu</option>
            <option value={CampaignObjective.PIPELINE}>Pipeline</option>
            <option value={CampaignObjective.LEADS}>Leads (MQL)</option>
            <option value={CampaignObjective.CONVERSION}>Conversion</option>
            <option value={CampaignObjective.RETENTION}>Rétention</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-medium"
          >
            <option value="roas">Trier par : ROAS Réel</option>
            <option value="revenue">Trier par : Revenu Attribué</option>
            <option value="budget">Trier par : Budget Total</option>
            <option value="spent">Trier par : Dépenses Réelles</option>
            <option value="date">Trier par : Date de Création</option>
          </select>
        </div>
      </div>

      {/* Main Campaign Data Table */}
      <CampaignTable
        campaigns={filteredCampaigns}
        onSelectCampaign={handleSelectCampaign}
        onToggleStatus={handleToggleStatus}
        onEditCampaign={(c) => {
          setEditingCampaign(c);
          setIsCreateModalOpen(true);
        }}
        onDeleteCampaign={handleDeleteCampaign}
      />

      {/* Lateral Detail Drawer */}
      <CampaignDetailDrawer
        campaign={selectedCampaignDetail}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onToggleStatus={handleToggleStatus}
      />

      {/* Create / Edit Campaign Modal */}
      <CreateCampaignModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingCampaign(null);
          setInitialCreateData(null);
        }}
        onSubmit={handleCreateOrUpdate}
        editCampaign={editingCampaign}
        initialData={initialCreateData}
      />
    </div>
  );
};
