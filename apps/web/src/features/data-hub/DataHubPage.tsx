import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Database,
  Search,
  Filter,
  UploadCloud,
  Layers,
  Sparkles,
  AlertTriangle,
  Building,
  User,
  ArrowUpRight,
  TrendingUp,
  CheckCircle,
  HelpCircle,
  Clock,
  ShieldCheck,
  RefreshCw,
  Plus,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Input } from '../../components/ui/Input.js';
import { Badge } from '../../components/ui/Badge.js';
import { apiClient } from '../../lib/api-client.js';
import { Customer360Drawer } from './components/Customer360Drawer.js';
import { CsvImportModal } from './components/CsvImportModal.js';
import { ConnectorsTab } from './components/ConnectorsTab.js';

export const DataHubPage: React.FC = () => {
  // Tabs
  const [activeTab, setActiveTab] = useState<'ACCOUNTS' | 'CONNECTORS'>('ACCOUNTS');

  // Data states
  const [metrics, setMetrics] = useState<any>(null);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [totalAccounts, setTotalAccounts] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState('ALL');
  const [churnRisk, setChurnRisk] = useState('ALL');
  const [page, setPage] = useState(1);

  // Modals & Drawer
  const [selectedDrawerAccount, setSelectedDrawerAccount] = useState<any | null>(null);
  const [isCsvModalOpen, setIsCsvModalOpen] = useState(false);

  // Fetch Data Quality metrics
  const fetchMetrics = async () => {
    try {
      const response = await apiClient.get('/data-hub/metrics');
      setMetrics(response.data.data);
    } catch (err) {
      console.error('Erreur chargement metrics Data Hub :', err);
    }
  };

  // Fetch Accounts list
  const fetchAccounts = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get('/data-hub/accounts', {
        params: { search, segment, churnRisk, page, perPage: 10 },
      });
      setAccounts(response.data.data.items);
      setTotalAccounts(response.data.data.total);
    } catch (err) {
      console.error('Erreur chargement comptes :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [search, segment, churnRisk, page]);

  return (
    <div className="space-y-6 pb-16">
      {/* 1. Header & Data Quality Bar */}
      <div className="bg-gradient-to-r from-surface-container via-surface-container-low to-secondary-container/30 border border-outline-variant p-6 sm:p-8 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-secondary text-xs font-bold uppercase tracking-wider mb-2 font-mono">
              <Database className="w-3.5 h-3.5" />
              Socle de Données Unifié & Fiches Clients 360°
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              Data Hub & Customer 360™
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl font-medium">
              Point de convergence de l'ensemble des interactions omnicanales, transactions ERP, campagnes publicitaires et scores prédictifs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<UploadCloud className="w-4 h-4" />}
              onClick={() => setIsCsvModalOpen(true)}
            >
              Importer un CSV
            </Button>
          </div>
        </div>

        {/* Data Quality Bar (Health Metrics) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-surface-container-highest/60">
          <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60">
            <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant flex items-center justify-between">
              <span>Santé des Données</span>
              <span className="w-2 h-2 rounded-full bg-semantic-success animate-pulse" />
            </div>
            <div className="text-xl font-black text-secondary font-mono mt-1">
              {metrics?.dataHealthScore || 94}%
            </div>
            <div className="text-[10px] text-on-surface-variant mt-0.5 font-mono">
              Fiabilité globale
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60">
            <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
              Taux de Complétude
            </div>
            <div className="text-xl font-black text-primary font-mono mt-1">
              {metrics?.completenessRate || 88}%
            </div>
            <div className="text-[10px] text-on-surface-variant mt-0.5 font-mono">
              Champs qualifiés
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60">
            <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
              Déduplication IA
            </div>
            <div className="text-xl font-black text-on-surface font-mono mt-1">
              {metrics?.deduplicationRate || 99.2}%
            </div>
            <div className="text-[10px] text-on-surface-variant mt-0.5 font-mono">
              Profils réconciliés
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60">
            <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
              Fiches Unifiées
            </div>
            <div className="text-xl font-black text-on-surface font-mono mt-1">
              {metrics?.totalUnifiedProfiles || 1240}
            </div>
            <div className="text-[10px] text-on-surface-variant mt-0.5 font-mono">
              Comptes & Contacts
            </div>
          </div>
        </div>
      </div>

      {/* 2. Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-surface-container-highest pb-2">
        <button
          onClick={() => setActiveTab('ACCOUNTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'ACCOUNTS'
              ? 'bg-primary text-white shadow-sm'
              : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
          }`}
        >
          <Building className="w-3.5 h-3.5" />
          <span>Comptes & Contacts Unifiés ({totalAccounts})</span>
        </button>

        <button
          onClick={() => setActiveTab('CONNECTORS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'CONNECTORS'
              ? 'bg-primary text-white shadow-sm'
              : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Connecteurs & Sources Ingestion</span>
        </button>
      </div>

      {/* 3. Tab Content */}
      {activeTab === 'CONNECTORS' ? (
        <ConnectorsTab />
      ) : (
        <div className="space-y-4">
          {/* Filters Bar */}
          <Card variant="glass" padding="md" className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/95">
            <div className="w-full sm:w-80">
              <Input
                placeholder="Rechercher entreprise, contact, email, pays..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-bold font-mono uppercase">
                <Filter className="w-3.5 h-3.5 text-primary" />
                Filtres :
              </div>

              <select
                value={segment}
                onChange={(e) => {
                  setSegment(e.target.value);
                  setPage(1);
                }}
                className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-primary"
              >
                <option value="ALL">Tous les segments</option>
                <option value="GRANDS_COMPTES">Grands Comptes</option>
                <option value="ETI">ETI & Entreprises</option>
                <option value="SCALE_UP">Scale-up & Fintech</option>
              </select>

              <select
                value={churnRisk}
                onChange={(e) => {
                  setChurnRisk(e.target.value);
                  setPage(1);
                }}
                className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-primary"
              >
                <option value="ALL">Tous les risques de Churn</option>
                <option value="LOW">Risque Faible</option>
                <option value="MEDIUM">Risque Moyen</option>
                <option value="HIGH">Risque Élevé (Alerte)</option>
              </select>
            </div>
          </Card>

          {/* Unified Accounts Table */}
          <Card variant="glass" padding="none" className="overflow-hidden bg-white/95 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-surface-container-highest bg-surface-container/60 text-[11px] font-mono font-bold uppercase tracking-wider text-on-surface-variant">
                    <th className="py-3.5 px-4">Compte / Entreprise</th>
                    <th className="py-3.5 px-4">Contact Décisionnaire</th>
                    <th className="py-3.5 px-4">Potentiel Revenu</th>
                    <th className="py-3.5 px-4">Risque Churn</th>
                    <th className="py-3.5 px-4">Next Best Action (IA)</th>
                    <th className="py-3.5 px-4 text-right">CA Encaissé (LTV)</th>
                    <th className="py-3.5 px-4 text-center">Aperçu 360°</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-highest/60 text-xs">
                  {isLoading ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-on-surface-variant font-mono text-xs">
                        Chargement des fiches clients 360°...
                      </td>
                    </tr>
                  ) : accounts.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-on-surface-variant font-mono text-xs">
                        Aucun profil client ne correspond aux filtres sélectionnés.
                      </td>
                    </tr>
                  ) : (
                    accounts.map((acc) => (
                      <tr
                        key={acc.id}
                        onClick={() => setSelectedDrawerAccount(acc)}
                        className="hover:bg-surface-container/50 transition-colors cursor-pointer group"
                      >
                        {/* Company */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-primary-fixed text-primary font-extrabold flex items-center justify-center text-xs shrink-0 font-mono">
                              {acc.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-on-surface text-sm group-hover:text-primary transition-colors">
                                {acc.name}
                              </div>
                              <div className="text-[11px] text-on-surface-variant font-medium">
                                {acc.sector} • {acc.country}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Primary Contact */}
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-on-surface">
                            {acc.primaryContact.name}
                          </div>
                          <div className="text-[11px] text-on-surface-variant font-mono">
                            {acc.primaryContact.email}
                          </div>
                        </td>

                        {/* Revenue Potential Score */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-mono font-bold text-primary text-xs">
                              {acc.revenuePotentialScore}
                            </div>
                            <div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                style={{ width: `${acc.revenuePotentialScore}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Churn Risk */}
                        <td className="py-3.5 px-4">
                          {acc.churnRisk === 'LOW' && (
                            <Badge variant="success" size="sm">
                              Faible
                            </Badge>
                          )}
                          {acc.churnRisk === 'MEDIUM' && (
                            <Badge variant="neutral" size="sm">
                              Moyen
                            </Badge>
                          )}
                          {acc.churnRisk === 'HIGH' && (
                            <Badge variant="error" size="sm">
                              Alerte Churn
                            </Badge>
                          )}
                        </td>

                        {/* Next Best Action */}
                        <td className="py-3.5 px-4 max-w-xs truncate">
                          <span className="text-[11px] text-on-surface font-medium truncate block">
                            {acc.nextBestAction}
                          </span>
                        </td>

                        {/* LTV */}
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-on-surface">
                          {(acc.ltvAmount / 1000000).toFixed(1)} M FCFA
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedDrawerAccount(acc);
                              }}
                              className="p-1.5 rounded-lg hover:bg-primary-fixed text-primary transition-colors text-xs font-bold font-mono"
                              title="Aperçu rapide"
                            >
                              360°
                            </button>

                            <Link
                              to={`/data-hub/customers/${acc.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 rounded-lg hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors"
                              title="Ouvrir la fiche complète"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Slide-in Customer 360 Drawer */}
      <Customer360Drawer
        account={selectedDrawerAccount}
        onClose={() => setSelectedDrawerAccount(null)}
      />

      {/* CSV Ingestion Modal */}
      <CsvImportModal
        isOpen={isCsvModalOpen}
        onClose={() => setIsCsvModalOpen(false)}
        onSuccess={() => {
          fetchMetrics();
          fetchAccounts();
        }}
      />
    </div>
  );
};
