import React from 'react';
import { Luggage, AlertCircle, CheckCircle2 } from 'lucide-react';

export const BaggageStatusGrid = ({ baggage = [] }) => {
  const totalBags = baggage.length;
  const delayedBags = baggage.filter((b) => b.status === 'Delayed' || b.status === 'Lost');
  const loadedBags = baggage.filter((b) => b.status === 'Loaded' || b.status === 'Claimed');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full">
      <h3 className="text-sm font-mono font-bold text-slate-200 mb-4 flex items-center gap-2">
        <Luggage className="w-4 h-4 text-amber-400" /> BAGGAGE HANDLING MONITOR
      </h3>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-lg font-mono font-bold text-slate-200">{loadedBags.length}</div>
            <div className="text-[10px] text-slate-500 uppercase font-mono">Loaded / Processed</div>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400" />
          <div>
            <div className="text-lg font-mono font-bold text-rose-400">{delayedBags.length}</div>
            <div className="text-[10px] text-slate-500 uppercase font-mono">Delayed / Exception</div>
          </div>
        </div>
      </div>

      {/* Exception Stream */}
      <div className="overflow-y-auto flex-1 space-y-2">
        <div className="text-xs font-mono text-slate-400 uppercase mb-1">Recent Baggage Exceptions</div>
        {delayedBags.slice(0, 5).map((bag, i) => (
          <div key={i} className="bg-slate-950 p-2.5 rounded border border-rose-900/50 flex justify-between items-center text-xs font-mono">
            <div>
              <span className="text-rose-400 font-bold">Bag #{bag.bag_id}</span>
              <span className="text-slate-500 ml-2">(Flight {bag.flight_id})</span>
            </div>
            <span className="text-rose-300 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
              {bag.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};