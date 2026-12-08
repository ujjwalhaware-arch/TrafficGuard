import React from 'react';
import { LayoutDashboard, Flame, BarChart3, Users, AlertOctagon, Camera, FileText, UserCheck, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export const Sidebar = ({ activeTab, setActiveTab, locations, incidents, officers, highRiskCount, }) => {
    const { isTabAllowed } = useAuth();
    const activeIncidents = incidents.filter(i => i.status !== 'Resolved').length;
    const deployedOfficers = officers.filter(o => o.status === 'Deployed').length + 44; // Total force baseline representation
    const availableOfficers = officers.filter(o => o.status === 'Available').length + 30; // Total force baseline
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'heatmap', label: 'Risk Heatmap', icon: Flame, badge: highRiskCount, badgeColor: 'bg-red-600 text-white' },
        { id: 'risk-analysis', label: 'Risk Analysis', icon: BarChart3 },
        { id: 'deployment', label: 'Deployment Planner', icon: Users, badge: locations.filter(l => l.status === 'Unmanned' && l.riskLevel === 'HIGH').length, badgeColor: 'bg-amber-600 text-white' },
        { id: 'incidents', label: 'Incidents', icon: AlertOctagon, badge: activeIncidents, badgeColor: 'bg-orange-600 text-white' },
        { id: 'reports', label: 'Reports', icon: FileText },
        { id: 'personnel', label: 'Personnel', icon: UserCheck },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];
    return (<aside className="w-64 bg-[#161821] border-r border-[#2a2c38] flex flex-col h-[calc(100vh-57px)] sticky top-[57px] shrink-0 select-none">
      {/* Navigation Links */}
      <nav className="flex-1 py-3 text-[13px] overflow-y-auto">
        <div className="px-4 mb-2 text-[#6b6a68] uppercase text-[10px] font-bold tracking-widest font-mono">
          Main Menu
        </div>
        <div className="space-y-1 px-2">
          {navItems.filter(item => isTabAllowed(item.id)).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (<button key={item.id} onClick={() => setActiveTab(item.id)} id={`nav-${item.id}`} className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors cursor-pointer text-[13px] ${isActive
                    ? 'bg-[#d4a843]/10 text-[#d4a843] border-l-2 border-[#d4a843] font-semibold'
                    : 'text-[#9b9a97] hover:bg-white/5 hover:text-[#e8e6e3] border-l-2 border-transparent'}`}>
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#d4a843]' : 'text-[#6b6a68]'}`}/>
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (<span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold leading-none ${item.badgeColor || 'bg-[#22242f] text-[#9b9a97]'}`}>
                    {item.badge}
                  </span>)}
              </button>);
        })}
        </div>
      </nav>

      {/* Quick Stats Box */}
      <div className="p-4 bg-[#0e0f13]/60 text-[11px] border-t border-[#2a2c38] font-mono">
        <div className="text-[#6b6a68] mb-2 uppercase font-bold tracking-widest text-[9px]">
          Quick Stats
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-[#1c1e28] p-2 rounded border border-[#2a2c38]">
            <div className="text-[10px] text-[#6b6a68]">Junctions</div>
            <div className="text-[#e8e6e3] font-bold text-sm">126</div>
          </div>
          <div className="bg-[#1c1e28] p-2 rounded border border-[#2a2c38]">
            <div className="text-[10px] text-[#6b6a68]">Available</div>
            <div className="text-[#d4a843] font-bold text-sm">{availableOfficers}</div>
          </div>
          <div className="bg-[#1c1e28] p-2 rounded border border-[#2a2c38]">
            <div className="text-[10px] text-[#6b6a68]">High Risk</div>
            <div className="text-red-400 font-bold text-sm">{highRiskCount}</div>
          </div>
          <div className="bg-[#1c1e28] p-2 rounded border border-[#2a2c38]">
            <div className="text-[10px] text-[#6b6a68]">Deployed</div>
            <div className="text-emerald-400 font-bold text-sm">{deployedOfficers}</div>
          </div>
        </div>
      </div>
    </aside>);
};
