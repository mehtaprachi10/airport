import React from 'react';
import { Search, Filter, RotateCcw, Plane } from 'lucide-react';

export const FlightFilters = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  terminalFilter,
  setTerminalFilter,
  onResetFilters,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4 flex flex-wrap gap-3 items-center justify-between shadow-lg font-mono text-xs">
      {/* Left: Search Bar */}
      <div className="relative flex-1 min-w-[240px]">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
        <input
          type="text"
          placeholder="Search Flight #, Origin, Destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
        />
      </div>

      {/* Right: Dropdown Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Status Filter */}
        <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent text-slate-300 focus:outline-none cursor-pointer font-mono"
          >
            <option value="ALL" className="bg-slate-900 text-slate-300">All Statuses</option>
            <option value="On Time" className="bg-slate-900 text-slate-300">On Time</option>
            <option value="Boarding" className="bg-slate-900 text-slate-300">Boarding</option>
            <option value="Delayed" className="bg-slate-900 text-slate-300">Delayed</option>
            <option value="Cancelled" className="bg-slate-900 text-slate-300">Cancelled</option>
          </select>
        </div>

        {/* Optional Terminal Filter */}
        {setTerminalFilter && (
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5">
            <Plane className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={terminalFilter || 'ALL'}
              onChange={(e) => setTerminalFilter(e.target.value)}
              className="bg-transparent text-slate-300 focus:outline-none cursor-pointer font-mono"
            >
              <option value="ALL" className="bg-slate-900 text-slate-300">All Terminals</option>
              <option value="T1" className="bg-slate-900 text-slate-300">Terminal 1</option>
              <option value="T2" className="bg-slate-900 text-slate-300">Terminal 2</option>
            </select>
          </div>
        )}

        {/* Reset Button */}
        <button
          onClick={onResetFilters}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition flex items-center gap-1"
          title="Reset All Filters"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </div>
  );
};