import React from 'react';
import { ShieldCheck, Timer, AlertTriangle, Zap, Activity, Info } from 'lucide-react';
export const BaselineComparison = ({ locations }) => {
    const highRisk = locations.filter(l => l.riskLevel === 'HIGH');
    const unmannedHighRisk = highRisk.filter(l => l.policeCoverage === 0).length;
    const undercoveredHighRisk = highRisk.filter(l => l.policeCoverage < l.recommendedOfficers).length;
    return (<div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl mb-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 border-b border-slate-800 gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Activity className="w-3.5 h-3.5"/>
          </div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span>Current Deployment vs AI Recommended Deployment</span>
              <span className="text-[9px] font-mono bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-500/30">
                +33% Efficiency Gain
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">
              Comparative benchmark of legacy static posting vs AI dynamic allocation
            </p>
          </div>
        </div>

        <div className="text-[9px] font-mono text-slate-400 bg-[#0c162d] px-2 py-0.5 rounded border border-slate-800 flex items-center gap-1 self-start sm:self-auto">
          <Info className="w-3 h-3 text-blue-400"/>
          <span>Simulated Metrics</span>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Legacy / Current Deployment Card */}
        <div className="bg-[#0c162d]/90 border border-slate-800 rounded-lg p-3 relative overflow-hidden">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 mb-2.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              Legacy Baseline Deployment
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700 font-mono">
              Static Shifts
            </span>
          </div>

          <div className="space-y-2.5 text-[11px]">
            {/* Metric 1 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Timer className="w-3 h-3 text-slate-400"/>
                  Average Response Time
                </span>
                <span className="font-mono font-bold text-slate-300">18.5 min</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-slate-500 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>

            {/* Metric 2 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-red-400"/>
                  Uncovered High-Risk Locations
                </span>
                <span className="font-mono font-bold text-red-400">5 Locations</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500/80 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>

            {/* Metric 3 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-yellow-400"/>
                  Coverage Efficiency
                </span>
                <span className="font-mono font-bold text-yellow-400">61%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500/80 rounded-full" style={{ width: '61%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommended Deployment Card */}
        <div className="bg-blue-950/20 border border-blue-500/30 rounded-lg p-3 relative overflow-hidden">
          <div className="flex items-center justify-between pb-1.5 border-b border-blue-500/20 mb-2.5">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-blue-400"/>
              AI Recommended Deployment
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono font-bold">
              Dynamic Optimization
            </span>
          </div>

          <div className="space-y-2.5 text-[11px]">
            {/* Metric 1 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Timer className="w-3 h-3 text-emerald-400"/>
                  Average Response Time
                </span>
                <span className="font-mono font-bold text-emerald-400">
                  12.4 min <span className="text-[9px] text-emerald-400 font-sans font-normal">(↓ 33% faster)</span>
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>

            {/* Metric 2 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-blue-400"/>
                  Uncovered High-Risk Locations
                </span>
                <span className="font-mono font-bold text-blue-300">
                  1 Location <span className="text-[9px] text-slate-400 font-sans font-normal">(80% reduction)</span>
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>

            {/* Metric 3 */}
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-blue-400"/>
                  Coverage Efficiency
                </span>
                <span className="font-mono font-bold text-blue-300">
                  88% <span className="text-[9px] text-emerald-400 font-sans font-normal">(+27% boost)</span>
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
};
