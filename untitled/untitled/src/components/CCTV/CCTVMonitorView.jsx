import React, { useState } from 'react';
import { Camera, Scan } from 'lucide-react';
export const CCTVMonitorView = ({ cctvFeeds, onSelectLocation }) => {
    const [selectedCamera, setSelectedCamera] = useState(cctvFeeds[0]);
    const [showOverlays, setShowOverlays] = useState(true);
    const [isRecording, setIsRecording] = useState(true);
    const [filterZone, setFilterZone] = useState('ALL');
    const filteredFeeds = cctvFeeds.filter((f) => filterZone === 'ALL' || f.zone === filterZone);
    return (<div className="space-y-3">
      {/* Top Banner */}
      <div className="bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Camera className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <span>Nagpur Smart City Vision AI Feeds</span>
              <span className="text-[9px] font-mono bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded border border-blue-500/30">
                Live Edge AI
              </span>
            </h2>
            <p className="text-[10px] text-slate-400">
              Real-time automated vehicle counting, speed estimation, and violation recognition
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setShowOverlays(!showOverlays)} className={`px-2.5 py-1 rounded text-xs font-mono font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${showOverlays
            ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
            : 'bg-[#0c162d] text-slate-400 border-slate-800 hover:bg-slate-800'}`}>
            <Scan className="w-3.5 h-3.5"/>
            <span>Bounding Boxes: {showOverlays ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Main CCTV Grid & Active Feed Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Spotlight Video Feed (8 cols) */}
        <div className="lg:col-span-8 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-2xl flex flex-col justify-between">
          <div>
            {/* Feed Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span className="font-mono font-bold text-white text-xs">
                  {selectedCamera.cameraId} — {selectedCamera.name}
                </span>
                <span className="text-[10px] text-slate-400">({selectedCamera.zone} Zone)</span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  {selectedCamera.vehiclesPerMin} Veh/min
                </span>
                <span className="text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                  {selectedCamera.violationsCount} Violations
                </span>
              </div>
            </div>

            {/* Simulated Live Camera Screen Canvas/SVG */}
            <div className="relative w-full h-[300px] sm:h-[350px] bg-[#050b18] rounded-lg border border-slate-800 overflow-hidden shadow-inner flex items-center justify-center select-none">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

              {/* Road Lines Simulation */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60">
                <line x1="20%" y1="100%" x2="45%" y2="20%" stroke="#475569" strokeWidth="3" strokeDasharray="8 6"/>
                <line x1="50%" y1="100%" x2="50%" y2="20%" stroke="#eab308" strokeWidth="2" strokeDasharray="12 8"/>
                <line x1="80%" y1="100%" x2="55%" y2="20%" stroke="#475569" strokeWidth="3" strokeDasharray="8 6"/>
              </svg>

              {/* Animated Vehicle Bounding Boxes */}
              {showOverlays && (<>
                  {/* Bounding Box 1: SUV */}
                  <div className="absolute top-[35%] left-[30%] w-24 h-16 border-2 border-blue-400 bg-blue-500/10 rounded p-1 flex flex-col justify-between animate-pulse">
                    <span className="text-[9px] font-mono font-bold bg-blue-400 text-slate-950 px-1 py-0.2 rounded self-start">
                      CAR #MH31-8921 [42 km/h]
                    </span>
                    <span className="text-[8px] font-mono text-blue-200 self-end">Conf: 96%</span>
                  </div>

                  {/* Bounding Box 2: City Bus */}
                  <div className="absolute top-[48%] left-[55%] w-36 h-24 border-2 border-amber-400 bg-amber-500/10 rounded p-1 flex flex-col justify-between">
                    <span className="text-[9px] font-mono font-bold bg-amber-400 text-slate-950 px-1 py-0.2 rounded self-start">
                      APML BUS #MH31-4100 [28 km/h]
                    </span>
                    <span className="text-[8px] font-mono text-amber-200 self-end">Lane: Normal</span>
                  </div>

                  {/* Bounding Box 3: 2-Wheeler Violation */}
                  <div className="absolute top-[65%] left-[22%] w-18 h-20 border-2 border-red-500 bg-red-500/20 rounded p-1 flex flex-col justify-between animate-bounce">
                    <span className="text-[9px] font-mono font-extrabold bg-red-500 text-white px-1 py-0.2 rounded self-start">
                      ⚠️ NO HELMET
                    </span>
                    <span className="text-[8px] font-mono text-red-200 self-end">Violation #849</span>
                  </div>

                  {/* Bounding Box 4: Auto Rickshaw */}
                  <div className="absolute top-[25%] left-[48%] w-16 h-14 border border-emerald-400 bg-emerald-500/10 rounded p-1 flex flex-col justify-between">
                    <span className="text-[8px] font-mono bg-emerald-400 text-slate-950 px-1 rounded self-start">
                      AUTO [32 km/h]
                    </span>
                  </div>
                </>)}

              {/* Live Overlay HUD Info */}
              <div className="absolute top-2.5 left-2.5 bg-[#0c162d]/90 backdrop-blur-md px-2 py-0.5 rounded border border-slate-800 text-[10px] font-mono text-blue-400">
                FPS: 29.97 • BITRATE: 4.2 Mbps • H.265
              </div>
              <div className="absolute bottom-2.5 left-2.5 bg-[#0c162d]/90 backdrop-blur-md px-2 py-0.5 rounded border border-slate-800 text-[10px] font-mono text-slate-300">
                COORDINATES: 21.1458°N, 79.0882°E
              </div>
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-red-950/90 backdrop-blur-md px-2 py-0.5 rounded border border-red-800 text-[10px] font-mono text-red-300">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                <span>REC LIVE</span>
              </div>
            </div>
          </div>

          {/* Controls below spotlight */}
          <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400 text-[11px]">
              Optical Analytics: <strong className="text-white font-mono">Edge AI Node #04</strong> • Resolution: 1080p
            </span>
            <button onClick={() => onSelectLocation(selectedCamera.locationId)} className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer">
              Locate on Map
            </button>
          </div>
        </div>

        {/* Thumbnail Selector Grid (4 cols) */}
        <div className="lg:col-span-4 bg-[#141b2d] border border-slate-800 rounded-lg p-3 shadow-xl flex flex-col">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              All Camera Nodes ({filteredFeeds.length})
            </h3>
            <span className="text-[10px] text-blue-400 font-mono">100% Operational</span>
          </div>

          <div className="space-y-2 flex-1 overflow-y-auto max-h-[440px] pr-1">
            {filteredFeeds.map((feed) => {
            const isSelected = selectedCamera.id === feed.id;
            return (<div key={feed.id} onClick={() => setSelectedCamera(feed)} className={`p-2 rounded border transition-all cursor-pointer ${isSelected
                    ? 'bg-blue-600/20 border-blue-400 shadow-md shadow-blue-950/50'
                    : 'bg-[#0c162d]/90 border-slate-800 hover:bg-slate-800'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Camera className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-400' : 'text-slate-400'}`}/>
                      <span className="font-bold text-xs text-white font-mono">{feed.cameraId}</span>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded border border-emerald-500/20">
                      {feed.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-300 font-medium truncate">{feed.name}</p>

                  <div className="flex items-center justify-between mt-1.5 pt-1.5 border-t border-slate-800/80 text-[10px] font-mono text-slate-400">
                    <span>Flow: {feed.vehiclesPerMin} v/m</span>
                    <span className="text-amber-400">Violations: {feed.violationsCount}</span>
                  </div>
                </div>);
        })}
          </div>
        </div>
      </div>
    </div>);
};
