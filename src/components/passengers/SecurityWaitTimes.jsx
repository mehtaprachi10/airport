import React from 'react';
import { ShieldCheck, Clock } from 'lucide-react';

export const SecurityWaitTimes = ({ passengers = [] }) => {
  // Mock checkpoint calculation based on passenger dataset
  const totalPax = passengers.length || 150;
  const avgWaitMin = Math.round((totalPax % 20) + 5);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-mono font-bold text-slate-200 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> SECURITY CHECKPOINTS
        </h3>
        <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
          <Clock className="w-3 h-3" /> Avg Wait: {avgWaitMin}m
        </span>
      </div>

      <div className="space-y-3 font-mono text-xs">
        {['Checkpoint A (T1)', 'Checkpoint B (T1)', 'Checkpoint C (T2)'].map((cp, idx) => {
          const load = ((idx + 1) * 28) % 100;
          return (
            <div key={cp} className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
              <div className="flex justify-between text-slate-300">
                <span>{cp}</span>
                <span className="text-slate-400">{load}% Queue Load</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${load > 70 ? 'bg-rose-500' : 'bg-sky-400'}`}
                  style={{ width: `${load}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};