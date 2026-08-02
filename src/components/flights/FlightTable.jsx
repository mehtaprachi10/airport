import React, { useState } from 'react';
import { Search, Filter, ChevronRight, Plane } from 'lucide-react';
import { Badge } from '../common/Badge';
import { useSimulationStore } from '../../store/useSimulationStore';

export const FlightTable = ({ flights = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const { setSelectedFlightId, selectedFlightId } = useSimulationStore();

  /**
   * Accesses properties by key name OR fallback column index
   */
  const extractVal = (row, possibilities, indexFallback, defaultVal) => {
    if (!row) return defaultVal;

    // 1. Search key names
    const keys = Object.keys(row);
    for (const k of keys) {
      const cleanK = k.toLowerCase().replace(/[^a-z0-9]/g, '');
      for (const p of possibilities) {
        const cleanP = p.toLowerCase().replace(/[^a-z0-9]/g, '');
        if ((cleanK === cleanP || cleanK.includes(cleanP)) && row[k] !== null && row[k] !== undefined && row[k] !== '') {
          return String(row[k]);
        }
      }
    }

    // 2. Index Fallback (if keys are ['0', '1', '2'...])
    if (indexFallback !== undefined && row[indexFallback] !== undefined && row[indexFallback] !== null) {
      return String(row[indexFallback]);
    }

    return defaultVal;
  };

  const getFlightNumber = (f) => extractVal(f, ['flight_id', 'flight_number', 'flight', 'id'], 0, 'FL-UNKNOWN');
  const getOrigin = (f) => extractVal(f, ['origin', 'from', 'src', 'dep_airport'], 1, 'BOM');
  const getDestination = (f) => extractVal(f, ['destination', 'dest', 'to', 'arr_airport'], 2, 'DEL');
  const getGate = (f) => extractVal(f, ['gate_id', 'gate', 'assigned_gate'], 3, 'TBD');
  const getSchedule = (f) => extractVal(f, ['scheduled_departure', 'scheduled_time', 'time'], 4, '10:30 AM');
  const getStatus = (f) => extractVal(f, ['status', 'flight_status', 'state'], 5, 'Scheduled');

  const filteredFlights = flights.filter((f) => {
    const flightNum = getFlightNumber(f).toLowerCase();
    const orig = getOrigin(f).toLowerCase();
    const dest = getDestination(f).toLowerCase();
    const status = getStatus(f);

    const matchesSearch =
      flightNum.includes(searchTerm.toLowerCase()) ||
      orig.includes(searchTerm.toLowerCase()) ||
      dest.includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full shadow-xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex flex-wrap gap-3 justify-between items-center bg-slate-950/80">
        <div className="flex items-center gap-2">
          <Plane className="w-5 h-5 text-sky-400" />
          <h3 className="font-mono font-bold text-slate-200 text-sm tracking-wider uppercase">
            Flight Schedule Monitor <span className="text-sky-400">({filteredFlights.length})</span>
          </h3>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search Flight #, Origin, Dest..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-300 focus:outline-none font-mono cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900 text-slate-300">All Statuses</option>
              <option value="On Time" className="bg-slate-900 text-slate-300">On Time</option>
              <option value="Boarding" className="bg-slate-900 text-slate-300">Boarding</option>
              <option value="Delayed" className="bg-slate-900 text-slate-300">Delayed</option>
              <option value="Cancelled" className="bg-slate-900 text-slate-300">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-y-auto flex-1">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800 sticky top-0 z-10">
            <tr>
              <th className="p-3">Flight</th>
              <th className="p-3">Route (Origin → Dest)</th>
              <th className="p-3">Gate</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Drilldown</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {filteredFlights.length > 0 ? (
              filteredFlights.map((flight, idx) => {
                const flightId = getFlightNumber(flight);
                const isSelected = selectedFlightId === flightId;

                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedFlightId(flightId)}
                    className={`hover:bg-slate-800/50 transition cursor-pointer select-none ${
                      isSelected ? 'bg-sky-950/40 border-l-4 border-sky-400' : ''
                    }`}
                  >
                    <td className="p-3 font-bold text-sky-400">{flightId}</td>
                    <td className="p-3 text-slate-200">
                      {getOrigin(flight)} <span className="text-sky-500 font-bold">→</span> {getDestination(flight)}
                    </td>
                    <td className="p-3 text-slate-300">
                      <span className="bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                        Gate {getGate(flight)}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{getSchedule(flight)}</td>
                    <td className="p-3">
                      <Badge status={getStatus(flight)}>{getStatus(flight)}</Badge>
                    </td>
                    <td className="p-3 text-right">
                      <ChevronRight className={`w-4 h-4 inline transition ${isSelected ? 'text-sky-400 translate-x-1' : 'text-slate-600'}`} />
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-500 font-mono">
                  No flight records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};