import React from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { FlightDetailDrawer } from '../flights/FlightDetailDrawer';

export const MainLayout = ({ children, datasets }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-y-auto">
      {/* Top Bar */}
      <Header />

      {/* Body Grid */}
      <div className="flex flex-1 overflow-visible">
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Main Workspace Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-950/50">
          <div className="max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Cross-Module Slide-Out Drawer */}
      <FlightDetailDrawer datasets={datasets} />
    </div>
  );
};