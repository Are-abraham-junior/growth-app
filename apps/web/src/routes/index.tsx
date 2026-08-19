import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store.js';
import { AppShell } from '../components/layout/AppShell.js';
import { LoginPage } from '../features/auth/LoginPage.js';
import { SetupWizardPage } from '../features/auth/SetupWizardPage.js';
import { AdminDashboardPage } from '../features/admin/AdminDashboardPage.js';
import { UserManagementPage } from '../features/admin/UserManagementPage.js';
import { UserProfilePage } from '../features/admin/UserProfilePage.js';
import { UserRole } from '@yadec/shared';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  return <>{children}</>;
};

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  if (!user || (user.role !== UserRole.SUPER_ADMIN && user.role !== UserRole.ADMIN)) {
    return <Navigate to="/admin/profile" replace />;
  }
  return <>{children}</>;
};

export const router = createBrowserRouter([
  // Public auth routes
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/setup',
    element: <SetupWizardPage />,
  },

  // Authenticated App Shell routes
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin" replace />,
      },
      {
        path: 'admin',
        element: (
          <AdminRoute>
            <AdminDashboardPage />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/users',
        element: (
          <AdminRoute>
            <UserManagementPage />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/profile',
        element: <UserProfilePage />,
      },
      // Catch-all
      {
        path: '*',
        element: <Navigate to="/admin" replace />,
      },
    ],
  },
]);
