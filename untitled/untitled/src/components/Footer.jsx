import React from 'react';
import { Lock } from 'lucide-react';
export const Footer = () => {
    return (<footer className="mt-4 border-t border-slate-800 bg-[#0c162d] text-slate-400 py-3 px-4 text-xs select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left: System Information */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold text-xs">
            NTP
          </div>
          <div>
            <div className="font-bold text-slate-200 flex items-center gap-2 text-xs font-mono">
              <span>Nagpur City Police — AI Traffic Decision Support</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#141b2d] text-blue-400 border border-slate-800">
                v2.4 High-Density
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              Department of IT & Smart City Traffic Command, Maharashtra Police
            </p>
          </div>
        </div>

        {/* Right: Privacy & Ethics Notice */}
        <div className="max-w-xl text-[10px] text-slate-400 bg-[#141b2d] p-2 rounded border border-slate-800 leading-relaxed">
          <div className="flex items-center gap-1 text-blue-400 font-bold mb-0.5 text-[10px]">
            <Lock className="w-3 h-3"/>
            <span>Privacy & Ethical AI Charter</span>
          </div>
          Aggregated and anonymized traffic metrics assist human commanders in resource deployment. No PII or facial recognition processed. AI recommendations are decision-support only; final tactical dispatch rests with Nagpur Police command.
        </div>
      </div>
    </footer>);
};
