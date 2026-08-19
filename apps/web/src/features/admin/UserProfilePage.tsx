import React, { useState } from 'react';
import {
  User,
  Shield,
  Lock,
  Building,
  Key,
  Check,
  AlertCircle,
  Sparkles,
  TrendingUp,
  Award,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { Input } from '../../components/ui/Input.js';
import { RoleBadge, StatusBadge } from '../../components/ui/Badge.js';
import { Avatar } from '../../components/ui/Avatar.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';
import { UserRole } from '@yadec/shared';

export const UserProfilePage: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    avatar: user?.avatar || '',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProfileSaving(true);
    setProfileMessage(null);

    try {
      const response = await apiClient.patch('/users/profile', profileForm);
      updateUser(response.data.data);
      setProfileMessage({ type: 'success', text: 'Profil mis à jour avec succès !' });
      setTimeout(() => setProfileMessage(null), 4000);
    } catch (err: any) {
      setProfileMessage({
        type: 'error',
        text: err.response?.data?.error?.message || 'Erreur lors de la mise à jour',
      });
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Les nouveaux mots de passe ne correspondent pas' });
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Le nouveau mot de passe doit comporter au moins 8 caractères' });
      return;
    }

    setIsPasswordSaving(true);

    try {
      await apiClient.post('/users/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });

      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      setPasswordMessage({ type: 'success', text: 'Mot de passe modifié avec succès !' });
      setTimeout(() => setPasswordMessage(null), 4000);
    } catch (err: any) {
      setPasswordMessage({
        type: 'error',
        text: err.response?.data?.error?.message || 'Erreur lors du changement de mot de passe',
      });
    } finally {
      setIsPasswordSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Profile Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-surface-container via-surface-container-low to-primary-fixed/40 border border-outline-variant p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <Avatar
            name={`${user?.firstName} ${user?.lastName}`}
            src={user?.avatar}
            size="xl"
            className="w-20 h-20 text-xl ring-4 ring-white shadow-md"
          />

          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-2">
              <h1 className="text-2xl font-extrabold text-on-surface">
                {user?.firstName} {user?.lastName}
              </h1>
              {user && <RoleBadge role={user.role} />}
              {user && <StatusBadge status={user.status} />}
            </div>

            <p className="text-xs text-on-surface-variant font-mono">{user?.email}</p>

            {/* Custom Role Insight Card */}
            <div className="mt-4 p-3.5 rounded-2xl bg-surface-lowest/90 border border-outline-variant/60 inline-flex items-center gap-3 text-xs">
              {user?.role === UserRole.SUPER_ADMIN && (
                <>
                  <div className="w-7 h-7 rounded-lg bg-[#9F4122] text-white flex items-center justify-center font-bold">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-on-surface">Super Administrateur de la Plateforme :</span>{' '}
                    <span className="text-on-surface-variant">Accès racine, gestion multi-tenant et gouvernance globale.</span>
                  </div>
                </>
              )}

              {user?.role === UserRole.ADMIN && (
                <>
                  <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-bold">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-on-surface">Administrateur Organisation :</span>{' '}
                    <span className="text-on-surface-variant">Gestion de l'équipe, des connecteurs et des accès.</span>
                  </div>
                </>
              )}

              {user?.role === UserRole.CMO && (
                <>
                  <div className="w-7 h-7 rounded-lg bg-secondary text-white flex items-center justify-center font-bold">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-on-surface">Architecte de Croissance™ (CMO) :</span>{' '}
                    <span className="text-on-surface-variant">Pilotage du revenu, moteur d'attribution et validation des actions IA.</span>
                  </div>
                </>
              )}

              {user?.role !== UserRole.SUPER_ADMIN &&
                user?.role !== UserRole.ADMIN &&
                user?.role !== UserRole.CMO && (
                  <>
                    <div className="w-7 h-7 rounded-lg bg-tertiary text-white flex items-center justify-center font-bold">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-on-surface">Rôle Métier :</span>{' '}
                      <span className="text-on-surface-variant">{user?.role} • Accès aux données analytiques autorisées.</span>
                    </div>
                  </>
                )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details Form */}
        <Card variant="glass" padding="lg">
          <div className="flex items-center gap-2 font-bold text-base text-on-surface border-b border-surface-container-highest pb-3 mb-5">
            <User className="w-4 h-4 text-primary" />
            <span>Informations Personnelles</span>
          </div>

          {profileMessage && (
            <div
              className={`mb-4 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                profileMessage.type === 'success'
                  ? 'bg-semantic-success-container text-semantic-on-success-container'
                  : 'bg-semantic-error-container text-semantic-on-error-container'
              }`}
            >
              {profileMessage.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{profileMessage.text}</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Prénom"
                value={profileForm.firstName}
                onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                required
              />
              <Input
                label="Nom"
                value={profileForm.lastName}
                onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                required
              />
            </div>

            <Input
              label="Adresse Email (non modifiable)"
              value={user?.email || ''}
              disabled
              helperText="Contactez un super administrateur pour changer d'adresse email principale"
            />

            <Input
              label="URL de l'avatar (optionnel)"
              placeholder="https://..."
              value={profileForm.avatar}
              onChange={(e) => setProfileForm({ ...profileForm, avatar: e.target.value })}
            />

            <div className="pt-3">
              <Button type="submit" variant="primary" isLoading={isProfileSaving}>
                Mettre à jour le profil
              </Button>
            </div>
          </form>
        </Card>

        {/* Security / Password Form */}
        <Card variant="glass" padding="lg">
          <div className="flex items-center gap-2 font-bold text-base text-on-surface border-b border-surface-container-highest pb-3 mb-5">
            <Lock className="w-4 h-4 text-primary" />
            <span>Sécurité & Mot de Passe</span>
          </div>

          {passwordMessage && (
            <div
              className={`mb-4 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                passwordMessage.type === 'success'
                  ? 'bg-semantic-success-container text-semantic-on-success-container'
                  : 'bg-semantic-error-container text-semantic-on-error-container'
              }`}
            >
              {passwordMessage.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{passwordMessage.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
              label="Mot de passe actuel"
              type="password"
              placeholder="••••••••"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              required
              leftIcon={<Key className="w-4 h-4" />}
            />

            <Input
              label="Nouveau mot de passe (8+ car.)"
              type="password"
              placeholder="••••••••"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              required
              leftIcon={<Lock className="w-4 h-4" />}
            />

            <Input
              label="Confirmer le nouveau mot de passe"
              type="password"
              placeholder="••••••••"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              required
              leftIcon={<Lock className="w-4 h-4" />}
            />

            <div className="pt-3">
              <Button type="submit" variant="secondary" isLoading={isPasswordSaving}>
                Changer le mot de passe
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Organization Details Summary Card */}
      <Card variant="glass" padding="lg">
        <div className="flex items-center gap-2 font-bold text-base text-on-surface border-b border-surface-container-highest pb-3 mb-4">
          <Building className="w-4 h-4 text-primary" />
          <span>Informations Organisationnelles (Tenant)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40">
            <div className="text-on-surface-variant text-[10px] uppercase font-mono font-bold">
              Organisation
            </div>
            <div className="text-sm font-extrabold text-on-surface mt-1">
              {user?.tenant?.name}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40">
            <div className="text-on-surface-variant text-[10px] uppercase font-mono font-bold">
              Formule SaaS
            </div>
            <div className="text-sm font-extrabold text-primary mt-1">
              {user?.tenant?.plan || 'ENTERPRISE'}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40">
            <div className="text-on-surface-variant text-[10px] uppercase font-mono font-bold">
              Devise de référence
            </div>
            <div className="text-sm font-extrabold text-secondary mt-1">
              {user?.tenant?.currency || 'XOF'} (FCFA)
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
