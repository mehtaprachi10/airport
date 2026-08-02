import React from 'react';
import { 
  LayoutDashboard, 
  Plane, 
  DoorClosed, 
  Luggage, 
  ShieldCheck, 
  Wrench, 
  Users 
} from 'lucide-react';
import { useSimulationStore } from '../../store/useSimulationStore';

export const Sidebar = () => {
  const { activeModuleView, setActiveModuleView } = useSimulationStore();

  const navItems = [
    { id: 'dashboard', label: 'Command Overview', icon: LayoutDashboard },
    { id: 'flights', label: 'Flight Operations', icon: Plane },
    { id: 'gates', label: 'Gate & Timeline', icon: DoorClosed },
    { id: 'baggage', label: 'Baggage Monitor', icon: Luggage },
    { id: 'passengers', label: 'Passenger Flow', icon: ShieldCheck },
    { id: 'maintenance', label: 'Fleet Maintenance', icon: Wrench },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col p-4 shrink-0 font-mono text-xs">
      <div className="text-[10px] uppercase font-bold text-slate-500 px-3 mb-2 tracking-widest">
        Operational Modules
      </div>

      <nav className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModuleView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveModuleView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold transition ${
                isActive
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer info */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-slate-500 text-[10px]">
        <div className="font-bold text-slate-400">AOCC Engine v1.0</div>
        <div>Frontend Wars 2026 Build</div>
      </div>
    </aside>
  );
};