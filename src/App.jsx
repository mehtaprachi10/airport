import React, { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { FlightTable } from './components/flights/FlightTable';
import { GateGanttChart } from './components/gates/GateGanttChart';
import { BaggageStatusGrid } from './components/baggage/BaggageStatusGrid';
import { SecurityWaitTimes } from './components/passengers/SecurityWaitTimes';
import { MaintenanceList } from './components/maintenance/MaintenanceList';
import { FlightDetailDrawer } from './components/flights/FlightDetailDrawer';
import { loadAllAirportData } from './services/csvParser';
import { useDataStore } from './store/useDataStore';
import { RefreshCw, Bell } from 'lucide-react';

export default function App() {
  const { datasets, setDatasets, isLoaded } = useDataStore();

  useEffect(() => {
    async function initData() {
      const data = await loadAllAirportData();
      setDatasets(data);
    }
    initData();
  }, [setDatasets]);

  if (!isLoaded) {
    return (
      <div className="h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300 font-mono">
        <RefreshCw className="w-8 h-8 animate-spin text-sky-400 mb-3" />
        <p className="text-xs tracking-widest uppercase text-slate-400">Initializing AOCC Command Engine...</p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
      {/* 1. Header Bar */}
      <Header />

      {/* 2. Compact Incident Ribbon */}
      <div className="bg-rose-950/40 border-y border-rose-900/60 px-4 py-1 flex items-center justify-between text-xs font-mono shrink-0">
        <div className="flex items-center gap-2 text-rose-300 font-bold uppercase tracking-wider">
          <Bell className="w-3.5 h-3.5 animate-pulse text-rose-400" />
          <span>Active Incident Broadcast:</span>
        </div>
        <span className="text-slate-400 text-[11px]">System Status: All operations nominal. No critical gate conflicts.</span>
      </div>

      {/* 3. Main Command Grid */}
      <main className="flex-1 p-3 grid grid-cols-1 lg:grid-cols-3 gap-3 max-w-[1800px] mx-auto w-full overflow-hidden min-h-0">
        
        {/* Left Column: Flight Table (Top) & Gate/Baggage (Bottom) */}
        <section className="lg:col-span-2 flex flex-col gap-3 overflow-hidden h-full min-h-0">
          
          {/* Flight Schedule Monitor */}
          <div className="flex-1 min-h-[220px] overflow-hidden">
            <FlightTable flights={datasets.flights} />
          </div>

          {/* Gate Occupancy & Baggage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-[210px] shrink-0">
            <GateGanttChart gateEvents={datasets.gateEvents} flights={datasets.flights} />
            <BaggageStatusGrid baggage={datasets.baggage} />
          </div>
        </section>

        {/* Right Column: Security Checkpoints & Fleet Maintenance */}
        <section className="flex flex-col gap-3 overflow-hidden h-full min-h-0">
          
          {/* Security Wait Times */}
          <div className="h-[170px] shrink-0">
            <SecurityWaitTimes passengers={datasets.passengers} />
          </div>

          {/* Maintenance Logs */}
          <div className="flex-1 min-h-[180px] overflow-hidden">
            <MaintenanceList maintenance={datasets.maintenance} />
          </div>

        </section>
      </main>

      {/* Slide-out Drilldown Drawer */}
      <FlightDetailDrawer datasets={datasets} />
    </div>
  );
}