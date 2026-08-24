import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store.js';
import { AppShell } from '../components/layout/AppShell.js';
import { LoginPage } from '../features/auth/LoginPage.js';
import { SetupWizardPage } from '../features/auth/SetupWizardPage.js';
import { AdminDashboardPage } from '../features/admin/AdminDashboardPage.js';
import { UserManagementPage } from '../features/admin/UserManagementPage.js';
import { UserProfilePage } from '../features/admin/UserProfilePage.js';
import { GrowthCommandCenterPage } from '../features/command-center/GrowthCommandCenterPage.js';
import { DataHubPage } from '../features/data-hub/DataHubPage.js';
import { Customer360DetailPage } from '../features/data-hub/Customer360DetailPage.js';
import { AttributionEnginePage } from '../features/attribution/AttributionEnginePage.js';
import { RevenueForecastPage } from '../features/forecast/RevenueForecastPage.js';
import { CopilotActionCenterPage } from '../features/copilot/CopilotActionCenterPage.js';
import { GrowthCampaignManagerPage } from '../features/campaigns/GrowthCampaignManagerPage.js';
import { GoogleAnalyticsCallbackPage } from '../features/data-hub/GoogleAnalyticsCallbackPage.js';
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
    return <Navigate to="/command-center" replace />;
  }
  return <>{children}</>;
};

export const router = createBrowserRouter([
  // Public auth & OAuth callback routes
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/setup',
    element: <SetupWizardPage />,
  },
  {
    path: '/data-hub/callback/google-analytics',
    element: <GoogleAnalyticsCallbackPage />,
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
        element: <Navigate to="/command-center" replace />,
      },
      {
        path: 'command-center',
        element: <GrowthCommandCenterPage />,
      },
      {
        path: 'data-hub',
        element: <DataHubPage />,
      },
      {
        path: 'data-hub/customers/:id',
        element: <Customer360DetailPage />,
      },
      {
        path: 'attribution',
        element: <AttributionEnginePage />,
      },
      {
        path: 'forecast',
        element: <RevenueForecastPage />,
      },
      {
        path: 'copilot',
        element: <CopilotActionCenterPage />,
      },
      {
        path: 'actions',
        element: <CopilotActionCenterPage />,
      },
      {
        path: 'campaigns',
        element: <GrowthCampaignManagerPage />,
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
        element: <Navigate to="/command-center" replace />,
      },
    ],
  },
]);
