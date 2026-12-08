import React, { useState } from 'react';
import { FileText, Download, Printer, Shield, BarChart2, Users } from 'lucide-react';
export const ReportsView = ({ locations, incidents, officers }) => {
    const [selectedReportType, setSelectedReportType] = useState('daily-risk');
    const [isGenerated, setIsGenerated] = useState(true);
    const reportTypes = [
        {
            id: 'daily-risk',
            title: 'Daily Traffic Risk & Hotspot Assessment',
            description: 'Comprehensive risk index matrix, peak congestion timeframes, and high-danger junctions in Nagpur city.',
            icon: BarChart2,
        },
        {
            id: 'deployment',
            title: 'Police Force Deployment & Coverage Audit',
            description: 'Full audit of allocated vs recommended traffic officers, unmanned critical posts, and shift efficiency metrics.',
            icon: Users,
        },
        {
            id: 'incident-summary',
            title: 'Accidents & Emergency Incident Summary',
            description: 'Breakdown of collisions, road blockages, response times, and clearance durations.',
            icon: FileText,
        },
        {
            id: 'high-risk',
            title: 'Executive High-Risk Corridor Action Plan',
            description: 'Tactical summary for Traffic Police Commissioner on Sitabuldi, Sadar, Mankapur, and Dharampeth corridors.',
            icon: Shield,
        },
    ];
    const handleExportCSV = () => {
        let csvContent = 'data:text/csv;charset=utf-8,';
        csvContent += 'Location,Zone,Risk Score,Risk Level,Current Officers,Recommended Officers,Congestion Index,Status\n';
        locations.forEach((loc) => {
            csvContent += `"${loc.name}","${loc.zone}",${loc.riskScore},"${loc.riskLevel}",${loc.policeCoverage},${loc.recommendedOfficers},${loc.congestion},"${loc.status}"\n`;
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `Nagpur_Traffic_Report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    const handlePrint = () => {
        window.print();
    };
    return (<div className="space-y-3">
      {/* Top Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <FileText className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Nagpur Traffic Police Intelligence Reports</h2>
            <p className="text-[10px] text-slate-400">
              Automated briefing generator for Command HQ, Zonal DCPs, and Municipal Corporation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleExportCSV} className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#0c162d] hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold cursor-pointer transition-colors">
            <Download className="w-3.5 h-3.5 text-blue-400"/>
            <span>Export CSV</span>
          </button>
          <button onClick={handlePrint} className="flex items-center gap-1 px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow cursor-pointer transition-colors">
            <Printer className="w-3.5 h-3.5"/>
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Type Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {reportTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedReportType === type.id;
            return (<button key={type.id} onClick={() => setSelectedReportType(type.id)} className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${isSelected
                    ? 'bg-blue-600/20 border-blue-400 shadow-md shadow-blue-950/50'
                    : 'bg-[#141b2d] border-slate-800 hover:bg-slate-800'}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <div className={`p-1 rounded ${isSelected ? 'bg-blue-500/20 text-blue-300' : 'bg-[#0c162d] text-slate-400'}`}>
                  <Icon className="w-3.5 h-3.5"/>
                </div>
                <h4 className="font-bold text-xs text-white leading-tight">{type.title}</h4>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">{type.description}</p>
            </button>);
        })}
      </div>

      {/* Official Report Document Preview Canvas */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-4 shadow-xl space-y-4">
        {/* Document Header */}
        <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-300 font-mono font-bold text-sm shadow">
              NTP
            </div>
            <div>
              <h3 className="font-bold text-white text-xs font-mono uppercase tracking-wider">
                Nagpur City Traffic Police Headquarters
              </h3>
              <p className="text-[10px] text-slate-400">
                AI Automated Operations Briefing • Department of Traffic Control & Road Safety
              </p>
            </div>
          </div>

          <div className="text-right font-mono text-[10px] text-slate-400">
            <p>REF: NTP-AI/2026/08-17</p>
            <p>DATE: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
            <p className="text-emerald-400 font-semibold">STATUS: CERTIFIED</p>
          </div>
        </div>

        {/* Executive Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#0c162d] p-3 rounded-lg border border-slate-800 text-xs">
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Monitored Junctions</span>
            <span className="font-mono font-bold text-base text-white">126 Sectors</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Danger Nodes</span>
            <span className="font-mono font-bold text-base text-red-400">
              {locations.filter((l) => l.riskLevel === 'HIGH').length} Locations
            </span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Force Utilization</span>
            <span className="font-mono font-bold text-base text-blue-400">84.2%</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono">Avg Emergency Response</span>
            <span className="font-mono font-bold text-base text-emerald-400">12.4 Min</span>
          </div>
        </div>

        {/* High Risk Hotspots Table in Report */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-2">
            Priority Deployment Recommendations (Top Hotspots)
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-[#0c162d] text-slate-400 font-mono text-[10px] uppercase font-semibold">
                <tr>
                  <th className="p-2 border-b border-slate-800">Junction Name</th>
                  <th className="p-2 border-b border-slate-800">Zone</th>
                  <th className="p-2 border-b border-slate-800">Risk Score</th>
                  <th className="p-2 border-b border-slate-800">Current Coverage</th>
                  <th className="p-2 border-b border-slate-800">Recommended Force</th>
                  <th className="p-2 border-b border-slate-800">Primary Tactical Drivers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-[11px]">
                {locations.slice(0, 5).map((loc) => (<tr key={loc.id} className="hover:bg-slate-800/40">
                    <td className="p-2 font-bold text-white text-xs">{loc.name}</td>
                    <td className="p-2 text-slate-300">{loc.zone}</td>
                    <td className="p-2 font-mono font-bold text-red-400">{loc.riskScore}/100</td>
                    <td className="p-2 text-slate-200">{loc.policeCoverage} Officers</td>
                    <td className="p-2 font-bold text-blue-400">{loc.recommendedOfficers} Officers</td>
                    <td className="p-2 text-slate-300 text-[10px]">{loc.primaryReasons.join(', ')}</td>
                  </tr>))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Official Sign-off Notice */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
          <span>Generated by AI Decision Support Subsystem • Nagpur Smart City Surveillance</span>
          <span className="font-mono text-slate-300">Authorized: Deputy Commissioner of Police (Traffic)</span>
        </div>
      </div>
    </div>);
};
