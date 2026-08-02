import React, { useMemo } from 'react';
import { DoorClosed, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const GateGanttChart = ({ gateEvents = [], flights = [] }) => {
  const extractVal = (row, possibilities, fallback) => {
    if (!row || typeof row !== 'object') return fallback;
    const keys = Object.keys(row);
    for (const p of possibilities) {
      for (const k of keys) {
        const cleanK = String(k).toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanP = p.toLowerCase().replace(/[^a-z0-9]/g, '');
        if ((cleanK === cleanP || cleanK.includes(cleanP)) && row[k] !== null && row[k] !== undefined && row[k] !== '') {
          return String(row[k]);
        }
      }
    }
    return fallback;
  };

  const parseDateValue = (value) => {
    if (!value) return null;
    if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
    const text = String(value).trim();
    if (!text) return null;
    const normalized = text.replace(/\s+/g, ' ').replace(/-/g, '/');
    const parsed = new Date(normalized);
    if (!Number.isNaN(parsed.getTime())) return parsed;
    const isoDate = text.replace(' ', 'T');
    const parsedIso = new Date(isoDate);
    return Number.isNaN(parsedIso.getTime()) ? null : parsedIso;
  };

  const firstParseableDate = (row) => {
    if (!row || typeof row !== 'object') return null;
    for (const value of Object.values(row)) {
      const date = parseDateValue(value);
      if (date) return date;
    }
    return null;
  };

  const detectGateId = (row) => {
    const gate = extractVal(row, ['gate_id', 'gate', 'assigned_gate', 'gateno', 'terminal_gate'], null);
    if (gate) return gate;
    const values = Object.values(row).map(String);
    const regex = /^[A-Z][0-9]{1,3}$/;
    return values.find((v) => regex.test(v)) || 'Unassigned';
  };

  const detectFlightId = (row) => {
    const flight = extractVal(row, ['flight_id', 'flight_number', 'flight', 'flight_no', 'flightnum'], null);
    if (flight) return flight;
    const values = Object.values(row).map(String);
    const regex = /^[A-Z0-9]{2,4}-?\d{1,4}$/;
    return values.find((v) => regex.test(v)) || 'TBD';
  };

  const detectStatus = (row) => {
    const status = extractVal(row, ['status', 'event_status', 'activity', 'event_type', 'state'], 'Scheduled');
    return status || 'Scheduled';
  };

  const eventRows = useMemo(() => {
    return gateEvents.map((event) => {
      const gateId = detectGateId(event);
      const flightId = detectFlightId(event);
      const status = detectStatus(event);
      const time = parseDateValue(
        extractVal(event, ['scheduled_departure', 'scheduled_arrival', 'departure_time', 'arrival_time', 'event_time', 'timestamp', 'time', 'start_time', 'end_time'], null) || firstParseableDate(event),
      );
      return { gateId, flightId, status, time, raw: event };
    });
  }, [gateEvents]);

  const gates = useMemo(() => {
    const gateSet = new Set();
    eventRows.forEach((event) => gateSet.add(event.gateId || 'Unassigned'));
    flights.forEach((flight) => {
      const gate = extractVal(flight, ['gate_id', 'gate', 'assigned_gate'], null);
      if (gate) gateSet.add(gate);
    });
    return Array.from(gateSet).slice(0, 8).sort();
  }, [eventRows, flights]);

  const gateRows = useMemo(() => {
    return gates.map((gateId) => {
      const eventsForGate = eventRows
        .filter((event) => event.gateId === gateId)
        .sort((a, b) => {
          if (a.time && b.time) return a.time - b.time;
          if (a.time) return -1;
          if (b.time) return 1;
          return 0;
        });
      const hasConflict = eventsForGate.filter((event) => event.status && /board|depart|arriv|assigned/i.test(event.status)).length > 1;
      return { gateId, eventsForGate, hasConflict };
    });
  }, [gates, eventRows]);

  const timeRange = useMemo(() => {
    const times = eventRows.map((event) => event.time?.getTime()).filter(Boolean);
    if (times.length < 2) return null;
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    return { minTime, maxTime: maxTime + 1000 * 60 * 15 };
  }, [eventRows]);

  const formatTime = (date) => {
    if (!date) return 'TBD';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTimelineStyle = (time) => {
    if (!timeRange || !time) return { left: '0%', width: '12%' };
    const span = timeRange.maxTime - timeRange.minTime;
    if (span <= 0) return { left: '0%', width: '12%' };
    const position = ((time.getTime() - timeRange.minTime) / span) * 100;
    return { left: `${Math.max(0, Math.min(100, position))}%`, width: '12%' };
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col h-full overflow-hidden shadow-lg font-mono text-xs">
      <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2 shrink-0">
        <div>
          <h3 className="font-bold text-slate-200 uppercase flex items-center gap-2 text-sm">
            <DoorClosed className="w-4 h-4 text-sky-400" /> Gate Occupancy & Timeline
          </h3>
          <p className="text-[11px] text-slate-400">Dynamic gate schedule view with live event timing and conflict status.</p>
        </div>
        <span className="text-[10px] text-slate-500">{eventRows.length} event{eventRows.length === 1 ? '' : 's'}</span>
      </div>

      <div className="overflow-y-auto flex-1 min-h-0 pr-2 space-y-3">
        {gateRows.length === 0 ? (
          <div className="text-slate-500 text-[11px]">No gate schedule events available.</div>
        ) : (
          gateRows.map(({ gateId, eventsForGate, hasConflict }) => (
            <div key={gateId} className={`rounded-2xl border p-3 bg-slate-950 ${hasConflict ? 'border-rose-600/80' : 'border-slate-800'}`}>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">Gate {gateId}</span>
                  {hasConflict && (
                    <span className="flex items-center gap-1 text-rose-400 font-semibold text-[11px]">
                      <AlertTriangle className="w-3 h-3" /> Conflict
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-500">{eventsForGate.length} event{eventsForGate.length === 1 ? '' : 's'}</span>
              </div>

              <div className="relative h-10 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
                {eventsForGate.length === 0 ? (
                  <div className="absolute inset-0 flex items-center justify-center text-[11px] text-slate-500">No assigned events</div>
                ) : (
                  eventsForGate.map((event, idx) => (
                    <div
                      key={`${gateId}-${event.flightId}-${idx}`}
                      className="absolute top-1/2 h-7 -translate-y-1/2 rounded-full bg-sky-500/80 border border-sky-400 shadow-sm"
                      style={getTimelineStyle(event.time)}
                      title={`${event.flightId} • ${event.status} • ${formatTime(event.time)}`}
                    />
                  ))
                )}
              </div>

              <div className="mt-3 grid gap-2 text-[11px] text-slate-300">
                {eventsForGate.slice(0, 3).map((event, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <div className="truncate">
                      <span className="font-semibold text-slate-100">{event.flightId}</span>
                      <span className="text-slate-500"> · {event.status}</span>
                    </div>
                    <span className="text-slate-400">{formatTime(event.time)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
