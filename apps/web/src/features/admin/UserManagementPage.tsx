import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Edit2,
  Power,
  ShieldCheck,
  Check,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Input } from '../../components/ui/Input.js';
import { RoleBadge, StatusBadge } from '../../components/ui/Badge.js';
import { Avatar } from '../../components/ui/Avatar.js';
import { Modal } from '../../components/ui/Modal.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';
import { UserRole, UserStatus, UserSummaryDto } from '@yadec/shared';

export const UserManagementPage: React.FC = () => {
  const currentUser = useAuthStore((state) => state.user);

  const [users, setUsers] = useState<UserSummaryDto[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserSummaryDto | null>(null);

  // Create Form State
  const [createForm, setCreateForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: UserRole.CMO,
  });

  // Edit Form State
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: UserRole.ANALYST,
    status: UserStatus.ACTIVE,
  });

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params: any = { page, perPage: 15 };
      if (search.trim()) params.search = search.trim();
      if (selectedRole) params.role = selectedRole;
      if (selectedStatus) params.status = selectedStatus;

      const response = await apiClient.get('/users', { params });
      setUsers(response.data.data);
      setTotal(response.data.meta.total);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Erreur lors du chargement des utilisateurs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, selectedRole, selectedStatus]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchUsers();
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await apiClient.post('/users', createForm);
      setIsCreateModalOpen(false);
      setCreateForm({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: UserRole.CMO,
      });
      setSuccessMessage('Utilisateur créé avec succès !');
      setTimeout(() => setSuccessMessage(null), 4000);
      fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Erreur lors de la création');
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    setError(null);
    try {
      await apiClient.patch(`/users/${selectedUser.id}`, editForm);
      setIsEditModalOpen(false);
      setSelectedUser(null);
      setSuccessMessage('Informations utilisateur mises à jour !');
      setTimeout(() => setSuccessMessage(null), 4000);
      fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Erreur lors de la modification');
    }
  };

  const handleToggleStatus = async (userToToggle: UserSummaryDto) => {
    if (userToToggle.id === currentUser?.id) {
      setError('Vous ne pouvez pas désactiver votre propre compte');
      return;
    }

    try {
      await apiClient.patch(`/users/${userToToggle.id}/toggle-status`);
      setSuccessMessage(
        `Le compte de ${userToToggle.firstName} a été ${
          userToToggle.status === UserStatus.ACTIVE ? 'désactivé' : 'réactivé'
        }`
      );
      setTimeout(() => setSuccessMessage(null), 4000);
      fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Action impossible');
    }
  };

  const openEditModal = (u: UserSummaryDto) => {
    setSelectedUser(u);
    setEditForm({
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      role: u.role,
      status: u.status,
    });
    setIsEditModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider mb-2 font-mono">
            <Users className="w-3.5 h-3.5" />
            Gestion des Équipes & Rôles
          </div>
          <h1 className="text-2xl font-extrabold text-on-surface tracking-tight">
            Annuaire des Utilisateurs
          </h1>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Gérez les accès, configurez les permissions et affectez les rôles métier (Super Admin, Admin, CMO...)
          </p>
        </div>

        <Button
          variant="primary"
          leftIcon={<UserPlus className="w-4 h-4" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Ajouter un utilisateur
        </Button>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="p-3.5 rounded-2xl bg-semantic-success-container text-semantic-on-success-container text-xs font-semibold flex items-center gap-2 border border-semantic-success/20">
          <Check className="w-4 h-4" />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-2xl bg-semantic-error-container text-semantic-on-error-container text-xs font-semibold flex items-center gap-2 border border-semantic-error/20">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <Card variant="glass" padding="md" className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="w-full sm:w-80">
          <Input
            placeholder="Rechercher par nom ou email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>

        {/* Dropdowns */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-bold font-mono uppercase">
            <Filter className="w-3.5 h-3.5" />
            Filtres :
          </div>

          <select
            value={selectedRole}
            onChange={(e) => {
              setSelectedRole(e.target.value);
              setPage(1);
            }}
            className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-primary"
          >
            <option value="">Tous les rôles</option>
            <option value={UserRole.SUPER_ADMIN}>Super Admin</option>
            <option value={UserRole.ADMIN}>Admin</option>
            <option value={UserRole.CMO}>CMO (Dir. Marketing)</option>
            <option value={UserRole.DG}>DG (Dir. Général)</option>
            <option value={UserRole.COMMERCIAL_DIR}>Dir. Commercial</option>
            <option value={UserRole.DIGITAL_MANAGER}>Resp. Digital</option>
            <option value={UserRole.ANALYST}>Analyste</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setPage(1);
            }}
            className="bg-surface-lowest border border-outline-variant/80 text-on-surface text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-primary"
          >
            <option value="">Tous les statuts</option>
            <option value={UserStatus.ACTIVE}>Actifs</option>
            <option value={UserStatus.DISABLED}>Désactivés</option>
          </select>
        </div>
      </Card>

      {/* Users Table */}
      <Card variant="glass" padding="none" className="overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-high/60 text-on-surface-variant uppercase font-mono tracking-wider text-[10px] border-b border-surface-container-highest">
              <tr>
                <th className="px-6 py-3.5 font-bold">Utilisateur</th>
                <th className="px-6 py-3.5 font-bold">Rôle Attribué</th>
                <th className="px-6 py-3.5 font-bold">Statut</th>
                <th className="px-6 py-3.5 font-bold">Dernière Connexion</th>
                <th className="px-6 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-highest/60">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-medium">
                    Chargement des utilisateurs en cours...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-medium">
                    Aucun utilisateur ne correspond à votre recherche.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={`${u.firstName} ${u.lastName}`} src={u.avatar} size="md" />
                        <div>
                          <div className="font-bold text-on-surface text-sm">
                            {u.firstName} {u.lastName}
                          </div>
                          <div className="text-on-surface-variant text-[11px] font-mono">
                            {u.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <RoleBadge role={u.role} />
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={u.status} />
                    </td>

                    <td className="px-6 py-4 text-on-surface-variant font-mono text-[11px]">
                      {u.lastLoginAt ? (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-secondary" />
                          <span>{new Date(u.lastLoginAt).toLocaleDateString('fr-FR')}</span>
                        </div>
                      ) : (
                        'Jamais connecté'
                      )}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(u)}
                          className="p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                          title="Modifier l'utilisateur"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleToggleStatus(u)}
                          disabled={u.id === currentUser?.id}
                          className={`p-2 rounded-xl transition-colors ${
                            u.status === UserStatus.ACTIVE
                              ? 'text-semantic-error hover:bg-semantic-error-container/40'
                              : 'text-semantic-success hover:bg-semantic-success-container/40'
                          } ${u.id === currentUser?.id ? 'opacity-30 cursor-not-allowed' : ''}`}
                          title={
                            u.status === UserStatus.ACTIVE
                              ? 'Désactiver le compte'
                              : 'Réactiver le compte'
                          }
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="px-6 py-4 border-t border-surface-container-highest flex items-center justify-between text-xs text-on-surface-variant bg-surface-container-low/30">
          <div>
            Total : <span className="font-bold text-on-surface font-mono">{total}</span> utilisateur(s)
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Précédent
            </Button>
            <span className="px-2 font-mono font-bold text-on-surface">Page {page}</span>
            <Button
              variant="outline"
              size="sm"
              disabled={users.length < 15 || page * 15 >= total}
              onClick={() => setPage((p) => p + 1)}
            >
              Suivant
            </Button>
          </div>
        </div>
      </Card>

      {/* CREATE USER MODAL */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Ajouter un nouvel utilisateur"
        description="Créez un compte et définissez ses prérogatives sur YADEC Growth OS™"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Prénom"
              placeholder="ex: Marc"
              value={createForm.firstName}
              onChange={(e) => setCreateForm({ ...createForm, firstName: e.target.value })}
              required
            />
            <Input
              label="Nom"
              placeholder="ex: Diop"
              value={createForm.lastName}
              onChange={(e) => setCreateForm({ ...createForm, lastName: e.target.value })}
              required
            />
          </div>

          <Input
            label="Email professionnel"
            type="email"
            placeholder="m.diop@entreprise.com"
            value={createForm.email}
            onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
            required
          />

          <Input
            label="Mot de passe initial (8+ car.)"
            type="password"
            placeholder="••••••••"
            value={createForm.password}
            onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
            required
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
              Rôle sur la plateforme
            </label>
            <select
              value={createForm.role}
              onChange={(e) => setCreateForm({ ...createForm, role: e.target.value as UserRole })}
              className="w-full bg-surface-lowest border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary"
            >
              <option value={UserRole.CMO}>CMO — Directeur Marketing (Pilotage complet)</option>
              <option value={UserRole.ADMIN}>Admin — Administrateur Organisation</option>
              <option value={UserRole.DG}>DG — Directeur Général (Consultation Stratégique)</option>
              <option value={UserRole.COMMERCIAL_DIR}>Directeur Commercial (Pipeline & CRM)</option>
              <option value={UserRole.DIGITAL_MANAGER}>Responsable Digital (Campagnes & Automation)</option>
              <option value={UserRole.ANALYST}>Analyste Marketing (Rapports & Data Hub)</option>
              <option value={UserRole.SUPER_ADMIN}>Super Administrateur (Tous droits)</option>
            </select>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-surface-container-highest">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              Créer l'utilisateur
            </Button>
          </div>
        </form>
      </Modal>

      {/* EDIT USER MODAL */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Modifier l'utilisateur"
        description={`Mise à jour des coordonnées et des permissions de ${selectedUser?.firstName} ${selectedUser?.lastName}`}
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Prénom"
              value={editForm.firstName}
              onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
              required
            />
            <Input
              label="Nom"
              value={editForm.lastName}
              onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
              required
            />
          </div>

          <Input
            label="Email"
            type="email"
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
            required
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
              Rôle
            </label>
            <select
              value={editForm.role}
              onChange={(e) => setEditForm({ ...editForm, role: e.target.value as UserRole })}
              className="w-full bg-surface-lowest border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary"
            >
              <option value={UserRole.SUPER_ADMIN}>Super Admin</option>
              <option value={UserRole.ADMIN}>Admin</option>
              <option value={UserRole.CMO}>CMO (Directeur Marketing)</option>
              <option value={UserRole.DG}>DG (Directeur Général)</option>
              <option value={UserRole.COMMERCIAL_DIR}>Directeur Commercial</option>
              <option value={UserRole.DIGITAL_MANAGER}>Responsable Digital</option>
              <option value={UserRole.ANALYST}>Analyste</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
              Statut
            </label>
            <select
              value={editForm.status}
              onChange={(e) => setEditForm({ ...editForm, status: e.target.value as UserStatus })}
              className="w-full bg-surface-lowest border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary"
            >
              <option value={UserStatus.ACTIVE}>Actif</option>
              <option value={UserStatus.DISABLED}>Désactivé</option>
            </select>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-surface-container-highest">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsEditModalOpen(false)}
            >
              Annuler
            </Button>
            <Button type="submit" variant="primary">
              Enregistrer les modifications
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
