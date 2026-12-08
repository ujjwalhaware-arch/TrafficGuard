import React from 'react';
import { X, MapPin, Shield, Navigation, AlertTriangle, Clock } from 'lucide-react';

export const DeploymentAlertBanner = ({ alerts, onDismiss }) => {
    if (!alerts || alerts.length === 0) return null;

    return (
        <div className="fixed top-20 right-4 z-50 flex flex-col gap-3 max-w-sm w-full">
            {alerts.map((alert) => (
                <div
                    key={alert.id}
                    className="bg-[#0f1a2e] border-l-4 border-l-blue-500 border-y border-r border-blue-800/60 rounded-r-xl shadow-2xl p-4 flex gap-3 relative overflow-hidden"
                    style={{ animation: 'slideInRight 0.3s ease-out' }}
                >
                    {/* Glow background */}
                    <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />

                    {/* Icon */}
                    <div className="mt-0.5 flex-shrink-0">
                        <div className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                            <Shield size={18} className="text-blue-400 animate-pulse" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex justify-between items-start mb-1.5">
                            <h4 className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
                                🚔 Deployment Order
                            </h4>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); onDismiss(alert.id); }}
                                className="relative z-20 text-slate-400 hover:text-white hover:bg-slate-700/60 p-1 rounded-md transition-colors cursor-pointer"
                                title="Dismiss"
                            >
                                <X size={15} />
                            </button>
                        </div>

                        {/* Message */}
                        <p className="text-xs text-blue-200 font-semibold mb-2">
                            You have been deployed to <span className="text-white">{alert.locationName}</span>. Report immediately.
                        </p>

                        {/* Location info */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                            <MapPin size={11} className="text-blue-400" />
                            <span>{alert.locationName} {alert.marathiName ? `(${alert.marathiName})` : ''} • {alert.zone} Zone</span>
                        </div>

                        {/* Officers + Risk */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2 text-center">
                                <div className="text-lg font-black text-blue-300">{alert.officerCount}</div>
                                <div className="text-[10px] text-slate-400 font-semibold">Officers Assigned</div>
                            </div>
                            <div className={`border rounded-lg p-2 text-center ${
                                alert.riskLevel === 'HIGH'
                                    ? 'bg-red-500/10 border-red-500/30'
                                    : alert.riskLevel === 'MEDIUM'
                                    ? 'bg-amber-500/10 border-amber-500/30'
                                    : 'bg-emerald-500/10 border-emerald-500/30'
                            }`}>
                                <div className={`text-lg font-black ${
                                    alert.riskLevel === 'HIGH' ? 'text-red-400' :
                                    alert.riskLevel === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'
                                }`}>{alert.riskScore}</div>
                                <div className="text-[10px] text-slate-400 font-semibold">Risk Score</div>
                            </div>
                        </div>

                        {/* Action instruction */}
                        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-2 mb-2 flex items-start gap-1.5">
                            <AlertTriangle size={12} className="text-amber-400 mt-0.5 flex-shrink-0" />
                            <p className="text-[11px] text-amber-200 font-medium">
                                Immediately report to {alert.locationName}. Maintain traffic flow and report status back to Controller.
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                <Clock size={10} /> {alert.timestamp}
                            </span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                                alert.riskLevel === 'HIGH'
                                    ? 'bg-red-500/20 text-red-400 border-red-500/40'
                                    : alert.riskLevel === 'MEDIUM'
                                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                            }`}>
                                {alert.riskLevel} RISK
                            </span>
                        </div>
                    </div>
                </div>
            ))}

            <style>{`
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};
