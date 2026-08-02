import React from 'react';
import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react';

export const AirportHealthGauge = ({ datasets, alerts = [] }) => {
  const flights = datasets?.flights || [];
  const totalFlights = flights.length || 1;

  // Calculate on-time performance percentage
  const delayedOrCancelled = flights.filter((f) => {
    const status = String(f.status || f.flight_status || '').toLowerCase();
    return status === 'delayed' || status === 'cancelled';
  }).length;

  const healthScore = Math.max(0, Math.round(100 - (delayedOrCancelled / totalFlights) * 100 - alerts.length * 2));

  // Status badge styling based on health score
  const getStatusLabel = (score) => {
    if (score >= 85) return { text: 'OPTIMAL OPERATIONS', color: 'text-emerald-400 border-emerald-800 bg-emerald-950/60', icon: ShieldCheck };
    if (score >= 60) return { text: 'ELEVATED DELAYS', color: 'text-amber-400 border-amber-800 bg-amber-950/60', icon: Activity };
    return { text: 'CRITICAL CONFLICTS', color: 'text-rose-400 border-rose-800 bg-rose-950/60', icon: AlertTriangle };
  };

  const status = getStatusLabel(healthScore);
  const StatusIcon = status.icon;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between font-mono shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase text-slate-400 font-bold">Airport Operational Health</span>
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${status.color}`}>
          <StatusIcon className="w-3 h-3" />
          {status.text}
        </span>
      </div>

      <div className="my-3 flex items-baseline gap-3">
        <span className="text-4xl font-black text-slate-100">{healthScore}%</span>
        <span className="text-xs text-slate-500">System Performance Score</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
        <div
          className={`h-full transition-all duration-500 ${
            healthScore >= 85 ? 'bg-emerald-500' : healthScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
          }`}
          style={{ width: `${healthScore}%` }}
        />
      </div>
    </div>
  );
};