import React from 'react';
import { BarChart, Bar, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { BarChart3, TrendingUp, Clock, PieChart as PieIcon, ShieldCheck } from 'lucide-react';
export const RiskAnalysisView = ({ locations, incidents }) => {
    // Chart 1: Risk by Location Bar Chart
    const riskByLocationData = [...locations]
        .sort((a, b) => b.riskScore - a.riskScore)
        .slice(0, 8)
        .map((l) => ({
        name: l.name.split(' ')[0],
        fullName: l.name,
        riskScore: l.riskScore,
        congestion: l.congestion,
        accidents: l.accidents,
    }));
    // Chart 2: Hourly Traffic Risk & Incidents (Nagpur 24-hour cycle)
    const hourlyRiskData = [
        { hour: '06:00', risk: 35, congestion: 30, incidents: 1 },
        { hour: '07:00', risk: 48, congestion: 45, incidents: 2 },
        { hour: '08:00', risk: 72, congestion: 75, incidents: 4 },
        { hour: '09:00', risk: 92, congestion: 95, incidents: 7 }, // Morning peak
        { hour: '10:00', risk: 88, congestion: 90, incidents: 6 },
        { hour: '11:00', risk: 76, congestion: 78, incidents: 4 },
        { hour: '12:00', risk: 65, congestion: 60, incidents: 3 },
        { hour: '13:00', risk: 58, congestion: 52, incidents: 2 },
        { hour: '14:00', risk: 62, congestion: 58, incidents: 2 },
        { hour: '15:00', risk: 68, congestion: 65, incidents: 3 },
        { hour: '16:00', risk: 75, congestion: 74, incidents: 4 },
        { hour: '17:00', risk: 85, congestion: 88, incidents: 6 },
        { hour: '18:00', risk: 94, congestion: 98, incidents: 8 }, // Evening peak
        { hour: '19:00', risk: 91, congestion: 92, incidents: 7 },
        { hour: '20:00', risk: 82, congestion: 80, incidents: 5 },
        { hour: '21:00', risk: 66, congestion: 60, incidents: 3 },
        { hour: '22:00', risk: 48, congestion: 40, incidents: 2 },
        { hour: '23:00', risk: 38, congestion: 28, incidents: 1 },
    ];
    // Chart 3: Incident Types Donut Chart
    const incidentTypeCount = {};
    incidents.forEach((i) => {
        incidentTypeCount[i.type] = (incidentTypeCount[i.type] || 0) + 1;
    });
    const incidentTypesData = [
        { name: 'Accidents', value: incidentTypeCount['Accident'] || 3, color: '#ef4444' },
        { name: 'Heavy Congestion', value: incidentTypeCount['Heavy Congestion'] || 4, color: '#f97316' },
        { name: 'Road Obstructions', value: incidentTypeCount['Road Obstruction'] || 2, color: '#f59e0b' },
        { name: 'Illegal Parking', value: incidentTypeCount['Illegal Parking'] || 3, color: '#38bdf8' },
        { name: 'Signal Failures', value: incidentTypeCount['Signal Failure'] || 2, color: '#a855f7' },
        { name: 'Public Events / Rallies', value: incidentTypeCount['Public Event'] || 1, color: '#10b981' },
    ];
    // Chart 4: Multi-Zone Risk Comparison
    const zoneAverages = ['Central', 'North', 'South', 'East', 'West', 'MIHAN Industrial'].map((z) => {
        const zoneLocs = locations.filter((l) => l.zone === z);
        const avgScore = zoneLocs.length
            ? Math.round(zoneLocs.reduce((sum, l) => sum + l.riskScore, 0) / zoneLocs.length)
            : 50;
        const avgCongestion = zoneLocs.length
            ? Math.round(zoneLocs.reduce((sum, l) => sum + l.congestion, 0) / zoneLocs.length)
            : 50;
        return { zone: z, avgScore, avgCongestion };
    });
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (<div className="bg-[#0c162d] border border-slate-800 p-2 rounded shadow-xl text-[11px] font-sans">
          <p className="font-bold text-white mb-1">{label}</p>
          {payload.map((p, i) => (<p key={i} style={{ color: p.color }} className="font-mono">
              {p.name}: {p.value}
            </p>))}
        </div>);
        }
        return null;
    };
    return (<div className="space-y-3">
      {/* Top Title Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <BarChart3 className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Nagpur Traffic Risk Analytics & Historical Trends</h2>
            <p className="text-[10px] text-slate-400">
              Correlating vehicular volume, diurnal rush cycles, violation spikes, and response efficacy
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block text-[10px] font-mono text-blue-400 bg-blue-950/60 border border-blue-500/30 px-2.5 py-0.5 rounded">
          Telemetry: Last 24h
        </span>
      </div>

      {/* Grid: Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Chart 1: Hourly Risk Curve (7 cols) */}
        <div className="lg:col-span-7 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400"/>
                Hourly Traffic Risk & Incident Density (24-Hour Cycle)
              </h3>
              <p className="text-[10px] text-slate-400">Dual peaks observed at 09:00 (Morning) and 18:00 (Evening rush)</p>
            </div>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyRiskData}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="congestionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                <XAxis dataKey="hour" stroke="#64748b" textAnchor="end" tick={{ fontSize: 10 }}/>
                <YAxis stroke="#64748b" tick={{ fontSize: 10 }}/>
                <Tooltip content={<CustomTooltip />}/>
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '6px' }}/>
                <Area type="monotone" dataKey="risk" name="Risk Index (0-100)" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#riskGrad)"/>
                <Area type="monotone" dataKey="congestion" name="Congestion Index" stroke="#3b82f6" strokeWidth={1.5} fillOpacity={1} fill="url(#congestionGrad)"/>
                <Line type="monotone" dataKey="incidents" name="Active Incidents" stroke="#f59e0b" strokeWidth={1.5} dot={{ r: 2 }}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Incident Types Donut (5 cols) */}
        <div className="lg:col-span-5 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                <PieIcon className="w-3.5 h-3.5 text-yellow-400"/>
                Incident Distribution by Category
              </h3>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={incidentTypesData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                    {incidentTypesData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color}/>))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-800 text-[10px]">
            {incidentTypesData.map((t, idx) => (<div key={idx} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: t.color }}></span>
                <span className="text-slate-300 truncate">{t.name}:</span>
                <span className="font-mono font-bold text-white">{t.value}</span>
              </div>))}
          </div>
        </div>
      </div>

      {/* Grid: Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Chart 3: Top Hotspots Risk vs Congestion (7 cols) */}
        <div className="lg:col-span-7 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-red-400"/>
                Risk Score vs Congestion Comparison (Top 8 Hotspots)
              </h3>
              <p className="text-[10px] text-slate-400">Comparing risk score with raw vehicular congestion index</p>
            </div>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskByLocationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }}/>
                <YAxis stroke="#64748b" tick={{ fontSize: 10 }}/>
                <Tooltip content={<CustomTooltip />}/>
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '6px' }}/>
                <Bar dataKey="riskScore" name="AI Risk Score" fill="#ef4444" radius={[3, 3, 0, 0]}/>
                <Bar dataKey="congestion" name="Congestion Level" fill="#3b82f6" radius={[3, 3, 0, 0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Zone Average Risk Index (5 cols) */}
        <div className="lg:col-span-5 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400"/>
                Zone-Wise Risk Exposure Index
              </h3>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zoneAverages} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                  <XAxis type="number" stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]}/>
                  <YAxis dataKey="zone" type="category" stroke="#64748b" tick={{ fontSize: 10 }} width={80}/>
                  <Tooltip content={<CustomTooltip />}/>
                  <Bar dataKey="avgScore" name="Avg Risk Score" fill="#3b82f6" radius={[0, 3, 3, 0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>);
};
