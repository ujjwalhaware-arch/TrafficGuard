import React, { useState } from 'react';
import { Bot, Check, Edit3, X, ChevronRight, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
export const AIDeploymentRecommendations = ({ recommendations, locations, onAccept, onModify, onReject, onSelectLocation, }) => {
    const [modifyingId, setModifyingId] = useState(null);
    const [modifiedCount, setModifiedCount] = useState(3);
    const [rejectingId, setRejectingId] = useState(null);
    const [rejectReason, setRejectReason] = useState('');
    const handleStartModify = (rec) => {
        setModifyingId(rec.id);
        setModifiedCount(rec.recommendedOfficers);
        setRejectingId(null);
    };
    const handleConfirmModify = (recId) => {
        onModify(recId, modifiedCount);
        setModifyingId(null);
        confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    };
    const handleStartReject = (rec) => {
        setRejectingId(rec.id);
        setRejectReason('');
        setModifyingId(null);
    };
    const handleConfirmReject = (recId) => {
        if (!rejectReason.trim())
            return;
        onReject(recId, rejectReason);
        setRejectingId(null);
        setRejectReason('');
    };
    const handleAcceptWithConfetti = (recId) => {
        onAccept(recId);
        confetti({ particleCount: 45, spread: 70, origin: { y: 0.7 } });
    };
    // Filter pending recommendations or top ranked
    const displayRecs = recommendations.slice(0, 6);
    return (<div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Bot className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <span>AI Deployment Recommendations</span>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Decision Support
              </span>
            </h2>
            <p className="text-[11px] text-slate-400">
              Ranked by real-time risk score • Operator retains final authority
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-3 flex-1 overflow-y-auto pr-1">
        {displayRecs.map((rec, index) => {
            const loc = locations.find((l) => l.id === rec.locationId);
            const isHigh = rec.riskLevel === 'HIGH';
            const isMedium = rec.riskLevel === 'MEDIUM';
            const isModifying = modifyingId === rec.id;
            const isRejecting = rejectingId === rec.id;
            return (<div key={rec.id} className={`p-3.5 rounded-xl border transition-all ${rec.status === 'Accepted'
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : rec.status === 'Rejected'
                        ? 'bg-slate-950/40 border-slate-800 opacity-60'
                        : isHigh
                            ? 'bg-slate-950/80 border-red-500/40 hover:border-red-500/70 shadow-lg shadow-red-950/20'
                            : isMedium
                                ? 'bg-slate-950/80 border-amber-500/30 hover:border-amber-500/60 shadow-lg shadow-amber-950/20'
                                : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'}`}>
              {/* Top Row: Location, Risk Badge, Score */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-[11px] font-bold font-mono text-slate-300">
                    #{index + 1}
                  </span>
                  <div>
                    <button onClick={() => onSelectLocation(rec.locationId)} className="text-xs sm:text-sm font-bold text-white hover:text-cyan-400 text-left transition-colors flex items-center gap-1 cursor-pointer">
                      <span>{rec.locationName}</span>
                      <ChevronRight className="w-3 h-3 text-slate-500"/>
                    </button>
                    <span className="text-[10px] text-slate-400 block">{rec.zone} Zone</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${isHigh
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : isMedium
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'}`}>
                    {rec.riskLevel} Risk
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold font-mono text-white">
                    {rec.riskScore}<span className="text-[10px] text-slate-400 font-normal">/100</span>
                  </span>
                </div>
              </div>

              {/* Reason Explanation */}
              <p className="text-[11px] text-slate-300 mb-2.5 leading-relaxed bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                <span className="font-semibold text-slate-200">AI Diagnostic: </span>
                {rec.reason}
              </p>

              {/* Officer Comparison Bar */}
              <div className="flex items-center justify-between text-xs bg-slate-900 p-2 rounded-lg border border-slate-800/80 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Current Force:</span>
                  <span className="font-mono font-bold text-slate-200">
                    {rec.currentOfficers} Officer{rec.currentOfficers === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400"/>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">AI Advise:</span>
                  <span className="font-mono font-extrabold text-cyan-400 bg-cyan-950/60 border border-cyan-500/40 px-2 py-0.5 rounded">
                    Deploy {rec.recommendedOfficers} Officers
                  </span>
                </div>
              </div>

              {/* Status State or Operator Controls */}
              {rec.status === 'Accepted' ? (<div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 p-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4"/>
                  <span>Deployment Dispatched • Status: Active & Optimal</span>
                </div>) : rec.status === 'Rejected' ? (<div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-1.5 text-rose-400">
                    <XCircle className="w-4 h-4"/>
                    <span>Recommendation Rejected</span>
                  </div>
                  {rec.rejectReason && (<span className="text-[11px] text-slate-400 italic">"{rec.rejectReason}"</span>)}
                </div>) : isModifying ? (<div className="bg-slate-900 p-2.5 rounded-lg border border-blue-500/50 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-semibold">Modify Officer Count:</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setModifiedCount(Math.max(1, modifiedCount - 1))} className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono font-bold flex items-center justify-center cursor-pointer">
                        -
                      </button>
                      <span className="font-mono font-bold text-base text-cyan-400 px-2">
                        {modifiedCount}
                      </span>
                      <button onClick={() => setModifiedCount(Math.min(8, modifiedCount + 1))} className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono font-bold flex items-center justify-center cursor-pointer">
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button onClick={() => setModifyingId(null)} className="px-2.5 py-1 rounded text-xs text-slate-400 hover:text-white cursor-pointer">
                      Cancel
                    </button>
                    <button onClick={() => handleConfirmModify(rec.id)} className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md cursor-pointer">
                      Confirm Deployment ({modifiedCount} Officers)
                    </button>
                  </div>
                </div>) : isRejecting ? (<div className="bg-slate-900 p-2.5 rounded-lg border border-rose-500/50 space-y-2">
                  <span className="text-xs text-rose-300 font-semibold block">
                    Why are you rejecting this recommendation?
                  </span>
                  <input type="text" placeholder="e.g. Reserved for VIP convoy / Fixed camera coverage sufficient..." value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-400"/>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button onClick={() => setRejectingId(null)} className="px-2.5 py-1 rounded text-xs text-slate-400 hover:text-white cursor-pointer">
                      Cancel
                    </button>
                    <button onClick={() => handleConfirmReject(rec.id)} disabled={!rejectReason.trim()} className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md cursor-pointer">
                      Submit Rejection
                    </button>
                  </div>
                </div>) : (
                /* Operator Control 3 Buttons */
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => handleAcceptWithConfetti(rec.id)} className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold border border-cyan-400/40 shadow-md shadow-blue-950/60 transition-all flex items-center justify-center gap-1 cursor-pointer transform active:scale-95">
                    <Check className="w-3.5 h-3.5"/>
                    <span>Accept</span>
                  </button>

                  <button onClick={() => handleStartModify(rec)} className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center justify-center gap-1 cursor-pointer">
                    <Edit3 className="w-3.5 h-3.5 text-amber-400"/>
                    <span>Modify</span>
                  </button>

                  <button onClick={() => handleStartReject(rec)} className="px-2.5 py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-rose-400 text-xs font-semibold border border-slate-800 transition-all flex items-center justify-center gap-1 cursor-pointer">
                    <X className="w-3.5 h-3.5"/>
                    <span>Reject</span>
                  </button>
                </div>)}
            </div>);
        })}
      </div>
    </div>);
};
