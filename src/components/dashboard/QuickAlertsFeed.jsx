import React from 'react';
import { ShieldAlert, AlertCircle, Clock } from 'lucide-react';

export const QuickAlertsFeed = ({ alerts = [] }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full shadow-lg font-mono">
      <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
        <h3 className="text-xs font-bold text-slate-200 uppercase flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-400" /> Live Incident Feed ({alerts.length})
        </h3>
        <span className="text-[10px] text-slate-500 flex items-center gap-1">
          <Clock className="w-3 h-3" /> Auto-Syncing
        </span>
      </div>

      <div className="overflow-y-auto flex-1 space-y-2 pr-1">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-2.5 rounded-lg border text-xs flex flex-col gap-1 ${
                alert.severity === 'CRITICAL'
                  ? 'bg-rose-950/40 border-rose-800/80 text-rose-200'
                  : 'bg-amber-950/30 border-amber-800/60 text-amber-200'
              }`}
            >
              <div className="flex justify-between items-center font-bold">
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" /> {alert.title}
                </span>
                <span className="text-[10px] opacity-60">{alert.timestamp}</span>
              </div>
              <p className="text-[11px] opacity-80 leading-relaxed">{alert.message}</p>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-slate-500 text-xs">
            No active incidents or gate anomalies detected.
          </div>
        )}
      </div>
    </div>
  );
};