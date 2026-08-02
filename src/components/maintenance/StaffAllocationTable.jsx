import React, { useState } from 'react';
import { Users, Search, ShieldCheck, Clock, UserCheck } from 'lucide-react';
import { Badge } from '../common/Badge';

export const StaffAllocationTable = ({ staffShifts = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  // Defensive key accessors for flexible CSV headers
  const getStaffName = (s) => s.staff_name || s.name || s.employee_name || s.staff_id || 'Staff Member';
  const getRole = (s) => s.role || s.position || s.department || 'Operations';
  const getZone = (s) => s.zone_id || s.zone || s.terminal || s.gate_id || 'Terminal 1';
  const getShiftTime = (s) => s.shift_time || s.shift || s.hours || '08:00 - 16:00';
  const getStatus = (s) => s.status || s.shift_status || 'On Duty';

  // Filter staff based on search input and department role dropdown
  const filteredStaff = staffShifts.filter((s) => {
    const name = getStaffName(s).toLowerCase();
    const zone = getZone(s).toLowerCase();
    const role = getRole(s);

    const matchesSearch = name.includes(searchTerm.toLowerCase()) || zone.includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || role.toLowerCase() === roleFilter.toLowerCase();

    return matchesSearch && matchesRole;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full shadow-lg font-mono text-xs">
      {/* Header & Controls */}
      <div className="p-4 border-b border-slate-800 flex flex-wrap gap-3 justify-between items-center bg-slate-950/80">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-sky-400" />
          <h3 className="font-bold text-slate-200 uppercase tracking-wider">
            Ground Staff & Duty Allocation <span className="text-sky-400">({filteredStaff.length})</span>
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Search Box */}
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search Staff, Zone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Roles</option>
            <option value="Gate Agent">Gate Agent</option>
            <option value="Baggage Handler">Baggage Handler</option>
            <option value="Maintenance Engineer">Maintenance Engineer</option>
            <option value="Security Officer">Security Officer</option>
          </select>
        </div>
      </div>

      {/* Staff Table */}
      <div className="overflow-y-auto flex-1">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800 sticky top-0 z-10">
            <tr>
              <th className="p-3">Staff Name / ID</th>
              <th className="p-3">Role / Department</th>
              <th className="p-3">Assigned Zone</th>
              <th className="p-3">Shift Window</th>
              <th className="p-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredStaff.length > 0 ? (
              filteredStaff.map((staff, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-bold text-slate-100 flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-sky-400" />
                    {getStaffName(staff)}
                  </td>
                  <td className="p-3 text-slate-300">
                    <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                      {getRole(staff)}
                    </span>
                  </td>
                  <td className="p-3 text-amber-300 font-semibold">{getZone(staff)}</td>
                  <td className="p-3 text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    {getShiftTime(staff)}
                  </td>
                  <td className="p-3 text-right">
                    <Badge status={getStatus(staff)}>{getStatus(staff)}</Badge>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">
                  No staff allocation records found matching active filter parameters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};