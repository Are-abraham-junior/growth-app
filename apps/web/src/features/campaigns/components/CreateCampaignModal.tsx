import React, { useState, useEffect } from 'react';
import {
  X,
  Layers,
  Sparkles,
  DollarSign,
  Target,
  Calendar,
  Users,
  CheckCircle2,
} from 'lucide-react';
import {
  CampaignType,
  CampaignStatus,
  CampaignObjective,
  ChannelType,
  CreateCampaignInput,
  CampaignDTO,
} from '../types/campaign.types.js';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateCampaignInput) => Promise<void>;
  editCampaign?: CampaignDTO | null;
  initialData?: Partial<CreateCampaignInput> | null;
}

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editCampaign,
  initialData,
}) => {
  const [formData, setFormData] = useState<CreateCampaignInput>({
    name: '',
    type: CampaignType.PAID_SOCIAL,
    objective: CampaignObjective.REVENUE,
    status: CampaignStatus.ACTIVE,
    budget: 2000000,
    currency: 'XOF',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    targetRevenue: 10000000,
    targetLeads: 150,
    targetConversions: 15,
    channelTypes: [ChannelType.META_ADS],
    owner: 'Awa Diallo (Growth Lead)',
    tags: ['Q3 2026', 'Growth'],
    fromActionId: undefined,
  });

  const [loading, setLoading] = useState(false);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (editCampaign) {
      setFormData({
        name: editCampaign.name,
        type: editCampaign.type,
        objective: editCampaign.objective,
        status: editCampaign.status,
        budget: editCampaign.budget,
        currency: editCampaign.currency,
        startDate: editCampaign.startDate ? editCampaign.startDate.split('T')[0] : '',
        endDate: editCampaign.endDate ? editCampaign.endDate.split('T')[0] : '',
        targetRevenue: editCampaign.targetRevenue || editCampaign.budget * 5,
        targetLeads: editCampaign.targetLeads || 100,
        targetConversions: editCampaign.targetConversions || 10,
        channelTypes: editCampaign.channels.map((c) => c.type),
        owner: editCampaign.owner || '',
        tags: editCampaign.tags || [],
      });
    } else if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [editCampaign, initialData]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
  };

  const handleChannelToggle = (channel: ChannelType) => {
    setFormData((prev) => {
      const exists = prev.channelTypes.includes(channel);
      let updated: ChannelType[];
      if (exists) {
        if (prev.channelTypes.length === 1) return prev; // keep at least one
        updated = prev.channelTypes.filter((c) => c !== channel);
      } else {
        updated = [...prev.channelTypes, channel];
      }
      return { ...prev, channelTypes: updated };
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white border border-[#E8E8EC] rounded-[12px] shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-[#E8E8EC] flex items-center justify-between bg-white-high/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[8px] bg-primary/20 flex items-center justify-center text-primary">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0A0A0A]">
                {editCampaign ? 'Modifier la Campagne' : 'Lancer une Nouvelle Campagne Omnicanale'}
              </h2>
              <p className="text-xs text-[#6B6B6B]">
                Paramétrez vos objectifs de rentabilité, vos canaux et vos enveloppes budgétaires
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F0F0F2] rounded-[8px] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Nom de campagne */}
          <div>
            <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
              Nom de la Campagne *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Campagne Lead Gen WhatsApp Direct — B2B"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary transition-colors font-medium"
            />
          </div>

          {/* Sélection des Canaux */}
          <div>
            <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
              Canaux de Diffusion * (Sélection multiple possible)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { type: ChannelType.META_ADS, label: 'Meta Ads (FB/IG)' },
                { type: ChannelType.GOOGLE_ADS, label: 'Google Ads Search' },
                { type: ChannelType.LINKEDIN_ADS, label: 'LinkedIn Ads' },
                { type: ChannelType.WHATSAPP, label: 'WhatsApp API' },
                { type: ChannelType.EMAIL, label: 'Brevo Emailing' },
                { type: ChannelType.EVENTS, label: 'Événements & Salons' },
              ].map((ch) => {
                const active = formData.channelTypes.includes(ch.type);
                return (
                  <button
                    key={ch.type}
                    type="button"
                    onClick={() => handleChannelToggle(ch.type)}
                    className={`px-3 py-2 rounded-[8px] text-xs font-bold transition-all text-left flex items-center justify-between border active:scale-[0.97] ${
                      active
                        ? 'bg-primary/20 border-primary text-primary shadow-sm'
                        : 'bg-[#F0F0F2]/60 border-[#E8E8EC]/50 text-[#6B6B6B] hover:bg-[#F0F0F2]'
                    }`}
                  >
                    <span>{ch.label}</span>
                    {active && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Objectif & Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Objectif Métier Principal
              </label>
              <select
                value={formData.objective}
                onChange={(e) => setFormData({ ...formData, objective: e.target.value as CampaignObjective })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary transition-colors font-medium"
              >
                <option value={CampaignObjective.REVENUE}>Génération de Chiffre d’Affaires (Revenu)</option>
                <option value={CampaignObjective.PIPELINE}>Accélération du Pipeline Commercial</option>
                <option value={CampaignObjective.LEADS}>Volume de Leads Qualifiés (MQL)</option>
                <option value={CampaignObjective.CONVERSION}>Conversion & Closing</option>
                <option value={CampaignObjective.RETENTION}>Rétention & Réactivation Comptes</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Format de Campagne
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as CampaignType })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary transition-colors font-medium"
              >
                <option value={CampaignType.PAID_SOCIAL}>Paid Social (Meta / LinkedIn)</option>
                <option value={CampaignType.PAID_SEARCH}>Paid Search (Google Ads)</option>
                <option value={CampaignType.WHATSAPP}>WhatsApp Direct Marketing</option>
                <option value={CampaignType.EMAIL}>Email Marketing (Brevo)</option>
                <option value={CampaignType.EVENT}>Événementiel & Salons</option>
                <option value={CampaignType.MULTI_CHANNEL}>Multi-Canal Intégré</option>
              </select>
            </div>
          </div>

          {/* Budget & Cibles Financières */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Budget Alloué (FCFA) *
              </label>
              <input
                type="number"
                required
                min="50000"
                step="50000"
                value={formData.budget}
                onChange={(e) => {
                  const b = Number(e.target.value);
                  setFormData({ ...formData, budget: b, targetRevenue: b * 5 });
                }}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Objectif Revenu Attribué (FCFA)
              </label>
              <input
                type="number"
                value={formData.targetRevenue || ''}
                onChange={(e) => setFormData({ ...formData, targetRevenue: Number(e.target.value) })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-emerald-700 focus:outline-none focus:border-primary font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Objectif Leads (MQLs)
              </label>
              <input
                type="number"
                value={formData.targetLeads || ''}
                onChange={(e) => setFormData({ ...formData, targetLeads: Number(e.target.value) })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-mono font-bold"
              />
            </div>
          </div>

          {/* Dates & Responsable */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Date de Début
              </label>
              <input
                type="date"
                value={formData.startDate || ''}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Date de Fin (Optionnel)
              </label>
              <input
                type="date"
                value={formData.endDate || ''}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
                Porteur de la Campagne
              </label>
              <input
                type="text"
                value={formData.owner || ''}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                placeholder="Ex: Awa Diallo"
                className="w-full bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold text-[#0A0A0A] mb-1.5">
              Tags & Segments Cibles
            </label>
            <div className="flex items-center gap-2 mb-2">
              <input
                type="text"
                placeholder="Ajouter un tag (ex: WhatsApp B2B, Côte d'Ivoire)..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                className="flex-1 bg-[#F0F0F2] border border-[#E8E8EC] rounded-[8px] px-3 py-2 text-xs text-[#0A0A0A] focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3 py-2 bg-[#F0F0F2] hover:bg-white border border-[#E8E8EC] text-xs font-bold rounded-[8px] text-[#0A0A0A] active:scale-[0.97]"
              >
                Ajouter
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] bg-[#F0F0F2] px-2.5 py-1 rounded-lg text-[#0A0A0A] flex items-center gap-1 border border-[#E8E8EC] font-mono"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-semantic-error ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#E8E8EC] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-[8px] text-xs font-bold text-[#6B6B6B] hover:bg-[#F0F0F2] transition-colors active:scale-[0.97]"
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-[8px] text-xs font-bold bg-primary hover:bg-primary/90 text-white shadow-btn-glow transition-all active:scale-[0.97] flex items-center gap-2"
            >
              {loading ? (
                <span>Enregistrement en cours...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{editCampaign ? 'Mettre à Jour' : 'Déclencher la Campagne'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
