import React, { useState } from 'react';
import { AlertOctagon, Search, Radio } from 'lucide-react';
export const IncidentsView = ({ incidents, locations, onOpenSimulateModal, onResolveIncident, onAssignOfficersToIncident, onSelectLocation, }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [severityFilter, setSeverityFilter] = useState('ALL');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const filteredIncidents = incidents.filter((inc) => {
        const matchesSearch = inc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inc.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inc.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSeverity = severityFilter === 'ALL' || inc.severity === severityFilter;
        const matchesStatus = statusFilter === 'ALL' || inc.status === statusFilter;
        return matchesSearch && matchesSeverity && matchesStatus;
    });
    return (<div className="space-y-3">
      {/* Top Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-orange-600/20 border border-orange-500/30 text-orange-400">
            <AlertOctagon className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <span>Nagpur Traffic Incidents & Emergency Log</span>
              <span className="text-[9px] font-mono bg-orange-500/20 text-orange-300 px-1.5 py-0.2 rounded border border-orange-500/30">
                {incidents.filter((i) => i.status !== 'Resolved').length} Active Emergencies
              </span>
            </h2>
            <p className="text-[10px] text-slate-400">
              Live dispatch board for collisions, blockages, signal outages, and traffic diversion mandates
            </p>
          </div>
        </div>

        <button onClick={onOpenSimulateModal} className="flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded border border-red-500/40 shadow cursor-pointer transition-colors">
          <Radio className="w-3.5 h-3.5 animate-pulse"/>
          <span>Simulate / Log Incident</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-2.5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-2.5">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <input type="text" placeholder="Search incident type, location, keyword..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-[#0c162d] border border-slate-800 rounded pl-8 pr-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"/>
        </div>

        {/* Severity & Status Dropdowns */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="bg-[#0c162d] border border-slate-800 text-xs text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-blue-500">
            <option value="ALL">Severity: All</option>
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-[#0c162d] border border-slate-800 text-xs text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-blue-500">
            <option value="ALL">Status: All</option>
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Incidents Table */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0c162d]/90 text-slate-400 border-b border-slate-800 text-[10px] font-mono uppercase font-semibold">
                <th className="py-2.5 px-3">Incident Type</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-2.5">Severity</th>
                <th className="py-2.5 px-3">Description & Impact</th>
                <th className="py-2.5 px-2.5">Officers Assigned</th>
                <th className="py-2.5 px-2.5">Reported Time</th>
                <th className="py-2.5 px-2.5">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredIncidents.length === 0 ? (<tr>
                  <td colSpan={8} className="py-6 text-center text-slate-500 text-xs">
                    No incidents match your filter criteria
                  </td>
                </tr>) : (filteredIncidents.map((inc) => {
            const isCrit = inc.severity === 'Critical' || inc.severity === 'High';
            const isMed = inc.severity === 'Medium';
            const isResolved = inc.status === 'Resolved';
            return (<tr key={inc.id} className={`hover:bg-slate-800/40 transition-colors ${isResolved ? 'opacity-50' : ''}`}>
                      {/* Type */}
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`p-1 rounded ${isCrit
                    ? 'bg-red-500/20 text-red-400'
                    : isMed
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-emerald-500/20 text-emerald-400'}`}>
                            <AlertOctagon className="w-3 h-3"/>
                          </span>
                          <span className="font-bold text-white text-xs">{inc.type}</span>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-2.5 px-3">
                        <button onClick={() => onSelectLocation(inc.locationId)} className="font-semibold text-slate-200 hover:text-blue-400 text-left transition-colors cursor-pointer text-xs">
                          {inc.locationName}
                        </button>
                      </td>

                      {/* Severity */}
                      <td className="py-2.5 px-2.5">
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold uppercase ${isCrit
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : isMed
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'}`}>
                          {inc.severity}
                        </span>
                      </td>

                      {/* Description */}
                      <td className="py-2.5 px-3 max-w-xs text-slate-300 text-[10px] leading-relaxed">
                        {inc.description}
                      </td>

                      {/* Assigned Officers */}
                      <td className="py-2.5 px-2.5 font-mono font-bold text-white">
                        <span className="bg-[#0c162d] px-1.5 py-0.5 rounded border border-slate-800 text-[10px]">
                          {inc.assignedOfficers} Officers
                        </span>
                      </td>

                      {/* Time */}
                      <td className="py-2.5 px-2.5 font-mono text-[10px] text-slate-400">
                        {inc.timestamp}
                      </td>

                      {/* Status */}
                      <td className="py-2.5 px-2.5">
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold ${isResolved
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : inc.status === 'In Progress'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                          {inc.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {!isResolved && (<>
                              <button onClick={() => onAssignOfficersToIncident(inc.id)} title="Deploy Additional Personnel" className="px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-semibold transition-colors cursor-pointer">
                                + Assign
                              </button>
                              <button onClick={() => onResolveIncident(inc.id)} title="Mark Incident Resolved" className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-semibold transition-colors cursor-pointer">
                                Resolve
                              </button>
                            </>)}
                        </div>
                      </td>
                    </tr>);
        }))}
            </tbody>
          </table>
        </div>
      </div>
    </div>);
};
