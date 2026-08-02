import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { Modal } from '../common/Modal';

export const GateConflictAlerts = ({ gateEvents = [], onResolveConflict }) => {
  const [selectedConflict, setSelectedConflict] = useState(null);
  const [newGateInput, setNewGateInput] = useState('');

  // Group events by gate ID to detect overlaps
  const gateMap = {};
  gateEvents.forEach((evt) => {
    const gateId = evt.gate_id || evt.gate || 'Unassigned';
    if (gateId === 'Unassigned') return;

    if (!gateMap[gateId]) gateMap[gateId] = [];
    gateMap[gateId].push(evt);
  });

  // Filter gates that have 2 or more active/overlapping events
  const conflicts = Object.keys(gateMap)
    .filter((gateId) => gateMap[gateId].length > 1)
    .map((gateId) => ({
      gateId,
      events: gateMap[gateId],
    }));

  const handleOpenResolveModal = (conflict) => {
    setSelectedConflict(conflict);
    setNewGateInput(`G-${Math.floor(Math.random() * 20) + 10}`);
  };

  const handleConfirmResolution = () => {
    if (onResolveConflict && selectedConflict) {
      onResolveConflict(selectedConflict.gateId, newGateInput);
    }
    setSelectedConflict(null);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full shadow-lg font-mono">
      {/* Module Header */}
      <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
        <h3 className="text-xs font-bold text-slate-200 uppercase flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />
          Gate Overlap Incident Alerts ({conflicts.length})
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">Live Detector</span>
      </div>

      {/* Conflict List */}
      <div className="overflow-y-auto flex-1 space-y-2 pr-1">
        {conflicts.length > 0 ? (
          conflicts.map((conflict) => (
            <div
              key={conflict.gateId}
              className="bg-rose-950/30 border border-rose-800/80 rounded-lg p-3 text-xs flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Double-Booking at Gate {conflict.gateId}
                </span>
                <button
                  onClick={() => handleOpenResolveModal(conflict)}
                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded text-[11px] font-bold transition flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Reassign Gate
                </button>
              </div>

              <div className="text-[11px] text-slate-400">
                Conflicting Flights:
                <span className="text-slate-200 font-bold ml-1">
                  {conflict.events.map((e) => `Flight #${e.flight_id || 'N/A'}`).join(' & ')}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-slate-500 text-xs flex flex-col items-center justify-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 opacity-60" />
            <span>No active gate schedule conflicts detected.</span>
          </div>
        )}
      </div>

      {/* Interactive Resolution Modal */}
      <Modal
        isOpen={!!selectedConflict}
        onClose={() => setSelectedConflict(null)}
        title={`Resolve Conflict at Gate ${selectedConflict?.gateId}`}
        footer={
          <>
            <button
              onClick={() => setSelectedConflict(null)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmResolution}
              className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded text-xs font-bold"
            >
              Confirm Reassignment
            </button>
          </>
        }
      >
        <div className="space-y-3 font-mono text-xs">
          <p className="text-slate-300">
            Reassign one of the conflicting flights at <strong className="text-rose-400">Gate {selectedConflict?.gateId}</strong> to an available open gate.
          </p>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
            <label className="text-slate-400 block text-[11px] uppercase">Target Replacement Gate:</label>
            <input
              type="text"
              value={newGateInput}
              onChange={(e) => setNewGateInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-sky-400 font-bold focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};