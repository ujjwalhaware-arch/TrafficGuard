import React from 'react';
import { CloudRain, Sun, CloudFog, Sparkles, Clock, AlertTriangle, ShieldAlert, Play, Pause, RotateCcw, ArrowRight } from 'lucide-react';

export const ScenarioSimulationBar = ({
    selectedWeather,
    onSelectWeather,
    selectedEvent,
    onSelectEvent,
    timeOfDay,
    onSelectTimeOfDay,
    isAutoSimulating,
    onToggleAutoSimulate,
    cascadingAlert,
    onAutoDeploySpillover,
    onResetSimulation
}) => {
    return (
        <div className="bg-[#12141d] border border-[#2a2c38] rounded-xl p-3.5 mb-4 shadow-2xl relative overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-500" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#2a2c38]">
                {/* Title & Description */}
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <Sparkles className="w-4 h-4 animate-pulse" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-white tracking-tight">
                                Nagpur Historical Traffic Pattern & Dynamic Simulation Engine
                            </h3>
                            <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40 px-2 py-0.5 rounded-full">
                                PREDICTIVE AI ACTIVE
                            </span>
                            <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                                LIVE OPEN-METEO WEATHER API
                            </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                            Simulates Nagpur road bottlenecks, monsoon waterlogging at underpasses, festival shopping rushes, and downstream cascading gridlocks.
                        </p>
                    </div>
                </div>

                {/* Simulation Action Controls */}
                <div className="flex items-center gap-2 self-end lg:self-auto">
                    <button
                        onClick={onToggleAutoSimulate}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                            isAutoSimulating
                                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 animate-pulse'
                                : 'bg-[#1c1e28] text-slate-300 hover:text-white border border-[#2a2c38]'
                        }`}
                    >
                        {isAutoSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                        <span>{isAutoSimulating ? 'Simulating Live Clock...' : 'Auto-Play Traffic Clock'}</span>
                    </button>

                    <button
                        onClick={onResetSimulation}
                        title="Reset to Normal Conditions"
                        className="p-1.5 rounded-lg bg-[#1c1e28] text-slate-400 hover:text-white border border-[#2a2c38] transition cursor-pointer"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Selectors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3">
                {/* 1. Time of Day Peak Hours Selector */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        <span>Peak Hour / Time Schedule</span>
                    </label>
                    <div className="grid grid-cols-4 gap-1 bg-[#090a0f] p-1 rounded-lg border border-[#2a2c38] text-[11px]">
                        <button
                            onClick={() => onSelectTimeOfDay('08:30 AM')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                timeOfDay === '08:30 AM' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            08:30 AM
                        </button>
                        <button
                            onClick={() => onSelectTimeOfDay('01:30 PM')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                timeOfDay === '01:30 PM' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            01:30 PM
                        </button>
                        <button
                            onClick={() => onSelectTimeOfDay('06:30 PM')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                timeOfDay === '06:30 PM' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            06:30 PM
                        </button>
                        <button
                            onClick={() => onSelectTimeOfDay('11:00 PM')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                timeOfDay === '11:00 PM' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            11:00 PM
                        </button>
                    </div>
                </div>

                {/* 2. Weather Condition Modifier */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1">
                        <CloudRain className="w-3 h-3 text-blue-400" />
                        <span>Weather Condition</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1 bg-[#090a0f] p-1 rounded-lg border border-[#2a2c38] text-[11px]">
                        <button
                            onClick={() => onSelectWeather('clear')}
                            className={`py-1 rounded font-semibold transition flex items-center justify-center gap-1 cursor-pointer ${
                                selectedWeather === 'clear' ? 'bg-amber-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            <Sun className="w-3 h-3 text-amber-300" />
                            <span>Clear</span>
                        </button>
                        <button
                            onClick={() => onSelectWeather('rain')}
                            className={`py-1 rounded font-semibold transition flex items-center justify-center gap-1 cursor-pointer ${
                                selectedWeather === 'rain' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            <CloudRain className="w-3 h-3 text-blue-300" />
                            <span>Rain/Flood</span>
                        </button>
                        <button
                            onClick={() => onSelectWeather('fog')}
                            className={`py-1 rounded font-semibold transition flex items-center justify-center gap-1 cursor-pointer ${
                                selectedWeather === 'fog' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            <CloudFog className="w-3 h-3 text-slate-300" />
                            <span>Dense Fog</span>
                        </button>
                    </div>
                </div>

                {/* 3. Event / Festival Rush Modifier */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-orange-400" />
                        <span>Festival / Event Scenario</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1 bg-[#090a0f] p-1 rounded-lg border border-[#2a2c38] text-[11px]">
                        <button
                            onClick={() => onSelectEvent('none')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                selectedEvent === 'none' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            Normal
                        </button>
                        <button
                            onClick={() => onSelectEvent('festival')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                selectedEvent === 'festival' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            🛕 Festival Rush
                        </button>
                        <button
                            onClick={() => onSelectEvent('vvip')}
                            className={`py-1 rounded font-semibold transition cursor-pointer ${
                                selectedEvent === 'vvip' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            🚨 VVIP Convoy
                        </button>
                    </div>
                </div>
            </div>

            {/* Predictive Cascading Alert Banner (Shown when cascading risk is detected) */}
            {cascadingAlert && (
                <div className="mt-3 bg-gradient-to-r from-rose-950/80 via-amber-950/60 to-slate-900 border border-rose-500/40 rounded-xl p-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs shadow-xl animate-pulse">
                    <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                            <ShieldAlert className="w-4 h-4 animate-bounce" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="font-extrabold text-rose-300 uppercase tracking-wider text-[11px]">
                                    ⚠️ PREDICTIVE CASCADING SPILLOVER WARNING
                                </span>
                                <span className="text-[10px] font-mono bg-rose-500/30 text-rose-200 px-1.5 py-0.2 rounded font-bold">
                                    ESTIMATED IMPACT: 5-8 MINS
                                </span>
                            </div>
                            <p className="text-slate-200 mt-0.5 leading-snug">
                                {cascadingAlert.message}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onAutoDeploySpillover}
                        className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold flex items-center gap-1.5 shadow-lg shadow-amber-500/20 shrink-0 cursor-pointer transition"
                    >
                        <span>Deploy Officers Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            )}
        </div>
    );
};
