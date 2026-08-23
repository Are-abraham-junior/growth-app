import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.js';
import { Topbar } from './Topbar.js';

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-[100dvh] bg-[#fcfaf7] flex">
      {/* Persistent Sticky Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 px-6 py-8 max-w-genesis w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
