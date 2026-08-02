import React from 'react';
import { Wrench, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '../common/Badge';

export const MaintenanceList = ({ maintenance = [] }) => {
  // Helper to extract keys dynamically
  const getAircraftId = (m) => m.aircraft_id || m.aircraft || m.tail_number || 'N/A';
  const getIssue = (m) => m.issue_type || m.issue || m.maintenance_type || 'Routine Inspection';
  const getStatus = (m) => m.status || m.maintenance_status || 'In Progress';
  const getSeverity = (m) => m.severity || m.priority || 'Medium';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full overflow-hidden shadow-lg font-mono text-xs">
      {/* Header - Fixed Height */}
      <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2 shrink-0">
        <h3 className="font-bold text-slate-200 uppercase flex items-center gap-2">
          <Wrench className="w-4 h-4 text-sky-400" />
          Fleet Maintenance Logs <span className="text-sky-400">({maintenance.length})</span>
        </h3>
        <span className="text-[10px] text-slate-500">Live Status</span>
      </div>

      {/* Scrollable Container with Fixed Viewport Bounds */}
      <div className="overflow-y-auto flex-1 min-h-0 max-h-[400px] space-y-2.5 pr-1 scrollbar-thin scrollbar-thumb-slate-700">
        {maintenance.length > 0 ? (
          maintenance.map((item, idx) => {
            const status = getStatus(item);
            const isCritical = String(getSeverity(item)).toLowerCase() === 'high' || String(status).toLowerCase().includes('hold');

            return (
              <div
                key={idx}
                className={`p-3 rounded-lg border flex items-center justify-between shrink-0 transition ${
                  isCritical
                    ? 'bg-rose-950/20 border-rose-800/60'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1 min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-200 text-xs truncate">
                      Aircraft #{getAircraftId(item)}
                    </span>
                    {isCritical && (
                      <span className="text-[10px] bg-rose-950 text-rose-300 px-1.5 py-0.2 rounded border border-rose-800 font-bold flex items-center gap-0.5">
                        <AlertTriangle className="w-3 h-3" /> HOLD
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">{getIssue(item)}</p>
                </div>

                <div className="shrink-0">
                  <Badge status={status}>{status}</Badge>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-slate-500">
            No active fleet maintenance logs found.
          </div>
        )}
      </div>
    </div>
  );
};