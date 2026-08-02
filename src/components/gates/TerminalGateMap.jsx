import React from 'react';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';

const gateMapLayout = [
  { id: 'G-1', x: 20, y: 20 },
  { id: 'G-2', x: 160, y: 20 },
  { id: 'G-3', x: 300, y: 20 },
  { id: 'G-4', x: 440, y: 20 },
  { id: 'G-5', x: 90, y: 140 },
  { id: 'G-6', x: 360, y: 140 },
  { id: 'G-7', x: 20, y: 240 },
  { id: 'G-8', x: 160, y: 240 },
  { id: 'G-9', x: 300, y: 240 },
  { id: 'G-10', x: 440, y: 240 },
  { id: 'G-11', x: 90, y: 340 },
  { id: 'G-12', x: 360, y: 340 },
];

const statusStyles = {
  AVAILABLE: { fill: '#0f766e', text: '#a7f3d0', stroke: '#134e4a' },
  BOARDING: { fill: '#d97706', text: '#fef3c7', stroke: '#b45309' },
  CONFLICT: { fill: '#b91c1c', text: '#fee2e2', stroke: '#7f1d1d' },
  OCCUPIED: { fill: '#065f46', text: '#d1fae5', stroke: '#134e4a' },
};

export const TerminalGateMap = ({ gateStatuses = {}, onGateClick }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 h-full flex flex-col shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">Terminal Gate Map</p>
          <h3 className="text-lg font-black text-slate-100">Interactive Airport Layout</h3>
        </div>
        <div className="text-[11px] text-slate-400">Click red gates to resolve conflicts</div>
      </div>

      <div className="flex-1 overflow-hidden">
        <svg viewBox="0 0 560 420" className="w-full h-full rounded-3xl bg-slate-950/80">
          <rect x="10" y="10" width="540" height="180" rx="24" fill="#111827" stroke="#334155" strokeWidth="2" />
          <text x="30" y="35" fill="#38bdf8" fontSize="12" fontWeight="700">Terminal 1</text>
          <rect x="10" y="210" width="540" height="180" rx="24" fill="#111827" stroke="#334155" strokeWidth="2" />
          <text x="30" y="235" fill="#38bdf8" fontSize="12" fontWeight="700">Terminal 2</text>

          {gateMapLayout.map((gate) => {
            const status = gateStatuses[gate.id]?.status || 'AVAILABLE';
            const style = statusStyles[status] || statusStyles.AVAILABLE;
            return (
              <g
                key={gate.id}
                role="button"
                tabIndex="0"
                aria-label={`${gate.id} ${status.toLowerCase()}`}
                className="cursor-pointer"
                onClick={() => onGateClick(gate.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onGateClick(gate.id);
                  }
                }}
              >
                <rect
                  x={gate.x}
                  y={gate.y}
                  width="110"
                  height="70"
                  rx="16"
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth="3"
                />
                <title>{`${gate.id} — ${status}`}</title>
                <text x={gate.x + 55} y={gate.y + 28} textAnchor="middle" fill={style.text} fontSize="12" fontWeight="700">
                  {gate.id}
                </text>
                <text x={gate.x + 55} y={gate.y + 47} textAnchor="middle" fill={style.text} fontSize="10">
                  {gateStatuses[gate.id]?.flights?.slice(0, 2).join(', ') || status}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-slate-300">
        <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Available
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2">
          <Loader2 className="w-4 h-4 text-amber-400" /> Boarding
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" /> Conflict
        </div>
      </div>
    </div>
  );
};