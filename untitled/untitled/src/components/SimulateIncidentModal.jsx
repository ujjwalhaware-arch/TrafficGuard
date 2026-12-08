import React, { useState } from 'react';
import { Radio, X, Car, AlertOctagon, Flame, ShieldAlert, TrafficCone, Zap, Users } from 'lucide-react';
export const SimulateIncidentModal = ({ isOpen, onClose, locations, onTriggerSimulation, }) => {
    const [selectedLocationId, setSelectedLocationId] = useState(locations[0]?.id || 'loc-sitabuldi');
    const [incidentType, setIncidentType] = useState('Accident');
    const [severity, setSeverity] = useState('High');
    const [customDesc, setCustomDesc] = useState('');
    if (!isOpen)
        return null;
    const incidentTypes = [
        {
            type: 'Accident',
            icon: Car,
            defaultDesc: 'Multi-vehicle collision blocking 2 lanes. Immediate ambulance & tow unit required.',
            severity: 'Critical',
        },
        {
            type: 'Road Obstruction',
            icon: AlertOctagon,
            defaultDesc: 'Overhead high-tension cable snap and stalled container truck on central carriageway.',
            severity: 'High',
        },
        {
            type: 'Heavy Congestion',
            icon: Flame,
            defaultDesc: 'Unprecedented market shopping vehicular gridlock spilling over to feeder flyover.',
            severity: 'High',
        },
        {
            type: 'Signal Failure',
            icon: Zap,
            defaultDesc: 'Junction traffic signal controller power failure. Total manual intersection takeover needed.',
            severity: 'High',
        },
        {
            type: 'Illegal Parking',
            icon: ShieldAlert,
            defaultDesc: 'Commercial wholesale delivery vans double-parked, reducing corridor to single file.',
            severity: 'Medium',
        },
        {
            type: 'Public Event',
            icon: Users,
            defaultDesc: 'Spontaneous public rally & festival gathering moving through main junction.',
            severity: 'Medium',
        },
        {
            type: 'Road Work',
            icon: TrafficCone,
            defaultDesc: 'Emergency water main pipeline excavation without prior traffic police clearance.',
            severity: 'Low',
        },
    ];
    const handleTypeSelect = (item) => {
        setIncidentType(item.type);
        setSeverity(item.severity);
        setCustomDesc(item.defaultDesc);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const finalDesc = customDesc.trim() || incidentTypes.find(t => t.type === incidentType)?.defaultDesc || 'Incident reported';
        onTriggerSimulation({
            locationId: selectedLocationId,
            type: incidentType,
            severity: severity,
            description: finalDesc,
        });
        onClose();
    };
    const selectedLoc = locations.find(l => l.id === selectedLocationId);
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-red-600/20 border border-red-500/40 text-red-400">
              <Radio className="w-5 h-5 animate-pulse"/>
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Dynamic Incident Simulator</h3>
              <p className="text-[11px] text-slate-400">
                Trigger simulated live traffic events to test dynamic risk recalculation & AI redeployment
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
            <X className="w-4 h-4"/>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 text-xs">
          {/* Target Location */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
              Target Nagpur Location:
            </label>
            <select value={selectedLocationId} onChange={(e) => setSelectedLocationId(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500 font-semibold">
              {locations.map((loc) => (<option key={loc.id} value={loc.id}>
                  {loc.name} ({loc.zone} Zone) — Current Risk: {loc.riskScore}/100
                </option>))}
            </select>
            {selectedLoc && (<div className="mt-1.5 text-[11px] text-slate-400 flex items-center justify-between bg-slate-950/60 p-2 rounded border border-slate-800">
                <span>Current Police Coverage: <strong className="text-white">{selectedLoc.policeCoverage} Officers</strong></span>
                <span>Current Status: <strong className="text-amber-400">{selectedLoc.status}</strong></span>
              </div>)}
          </div>

          {/* Incident Type Grid */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
              Select Incident Event Type:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {incidentTypes.map((item) => {
            const Icon = item.icon;
            const isSelected = incidentType === item.type;
            return (<button type="button" key={item.type} onClick={() => handleTypeSelect(item)} className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${isSelected
                    ? 'bg-blue-600/30 border-cyan-400 text-white shadow-md shadow-cyan-950'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800'}`}>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`}/>
                    <span className="font-semibold text-[11px] truncate">{item.type}</span>
                  </button>);
        })}
            </div>
          </div>

          {/* Severity & Custom Description */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
                Severity Level:
              </label>
              <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500 font-semibold">
                <option value="Critical">🔴 Critical (+25 Risk)</option>
                <option value="High">🟠 High (+18 Risk)</option>
                <option value="Medium">🟡 Medium (+12 Risk)</option>
                <option value="Low">🟢 Low (+6 Risk)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
                Incident Description:
              </label>
              <input type="text" value={customDesc} onChange={(e) => setCustomDesc(e.target.value)} placeholder="Enter incident scenario details..." className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"/>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3.5 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-semibold cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-lg shadow-red-950/50 flex items-center gap-1.5 cursor-pointer transform active:scale-95">
              <Radio className="w-3.5 h-3.5 animate-pulse"/>
              <span>Broadcast Live Incident</span>
            </button>
          </div>
        </form>
      </div>
    </div>);
};
