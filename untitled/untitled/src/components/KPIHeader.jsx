import React from 'react';
import { AlertTriangle, AlertOctagon, Users, Timer, TrendingUp, TrendingDown } from 'lucide-react';
export const KPIHeader = ({ highRiskCount, activeIncidentsCount, availableOfficers, avgResponseTime, highRiskDiff = 3, incidentsDiff = 2, }) => {
    return (<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-4">
      {/* Card 1: High Risk Locations */}
      <div id="kpi-high-risk" className="bg-[#1c1e28] border border-[#2a2c38] p-3 rounded-lg shadow-xl relative overflow-hidden transition-all group">
        <div className="text-[10px] uppercase font-bold text-[#6b6a68] mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono">
            <AlertTriangle className="w-3 h-3 text-red-500"/>
            High Risk Locations
          </span>
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-bold font-mono text-red-500">
            {highRiskCount}
          </div>
          <div className="flex items-center text-[10px] font-semibold text-red-400 font-mono">
            <TrendingUp className="w-2.5 h-2.5 mr-1"/>
            <span>↑ {highRiskDiff} vs yest.</span>
          </div>
        </div>
        <div className="text-[10px] text-[#9b9a97] mt-1 flex items-center justify-between">
          <span>Requires ≥3 officers</span>
          <span className="text-red-400 font-mono">Critical priority</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600/30"></div>
      </div>

      {/* Card 2: Active Incidents */}
      <div id="kpi-active-incidents" className="bg-[#1c1e28] border border-[#2a2c38] p-3 rounded-lg shadow-xl relative overflow-hidden transition-all group">
        <div className="text-[10px] uppercase font-bold text-[#6b6a68] mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono">
            <AlertOctagon className="w-3 h-3 text-orange-500"/>
            Active Incidents
          </span>
          <span className="text-[9px] font-mono text-[#d4a843] bg-[#d4a843]/10 px-1 py-0.2 rounded border border-[#d4a843]/30">
            LIVE ALERT
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-bold font-mono text-[#d4a843]">
            {activeIncidentsCount}
          </div>
          <div className="flex items-center text-[10px] font-semibold text-[#d4a843] font-mono">
            <TrendingUp className="w-2.5 h-2.5 mr-1"/>
            <span>↑ {incidentsDiff} last hr</span>
          </div>
        </div>
        <div className="text-[10px] text-[#9b9a97] mt-1 flex items-center justify-between">
          <span>Accidents & blocks</span>
          <span className="text-[#d4a843] font-mono">Actionable</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d4a843]/30"></div>
      </div>

      {/* Card 3: Available Officers */}
      <div id="kpi-available-officers" className="bg-[#1c1e28] border border-[#2a2c38] p-3 rounded-lg shadow-xl relative overflow-hidden transition-all group">
        <div className="text-[10px] uppercase font-bold text-[#6b6a68] mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono">
            <Users className="w-3 h-3 text-[#d4a843]"/>
            Available Officers
          </span>
          <span className="text-[9px] font-mono text-[#9b9a97] bg-[#22242f] px-1 py-0.2 rounded border border-[#2a2c38]">
            SHIFT A
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-bold font-mono text-[#d4a843]">
            {availableOfficers}
          </div>
          <div className="flex items-center text-[10px] font-semibold text-[#9b9a97] font-mono">
            <span>64% of force</span>
          </div>
        </div>
        <div className="text-[10px] text-[#9b9a97] mt-1 flex items-center justify-between">
          <span>Ready to deploy</span>
          <span className="text-[#d4a843] font-mono">QRT & Reserves</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d4a843]/20"></div>
      </div>

      {/* Card 4: Average Response Time */}
      <div id="kpi-response-time" className="bg-[#1c1e28] border border-[#2a2c38] p-3 rounded-lg shadow-xl relative overflow-hidden transition-all group">
        <div className="text-[10px] uppercase font-bold text-[#6b6a68] mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono">
            <Timer className="w-3 h-3 text-emerald-500"/>
            Avg. Response Time
          </span>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 px-1 py-0.2 rounded border border-emerald-800/40 font-bold">
            PATROL READY
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-bold font-mono text-emerald-500">
            {avgResponseTime.toFixed(1)} <span className="text-xs font-normal text-[#9b9a97]">min</span>
          </div>
          <div className="flex items-center text-[10px] font-semibold text-emerald-400 font-mono">
            <TrendingDown className="w-2.5 h-2.5 mr-1"/>
            <span>↓ 2.1m faster</span>
          </div>
        </div>
        <div className="text-[10px] text-[#9b9a97] mt-1 flex items-center justify-between">
          <span>Baseline: 18.5m</span>
          <span className="text-emerald-400 font-mono">33% Faster</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-600/30"></div>
      </div>
    </div>);
};
