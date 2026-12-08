import React from 'react';
import { AlertOctagon, ChevronRight, Clock, ArrowRight, Flame } from 'lucide-react';
export const RecentIncidentsTable = ({ incidents, locations, onSelectLocation, onViewLocationDetails, onViewAllIncidents, }) => {
    // Sort locations by risk score descending
    const rankedLocations = [...locations].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5);
    const recentIncidents = incidents.slice(0, 4);
    return (<div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
      {/* High-Risk Ranked Locations Table (7 cols) */}
      <div className="lg:col-span-7 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-red-500/10 border border-red-500/20 text-red-400">
                <Flame className="w-3.5 h-3.5"/>
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Ranked High-Risk Locations</h3>
                <p className="text-[10px] text-slate-400">Dynamic danger index based on congestion & collisions</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#0c162d]/70 text-slate-400 border-b border-slate-800 text-[10px] font-mono uppercase font-semibold">
                  <th className="py-2 px-2.5"># Location</th>
                  <th className="py-2 px-2.5">Risk Score</th>
                  <th className="py-2 px-2.5">Main Reasons</th>
                  <th className="py-2 px-2 text-center">Trend</th>
                  <th className="py-2 px-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {rankedLocations.map((loc, idx) => {
            const isHigh = loc.riskLevel === 'HIGH';
            const isMedium = loc.riskLevel === 'MEDIUM';
            return (<tr key={loc.id} className="hover:bg-slate-800/40 transition-colors">
                      {/* Rank & Name */}
                      <td className="py-2 px-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-500 text-[11px]">
                            {idx + 1}
                          </span>
                          <div>
                            <button onClick={() => onSelectLocation(loc.id)} className="font-bold text-white hover:text-blue-400 text-left transition-colors cursor-pointer text-xs">
                              {loc.name}
                            </button>
                            <span className="text-[10px] text-slate-400 block font-normal">
                              {loc.zone} Zone
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Risk Score */}
                      <td className="py-2 px-2.5">
                        <span className={`font-mono font-extrabold text-xs px-1.5 py-0.5 rounded ${isHigh
                    ? 'bg-red-950/80 text-red-400 border border-red-800/60'
                    : isMedium
                        ? 'bg-amber-950/80 text-amber-400 border border-amber-800/60'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60'}`}>
                          {loc.riskScore}
                        </span>
                      </td>

                      {/* Main Reasons */}
                      <td className="py-2 px-2.5 text-slate-300 text-[10px] max-w-[200px] truncate">
                        {loc.primaryReasons.slice(0, 2).join(', ')}
                      </td>

                      {/* Trend */}
                      <td className="py-2 px-2 text-center">
                        <span className="inline-flex items-center text-xs font-bold text-red-400">
                          ↑
                        </span>
                      </td>

                      {/* Action Details */}
                      <td className="py-2 px-2.5 text-right">
                        <button onClick={() => onViewLocationDetails(loc)} className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-[10px] font-semibold border border-slate-700 transition-colors cursor-pointer inline-flex items-center gap-1">
                          <span>Details</span>
                          <ChevronRight className="w-2.5 h-2.5 text-slate-400"/>
                        </button>
                      </td>
                    </tr>);
        })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Incidents Panel (5 cols) */}
      <div className="lg:col-span-5 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400">
                <AlertOctagon className="w-3.5 h-3.5"/>
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Recent Incidents Feed</h3>
                <p className="text-[10px] text-slate-400">Live automatic detections & radio reports</p>
              </div>
            </div>
            <button onClick={onViewAllIncidents} className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer transition-colors">
              <span>View All</span>
              <ArrowRight className="w-3 h-3"/>
            </button>
          </div>

          <div className="space-y-2">
            {recentIncidents.map((inc) => {
            const isCrit = inc.severity === 'Critical' || inc.severity === 'High';
            const isMed = inc.severity === 'Medium';
            return (<div key={inc.id} onClick={() => onSelectLocation(inc.locationId)} className="p-2 rounded bg-[#0c162d]/90 border border-slate-800/90 hover:border-slate-700 cursor-pointer transition-all flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <div className={`p-1 rounded mt-0.5 ${isCrit
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : isMed
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'}`}>
                      <AlertOctagon className="w-3 h-3"/>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-white">{inc.type}</span>
                        <span className={`text-[9px] font-mono font-bold px-1 py-0.2 rounded uppercase ${isCrit
                    ? 'bg-red-950 text-red-400 border border-red-800'
                    : isMed
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
                          {inc.severity}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                        {inc.locationName}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate max-w-[200px] sm:max-w-[240px]">
                        {inc.description}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-mono text-[9px] text-slate-400 flex items-center gap-1 justify-end">
                      <Clock className="w-2.5 h-2.5 text-slate-500"/>
                      {inc.timestamp}
                    </span>
                    <span className="text-[9px] font-mono font-semibold text-blue-400 mt-1 block">
                      {inc.status}
                    </span>
                  </div>
                </div>);
        })}
          </div>
        </div>
      </div>
    </div>);
};
