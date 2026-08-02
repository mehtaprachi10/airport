import React, { useEffect, useState } from 'react';
import { AlertTriangle, Bell, ShieldAlert } from 'lucide-react';

export const IncidentTicker = ({ alerts = [], onAlertClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (alerts.length === 0) return undefined;
    const interval = window.setInterval(() => {
      setActiveIndex((value) => (value + 1) % alerts.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [alerts]);

  const activeAlert = alerts[activeIndex] || null;

  return (
    <div className="mb-4 rounded-3xl border border-rose-800 bg-rose-950/80 p-3 shadow-inner shadow-rose-950/30 text-slate-100">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rose-300">
          <Bell className="w-4 h-4" /> Active Incident Broadcast
        </div>
        {activeAlert ? (
          <button
            type="button"
            onClick={() => onAlertClick(activeAlert)}
            className="w-full sm:w-auto rounded-2xl border border-rose-700 bg-rose-900/90 px-4 py-2 text-left text-sm text-slate-100 hover:bg-rose-800 transition"
          >
            <span className="font-semibold">{activeAlert.severity}</span>: {activeAlert.title} <span className="text-slate-400">|</span>{' '}
            <span className="text-slate-300">{activeAlert.message}</span>
          </button>
        ) : (
          <div className="rounded-2xl border border-rose-700 bg-rose-900/90 px-4 py-2 text-sm text-slate-300">No active system warnings. All clear.</div>
        )}
      </div>
      {alerts.length > 1 && (
        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Cycling through {alerts.length} incident streams.
        </div>
      )}
    </div>
  );
};