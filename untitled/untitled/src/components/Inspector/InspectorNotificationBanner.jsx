import React from 'react';
import { AlertCircle, X, MapPin, ExternalLink, ShieldAlert, Users } from 'lucide-react';
export const InspectorNotificationBanner = ({ reports, onDismiss, onViewDetails }) => {
    if (reports.length === 0)
        return null;
    return (<div className="fixed top-20 right-4 z-50 flex flex-col gap-3 max-w-sm w-full">
      {reports.map((report) => (<div key={report.id} className="bg-[#1e293b] border-l-4 border-l-red-500 border-y border-r border-slate-700 rounded-r-lg shadow-2xl p-4 flex gap-4 animate-in slide-in-from-right relative overflow-hidden group">
          {/* Background danger glow */}
          <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          
          <div className="mt-1 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
              <ShieldAlert size={18} className="text-red-400 animate-pulse"/>
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-sm font-bold text-white leading-tight">🚨 Citizen Report Alert</h4>
              <button 
                type="button" 
                onClick={(e) => {
                  e.stopPropagation();
                  onDismiss(report.id);
                }} 
                className="relative z-20 text-slate-400 hover:text-white hover:bg-slate-700/60 p-1 rounded-md transition-colors cursor-pointer"
                title="Dismiss alert"
              >
                <X size={16}/>
              </button>
            </div>
            
            <p className="text-xs text-slate-300 mb-1.5">
              <span className="font-semibold text-red-300">{report.type}</span> — reported by <span className="text-amber-300 font-semibold">{report.citizenName || 'Citizen'}</span>
            </p>
            
            <div className="flex items-center gap-1 text-xs text-slate-400 mb-2 truncate">
              <MapPin size={12}/>
              <span className="truncate">{report.locationName} ({report.assignedZone} Zone)</span>
            </div>

            {/* Severity Badge */}
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                report.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/40' :
                report.severity === 'High' ? 'bg-orange-500/20 text-orange-400 border-orange-500/40' :
                report.severity === 'Medium' ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' :
                'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              }`}>
                {report.severity} Severity
              </span>
            </div>
            
            {/* Photo Evidence from Citizen */}
            {report.photoUrl && (<div className="mb-3 rounded-lg overflow-hidden border border-slate-700 max-h-40 bg-slate-800">
                <img src={report.photoUrl} alt="Citizen Evidence Photo" className="w-full h-full object-cover"/>
                <div className="bg-slate-900/90 px-2 py-1 text-[10px] text-slate-400 font-mono">
                  📸 Photo Evidence Attached by Citizen
                </div>
              </div>)}

            {/* Deploy Traffic Police Alert */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-2 mb-2">
              <div className="flex items-center gap-1.5 text-[11px] text-amber-300 font-bold">
                <Users size={12} className="text-amber-400"/>
                ⚡ Action Required: Deploy Traffic Police to {report.locationName}
              </div>
              <p className="text-[10px] text-amber-200/70 mt-0.5">
                Citizen has reported a problem here. Deploy Traffic Police immediately.
              </p>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500">{report.trackingId}</span>
              <button onClick={() => onViewDetails(report.id)} className="text-xs text-red-400 hover:text-red-300 font-medium flex items-center gap-1 transition-colors cursor-pointer">
                Deploy & View <ExternalLink size={12}/>
              </button>
            </div>
          </div>
        </div>))}
    </div>);
};
