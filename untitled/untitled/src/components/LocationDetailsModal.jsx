import React from 'react';
import { X, MapPin, AlertTriangle, Camera, Plus, Minus, Bot } from 'lucide-react';
export const LocationDetailsModal = ({ location, onClose, onUpdatePolice, incidents, cctvFeeds, }) => {
    if (!location)
        return null;
    const locIncidents = incidents.filter((i) => i.locationId === location.id);
    const locCamera = cctvFeeds.find((c) => c.locationId === location.id);
    const isHigh = location.riskLevel === 'HIGH';
    const isMedium = location.riskLevel === 'MEDIUM';
    // Calculate Explainable AI point breakdown based on weights
    const congPoints = (location.congestion * 0.35).toFixed(1);
    const accPoints = (location.accidents * 0.25).toFixed(1);
    const violPoints = (location.violations * 0.15).toFixed(1);
    const obstPoints = (location.obstructions * 0.15).toFixed(1);
    const pedPoints = (location.pedestrians * 0.10).toFixed(1);
    const mitigationPoints = (location.policeCoverage * 4).toFixed(1);
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-[#141b2d] border border-slate-800 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-3 bg-[#0c162d] border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <MapPin className="w-3.5 h-3.5"/>
              </span>
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">{location.name}</h3>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#141b2d] text-slate-300 border border-slate-800 font-mono">
                {location.zone} Zone
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {location.marathiName} • GPS: {location.latitude.toFixed(4)}°N, {location.longitude.toFixed(4)}°E
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className={`font-mono text-xl font-bold ${isHigh ? 'text-red-400' : isMedium ? 'text-amber-400' : 'text-emerald-400'}`}>
                {location.riskScore}
                <span className="text-[10px] text-slate-400 font-normal">/100</span>
              </span>
              <div className={`text-[9px] font-mono font-bold uppercase tracking-wider ${isHigh ? 'text-red-400' : isMedium ? 'text-amber-400' : 'text-emerald-400'}`}>
                {location.riskLevel} RISK
              </div>
            </div>
            <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
              <X className="w-4 h-4"/>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-3 space-y-3 overflow-y-auto text-xs flex-1">
          {/* Explainable AI Score Decomposition */}
          <div className="bg-[#0c162d] p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
              <div className="flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-blue-400"/>
                <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px] font-mono">
                  Explainable AI (XAI) Risk Score Decomposition
                </span>
              </div>
              <span className="text-[9px] text-blue-400 font-mono">Weighted Sum Formulation</span>
            </div>

            <div className="space-y-2">
              {/* Factor 1: Congestion */}
              <div>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-400">Vehicular Congestion Density ({location.congestion}/100)</span>
                  <span className="font-mono font-bold text-blue-400">+{congPoints} pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-blue-400" style={{ width: `${location.congestion}%` }}></div>
                </div>
              </div>

              {/* Factor 2: Accidents */}
              <div>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-400">Historical Accident Blackspot ({location.accidents}/100)</span>
                  <span className="font-mono font-bold text-red-400">+{accPoints} pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-red-400" style={{ width: `${location.accidents}%` }}></div>
                </div>
              </div>

              {/* Factor 3: Violations */}
              <div>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-400">Traffic Violations & Signal Jumping ({location.violations}/100)</span>
                  <span className="font-mono font-bold text-amber-400">+{violPoints} pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-amber-400" style={{ width: `${location.violations}%` }}></div>
                </div>
              </div>

              {/* Factor 4: Obstructions */}
              <div>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-400">Road Obstructions & Metro Barricades ({location.obstructions}/100)</span>
                  <span className="font-mono font-bold text-orange-400">+{obstPoints} pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-orange-400" style={{ width: `${location.obstructions}%` }}></div>
                </div>
              </div>

              {/* Factor 5: Pedestrian */}
              <div>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-400">Pedestrian Exposure ({location.pedestrians}/100)</span>
                  <span className="font-mono font-bold text-emerald-400">+{pedPoints} pts</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-emerald-400" style={{ width: `${location.pedestrians}%` }}></div>
                </div>
              </div>

              {/* Police Mitigation Deduction */}
              {location.policeCoverage > 0 && (<div className="pt-1.5 border-t border-slate-800 flex justify-between text-[10px]">
                  <span className="text-emerald-400 font-semibold">
                    ✓ Police Presence Mitigation ({location.policeCoverage} Officers On-Site)
                  </span>
                  <span className="font-mono font-bold text-emerald-400">-{mitigationPoints} pts</span>
                </div>)}
            </div>
          </div>

          {/* Quick Police Deployment Adjustment */}
          <div className="bg-[#0c162d] p-3 rounded-lg border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-mono font-bold">
                Tactical Force Level
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-white font-bold text-xs">
                  {location.policeCoverage} Officer{location.policeCoverage === 1 ? '' : 's'} Deployed
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-blue-400 font-bold text-xs">Target: {location.recommendedOfficers}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#141b2d] p-1 rounded border border-slate-800">
              <button onClick={() => onUpdatePolice(location.id, Math.max(0, location.policeCoverage - 1))} className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer transition-colors" title="Reduce 1 Officer">
                <Minus className="w-3 h-3"/>
              </button>
              <span className="font-mono font-bold text-sm text-blue-400 px-1.5">
                {location.policeCoverage}
              </span>
              <button onClick={() => onUpdatePolice(location.id, location.policeCoverage + 1)} className="w-6 h-6 rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm" title="Deploy 1 Officer">
                <Plus className="w-3 h-3"/>
              </button>
            </div>
          </div>

          {/* Live Incident Status at Location */}
          {locIncidents.length > 0 && (<div className="bg-red-950/20 border border-red-500/30 rounded-lg p-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-red-400 mb-1">
                <AlertTriangle className="w-3.5 h-3.5"/>
                <span>Active Incident at this Sector</span>
              </div>
              {locIncidents.map((inc) => (<div key={inc.id} className="text-xs text-slate-300">
                  <span className="font-bold text-white">{inc.type}: </span>
                  {inc.description}
                  <div className="text-[9px] font-mono text-slate-400 mt-0.5">
                    Reported: {inc.timestamp} • Status: {inc.status}
                  </div>
                </div>))}
            </div>)}

          {/* Smart Camera Info */}
          {locCamera && (<div className="bg-[#0c162d] p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-3.5 h-3.5 text-blue-400"/>
                <div>
                  <span className="font-bold text-white block text-xs">{locCamera.cameraId} — Live Feed</span>
                  <span className="text-[10px] text-slate-400">
                    {locCamera.vehiclesPerMin} Veh/min • {locCamera.violationsCount} Violations Logged
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                Online
              </span>
            </div>)}
        </div>

        {/* Footer */}
        <div className="p-2.5 bg-[#0c162d] border-t border-slate-800 flex items-center justify-end">
          <button onClick={onClose} className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>);
};
