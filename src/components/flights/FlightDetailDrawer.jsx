import React from 'react';
import { X, Luggage, Users, Wrench, MapPin } from 'lucide-react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { getFlightRelationalDetails } from '../../services/dataTransformers';
import { Badge } from '../common/Badge';

export const FlightDetailDrawer = ({ datasets }) => {
  const { selectedFlightId, setSelectedFlightId } = useSimulationStore();

  if (!selectedFlightId) return null;

  const details = getFlightRelationalDetails(selectedFlightId, datasets);
  const { flight, baggage, passengers, maintenance } = details;

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-slate-950 border-l border-slate-800 shadow-2xl z-50 flex flex-col p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs text-sky-400 font-mono font-semibold">CROSS-MODULE DRILLDOWN</span>
          <h2 className="text-2xl font-black text-slate-100 font-mono">Flight {selectedFlightId}</h2>
        </div>
        <button
          onClick={() => setSelectedFlightId(null)}
          className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Relational Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-3 my-6">
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
          <Luggage className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-xs text-slate-400">Baggage Load</div>
            <div className="text-sm font-bold font-mono text-slate-200">
              {baggage.loadedBags} / {baggage.totalBags} Bags
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
          <Users className="w-5 h-5 text-sky-400" />
          <div>
            <div className="text-xs text-slate-400">Boarded Pax</div>
            <div className="text-sm font-bold font-mono text-slate-200">
              {passengers.boardedCount} / {passengers.totalPassengers}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Breakdown Sections */}
      <div className="space-y-6 text-sm text-slate-300">
        {/* Gate Status */}
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
          <h3 className="text-xs font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-400" /> Assigned Gate & Location
          </h3>
          <div className="flex justify-between items-center font-mono">
            <span>Gate ID: {flight?.gate_id || 'Unassigned'}</span>
            <Badge status={flight?.status}>{flight?.status || 'Unknown'}</Badge>
          </div>
        </div>

        {/* Maintenance Logs */}
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
          <h3 className="text-xs font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
            <Wrench className="w-4 h-4 text-rose-400" /> Maintenance Logs
          </h3>
          {maintenance.length > 0 ? (
            <ul className="space-y-2 font-mono text-xs">
              {maintenance.map((m, idx) => (
                <li key={idx} className="bg-slate-950 p-2 rounded border border-slate-800">
                  <div className="text-rose-300 font-bold">{m.issue_type || 'Scheduled Check'}</div>
                  <div className="text-slate-500">Status: {m.status || 'Logged'}</div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500 font-mono">No active technical alerts for aircraft.</p>
          )}
        </div>
      </div>
    </div>
  );
};