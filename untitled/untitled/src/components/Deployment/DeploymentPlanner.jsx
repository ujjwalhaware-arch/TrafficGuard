import React, { useState } from 'react';
import { Users, ShieldAlert, Zap, AlertTriangle, Sparkles, Plus, Minus, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
export const DeploymentPlanner = ({ locations, officers, onUpdateLocationPolice, onAutoOptimizeDeployment, onSelectLocation, }) => {
    const [filterZone, setFilterZone] = useState('ALL');
    const totalDeployed = locations.reduce((sum, l) => sum + l.policeCoverage, 0) + 44;
    const availableOfficers = officers.filter(o => o.status === 'Available').length + 30;
    const totalRequired = locations.reduce((sum, l) => sum + Math.max(0, l.recommendedOfficers - l.policeCoverage), 0);
    const zones = ['ALL', 'Central', 'North', 'South', 'East', 'West', 'MIHAN Industrial'];
    const filteredLocations = locations.filter((l) => filterZone === 'ALL' || l.zone === filterZone);
    // Sort by risk score descending
    const sortedLocations = [...filteredLocations].sort((a, b) => b.riskScore - a.riskScore);
    const handleExecuteAuto = () => {
        onAutoOptimizeDeployment();
        confetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
    };
    return (<div className="space-y-4">
      {/* Top Banner & Allocation Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Available */}
        <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Available Reserve</span>
            <span className="text-2xl font-bold font-mono text-yellow-400 mt-0.5 block">
              {availableOfficers}
            </span>
            <span className="text-[10px] text-slate-500">Ready for assignment</span>
          </div>
          <div className="p-2.5 rounded bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
            <Users className="w-5 h-5"/>
          </div>
        </div>

        {/* Currently Deployed */}
        <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Currently Deployed</span>
            <span className="text-2xl font-bold font-mono text-blue-400 mt-0.5 block">
              {totalDeployed}
            </span>
            <span className="text-[10px] text-slate-500">Across 126 active city sectors</span>
          </div>
          <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <CheckCircle2 className="w-5 h-5"/>
          </div>
        </div>

        {/* Officers Required */}
        <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Deficit Demand Gap</span>
            <span className="text-2xl font-bold font-mono text-red-400 mt-0.5 block">
              +{totalRequired}
            </span>
            <span className="text-[10px] text-slate-500">For 100% optimal coverage</span>
          </div>
          <div className="p-2.5 rounded bg-red-500/10 border border-red-500/20 text-red-400">
            <ShieldAlert className="w-5 h-5"/>
          </div>
        </div>
      </div>

      {/* Action Bar & Algorithm Trigger */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Zap className="w-4 h-4"/>
          </div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span>Optimized Force Allocation Engine</span>
              <span className="text-[9px] font-mono bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded border border-blue-500/30">
                Greedy Risk-Knapsack
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Prioritizes high-risk hotspots, eliminates unmanned critical corridors, and balances force limits.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Zone Filter */}
          <select value={filterZone} onChange={(e) => setFilterZone(e.target.value)} className="bg-[#0c162d] border border-slate-800 text-xs text-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:border-blue-500">
            {zones.map((z) => (<option key={z} value={z}>
                Zone: {z}
              </option>))}
          </select>

          {/* Execute Button */}
          <button onClick={handleExecuteAuto} id="btn-execute-auto-allocation" className="flex-1 md:flex-none flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded transition-colors cursor-pointer">
            <Sparkles className="w-3.5 h-3.5"/>
            <span>Auto-Allocate Deployment</span>
          </button>
        </div>
      </div>

      {/* Main Deployment Matrix Table */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg shadow-xl overflow-hidden">
        <div className="p-3 bg-[#0c162d] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-blue-400"/>
            <span className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">
              Live Sector Deployment Matrix ({sortedLocations.length} Junctions)
            </span>
          </div>
          <span className="text-[10px] text-slate-400">
            Click + / - to manually override
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0c162d]/60 text-slate-400 border-b border-slate-800 text-[10px] uppercase tracking-wider font-mono font-semibold">
                <th className="py-2.5 px-3"># Location</th>
                <th className="py-2.5 px-3">Zone</th>
                <th className="py-2.5 px-3">Risk Score</th>
                <th className="py-2.5 px-3">Current Officers</th>
                <th className="py-2.5 px-3">AI Recommended</th>
                <th className="py-2.5 px-3">Difference</th>
                <th className="py-2.5 px-3">Operational Status</th>
                <th className="py-2.5 px-3 text-right">Manual Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sortedLocations.map((loc, idx) => {
            const diff = loc.recommendedOfficers - loc.policeCoverage;
            const isHighUnmanned = loc.riskLevel === 'HIGH' && loc.policeCoverage === 0;
            const isUndercovered = loc.policeCoverage < loc.recommendedOfficers;
            return (<tr key={loc.id} className={`hover:bg-slate-800/40 transition-colors ${isHighUnmanned ? 'bg-red-950/20' : ''}`}>
                    {/* Location Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500 text-[11px]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <button onClick={() => onSelectLocation(loc.id)} className="font-bold text-white hover:text-cyan-400 text-left transition-colors cursor-pointer">
                            {loc.name}
                          </button>
                          <span className="text-[11px] text-slate-400 block font-normal">
                            {loc.marathiName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Zone */}
                    <td className="py-3 px-3 text-slate-300">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] text-slate-300 border border-slate-700">
                        {loc.zone}
                      </span>
                    </td>

                    {/* Risk Score */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono font-extrabold text-sm ${loc.riskLevel === 'HIGH'
                    ? 'text-red-400'
                    : loc.riskLevel === 'MEDIUM'
                        ? 'text-amber-400'
                        : 'text-emerald-400'}`}>
                          {loc.riskScore}
                        </span>
                        <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded uppercase ${loc.riskLevel === 'HIGH'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : loc.riskLevel === 'MEDIUM'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'}`}>
                          {loc.riskLevel}
                        </span>
                      </div>
                    </td>

                    {/* Current Officers */}
                    <td className="py-3 px-3 font-mono font-bold text-white">
                      <span className={`px-2 py-1 rounded text-xs ${loc.policeCoverage === 0
                    ? 'bg-red-950/80 text-red-400 border border-red-700 font-extrabold'
                    : 'bg-slate-800 text-slate-200'}`}>
                        {loc.policeCoverage} Officer{loc.policeCoverage === 1 ? '' : 's'}
                      </span>
                    </td>

                    {/* Recommended */}
                    <td className="py-3 px-3 font-mono font-extrabold text-cyan-400">
                      <span className="px-2 py-1 rounded bg-cyan-950/50 border border-cyan-500/40 text-xs">
                        {loc.recommendedOfficers} Officers
                      </span>
                    </td>

                    {/* Difference */}
                    <td className="py-3 px-3 font-mono font-bold">
                      {diff > 0 ? (<span className="text-red-400 bg-red-950/50 px-2 py-0.5 rounded border border-red-800/40">
                          +{diff} Required
                        </span>) : diff < 0 ? (<span className="text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-800/40">
                          {diff} (Surplus)
                        </span>) : (<span className="text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                          0 (Balanced)
                        </span>)}
                    </td>

                    {/* Operational Status */}
                    <td className="py-3 px-4">
                      {isHighUnmanned ? (<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600/30 text-red-200 border border-red-500 font-bold text-[11px] animate-pulse">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-400"/>
                          ⚠️ HIGH PRIORITY — CURRENTLY UNMANNED
                        </span>) : isUndercovered ? (<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-semibold">
                          ⚠️ Under-covered
                        </span>) : diff < 0 ? (<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[11px]">
                          ✓ Surplus Coverage
                        </span>) : (<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold">
                          ✓ Optimal Deployment
                        </span>)}
                    </td>

                    {/* Manual Controls */}
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
                        <button onClick={() => onUpdateLocationPolice(loc.id, Math.max(0, loc.policeCoverage - 1))} title="Reduce 1 Officer" className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors">
                          <Minus className="w-3 h-3"/>
                        </button>
                        <span className="font-mono font-bold text-xs text-cyan-400 px-1.5 min-w-[20px] text-center">
                          {loc.policeCoverage}
                        </span>
                        <button onClick={() => onUpdateLocationPolice(loc.id, loc.policeCoverage + 1)} title="Deploy 1 Officer" className="w-6 h-6 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm">
                          <Plus className="w-3 h-3"/>
                        </button>
                      </div>
                    </td>
                  </tr>);
        })}
            </tbody>
          </table>
        </div>
      </div>
    </div>);
};
