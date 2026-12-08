import React, { useState } from 'react';
import { UserCheck, Search, Radio, Edit3, MapPin, Coffee } from 'lucide-react';
export const PersonnelView = ({ officers, locations, onReassignOfficer, canReassign, onRestOfficer }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [reassigningOfficerId, setReassigningOfficerId] = useState(null);
    const [targetLocationId, setTargetLocationId] = useState(locations[0]?.id || '');
    const filteredOfficers = officers.filter((o) => {
        const matchesSearch = o.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.badgeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (o.assignedLocationName && o.assignedLocationName.toLowerCase().includes(searchQuery.toLowerCase())) ||
            o.rank.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    const handleConfirmReassign = (officerId) => {
        onReassignOfficer(officerId, targetLocationId);
        setReassigningOfficerId(null);
    };
    return (<div className="space-y-3">
      {/* Top Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <UserCheck className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <span>Nagpur Traffic Police Duty Roster & Personnel Deployment</span>
              <span className="text-[9px] font-mono bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded border border-blue-500/30">
                Shift A (Morning)
              </span>
            </h2>
            <p className="text-[10px] text-slate-400">
              Active duty personnel status, post assignments, radio callsigns, and tactical reallocations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="bg-[#0c162d] border border-slate-800 px-2.5 py-1 rounded text-emerald-400 text-[11px]">
            Available: <strong>{officers.filter((o) => o.status === 'Available').length + 30}</strong>
          </span>
          <span className="bg-[#0c162d] border border-slate-800 px-2.5 py-1 rounded text-blue-400 text-[11px]">
            Deployed: <strong>{officers.filter((o) => o.status === 'Deployed').length + 44}</strong>
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-2.5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <input type="text" placeholder="Search officer name, badge #, rank, sector..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-[#0c162d] border border-slate-800 rounded pl-8 pr-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"/>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-[#0c162d] border border-slate-800 text-xs text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-blue-500">
            <option value="ALL">Status: All Personnel</option>
            <option value="Deployed">Deployed</option>
            <option value="Available">Available (Reserve)</option>
            <option value="On Break">On Break</option>
          </select>
        </div>
      </div>

      {/* Personnel Table */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0c162d]/90 text-slate-400 border-b border-slate-800 text-[10px] font-mono uppercase font-semibold">
                <th className="py-2.5 px-3">Officer & Badge</th>
                <th className="py-2.5 px-2.5">Rank</th>
                <th className="py-2.5 px-3">Current Station / Post</th>
                <th className="py-2.5 px-2.5">Duty Shift</th>
                <th className="py-2.5 px-2.5">Radio Call Sign</th>
                <th className="py-2.5 px-2.5">Status</th>
                {canReassign && <th className="py-2.5 px-3 text-right">Reassign Post</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredOfficers.map((officer) => {
            const isReassigning = reassigningOfficerId === officer.id;
            return (<tr key={officer.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Name & Badge */}
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center font-bold text-blue-300 font-mono text-[10px]">
                          {officer.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-white block text-xs">{officer.name}</span>
                          <span className="text-[9px] font-mono text-slate-400">
                            Badge: {officer.badgeNumber}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Rank */}
                    <td className="py-2.5 px-2.5">
                      <span className="px-1.5 py-0.5 rounded bg-[#0c162d] text-slate-300 text-[10px] font-semibold border border-slate-800">
                        {officer.rank}
                      </span>
                    </td>

                    {/* Assigned Location */}
                    <td className="py-2.5 px-3">
                      {isReassigning ? (<div className="flex items-center gap-1.5">
                          <select value={targetLocationId} onChange={(e) => setTargetLocationId(e.target.value)} className="bg-[#0c162d] border border-slate-700 text-xs text-white rounded px-2 py-1 focus:outline-none focus:border-blue-500">
                            {locations.map((loc) => (<option key={loc.id} value={loc.id}>
                                {loc.name}
                              </option>))}
                          </select>
                          <button onClick={() => handleConfirmReassign(officer.id)} className="px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold">
                            Save
                          </button>
                          <button onClick={() => setReassigningOfficerId(null)} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
                            ✕
                          </button>
                        </div>) : (<div className="flex items-center gap-1.5 text-slate-200">
                          <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0"/>
                          <span className="text-xs">{officer.assignedLocationName || 'Standby Reserve'}</span>
                        </div>)}
                    </td>

                    {/* Shift */}
                    <td className="py-2.5 px-2.5 font-mono text-[10px] text-slate-400">
                      {officer.shift}
                    </td>

                    {/* Radio Call Sign */}
                    <td className="py-2.5 px-2.5 font-mono text-[10px] text-blue-400 flex items-center gap-1">
                      <Radio className="w-3 h-3 text-blue-400"/>
                      <span>{officer.contact}</span>
                    </td>

                    {/* Status */}
                    <td className="py-2.5 px-2.5">
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold ${officer.status === 'Deployed'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : officer.status === 'Available'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : officer.status === 'On Rest'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                        {officer.status}
                      </span>
                    </td>

                    {/* Reassign & Rest Buttons */}
                    {canReassign && (
                      <td className="py-2.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {!isReassigning && (<button onClick={() => {
                            setReassigningOfficerId(officer.id);
                            if (officer.assignedLocationId)
                                setTargetLocationId(officer.assignedLocationId);
                          }} className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-semibold border border-slate-700 transition-colors cursor-pointer inline-flex items-center gap-1">
                              <Edit3 className="w-2.5 h-2.5 text-amber-400"/>
                              <span>Reassign</span>
                            </button>)}
                          {officer.status === 'Deployed' && (
                            <button onClick={() => onRestOfficer(officer.id)}
                              className="px-2 py-0.5 rounded bg-purple-900/40 hover:bg-purple-800/50 text-purple-300 hover:text-purple-100 text-[10px] font-semibold border border-purple-700/40 transition-colors cursor-pointer inline-flex items-center gap-1">
                              <Coffee className="w-2.5 h-2.5"/>
                              <span>Rest</span>
                            </button>
                          )}
                          {officer.status === 'On Rest' && (
                            <button onClick={() => onRestOfficer(officer.id)}
                              className="px-2 py-0.5 rounded bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-300 hover:text-emerald-100 text-[10px] font-semibold border border-emerald-700/40 transition-colors cursor-pointer inline-flex items-center gap-1">
                              <UserCheck className="w-2.5 h-2.5"/>
                              <span>Activate</span>
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>);
        })}
            </tbody>
          </table>
        </div>
      </div>
    </div>);
};
