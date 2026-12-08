import React, { useState } from 'react';
import { Settings, RotateCcw, Save, CheckCircle2, SlidersHorizontal } from 'lucide-react';
export const SettingsView = ({ weights, onUpdateWeights, onResetWeights, }) => {
    const [localWeights, setLocalWeights] = useState(weights);
    const [savedSuccess, setSavedSuccess] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState('10s');
    const [highRiskThreshold, setHighRiskThreshold] = useState(80);
    const [mediumRiskThreshold, setMediumRiskThreshold] = useState(60);
    const handleSliderChange = (key, val) => {
        setLocalWeights((prev) => ({
            ...prev,
            [key]: val,
        }));
        setSavedSuccess(false);
    };
    const handleSave = () => {
        onUpdateWeights(localWeights);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
    };
    const handleReset = () => {
        onResetWeights();
        setLocalWeights({
            congestionWeight: 0.35,
            accidentWeight: 0.25,
            violationWeight: 0.15,
            obstructionWeight: 0.15,
            pedestrianWeight: 0.10,
        });
        setSavedSuccess(false);
    };
    // Calculate sum of weights for UI check
    const totalWeightSum = (localWeights.congestionWeight +
        localWeights.accidentWeight +
        localWeights.violationWeight +
        localWeights.obstructionWeight +
        localWeights.pedestrianWeight).toFixed(2);
    return (<div className="space-y-3 max-w-4xl">
      {/* Top Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Settings className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">AI Risk Engine Calibration & Parameters</h2>
            <p className="text-[10px] text-slate-400">
              Tune mathematical weights, danger cutoffs, and system refresh frequencies
            </p>
          </div>
        </div>

        {savedSuccess && (<div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold animate-in fade-in">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400"/>
            <span>Calibration Saved</span>
          </div>)}
      </div>

      {/* AI Weights Configuration Box */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3.5 shadow-xl space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400"/>
              Risk Multiplier Weight Breakdown (Sum = 1.0)
            </h3>
            <p className="text-[10px] text-slate-400">Adjust relative priority of each telemetry feature</p>
          </div>
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${totalWeightSum === '1.00' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
            Sum: {totalWeightSum} / 1.00
          </span>
        </div>

        {/* Sliders */}
        <div className="space-y-3 text-xs">
          {/* Slider 1: Congestion */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-200 text-xs">1. Vehicular Congestion Volume</span>
              <span className="font-mono font-bold text-blue-400 text-xs">
                {(localWeights.congestionWeight * 100).toFixed(0)}% (w = {localWeights.congestionWeight.toFixed(2)})
              </span>
            </div>
            <input type="range" min="0.05" max="0.60" step="0.05" value={localWeights.congestionWeight} onChange={(e) => handleSliderChange('congestionWeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-700/60 rounded appearance-none cursor-pointer accent-blue-500"/>
          </div>

          {/* Slider 2: Accidents */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-200 text-xs">2. Historical Collision Blackspot Weight</span>
              <span className="font-mono font-bold text-red-400 text-xs">
                {(localWeights.accidentWeight * 100).toFixed(0)}% (w = {localWeights.accidentWeight.toFixed(2)})
              </span>
            </div>
            <input type="range" min="0.05" max="0.50" step="0.05" value={localWeights.accidentWeight} onChange={(e) => handleSliderChange('accidentWeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-700/60 rounded appearance-none cursor-pointer accent-red-500"/>
          </div>

          {/* Slider 3: Violations */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-200 text-xs">3. Traffic Violation & Red Light Rate</span>
              <span className="font-mono font-bold text-amber-400 text-xs">
                {(localWeights.violationWeight * 100).toFixed(0)}% (w = {localWeights.violationWeight.toFixed(2)})
              </span>
            </div>
            <input type="range" min="0.05" max="0.40" step="0.05" value={localWeights.violationWeight} onChange={(e) => handleSliderChange('violationWeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-700/60 rounded appearance-none cursor-pointer accent-amber-500"/>
          </div>

          {/* Slider 4: Obstructions */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-200 text-xs">4. Physical Road Obstructions & Metro Work</span>
              <span className="font-mono font-bold text-orange-400 text-xs">
                {(localWeights.obstructionWeight * 100).toFixed(0)}% (w = {localWeights.obstructionWeight.toFixed(2)})
              </span>
            </div>
            <input type="range" min="0.05" max="0.40" step="0.05" value={localWeights.obstructionWeight} onChange={(e) => handleSliderChange('obstructionWeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-700/60 rounded appearance-none cursor-pointer accent-orange-500"/>
          </div>

          {/* Slider 5: Pedestrian */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-200 text-xs">5. Pedestrian Density & Crossing Exposure</span>
              <span className="font-mono font-bold text-emerald-400 text-xs">
                {(localWeights.pedestrianWeight * 100).toFixed(0)}% (w = {localWeights.pedestrianWeight.toFixed(2)})
              </span>
            </div>
            <input type="range" min="0.05" max="0.30" step="0.05" value={localWeights.pedestrianWeight} onChange={(e) => handleSliderChange('pedestrianWeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-700/60 rounded appearance-none cursor-pointer accent-emerald-500"/>
          </div>
        </div>

        {/* Risk Thresholds & Shift Settings */}
        <div className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-slate-400 font-semibold mb-1 text-[11px]">High-Risk Trigger Score:</label>
            <input type="number" min="70" max="95" value={highRiskThreshold} onChange={(e) => setHighRiskThreshold(parseInt(e.target.value) || 80)} className="w-full bg-[#0c162d] border border-slate-800 rounded px-2.5 py-1 text-white font-mono font-bold text-xs"/>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1 text-[11px]">Medium-Risk Trigger Score:</label>
            <input type="number" min="40" max="75" value={mediumRiskThreshold} onChange={(e) => setMediumRiskThreshold(parseInt(e.target.value) || 60)} className="w-full bg-[#0c162d] border border-slate-800 rounded px-2.5 py-1 text-white font-mono font-bold text-xs"/>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1 text-[11px]">Live Feed Rate:</label>
            <select value={refreshInterval} onChange={(e) => setRefreshInterval(e.target.value)} className="w-full bg-[#0c162d] border border-slate-800 rounded px-2.5 py-1 text-white font-mono text-xs">
              <option value="5s">Every 5 Seconds</option>
              <option value="10s">Every 10 Seconds</option>
              <option value="30s">Every 30 Seconds</option>
              <option value="manual">Manual Refresh Only</option>
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#0c162d] hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors cursor-pointer">
            <RotateCcw className="w-3.5 h-3.5"/>
            <span>Reset</span>
          </button>
          <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow transition-colors cursor-pointer">
            <Save className="w-3.5 h-3.5"/>
            <span>Save & Apply Calibration</span>
          </button>
        </div>
      </div>
    </div>);
};
