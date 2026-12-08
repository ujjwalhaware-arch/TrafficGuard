import React, { useState, useEffect } from 'react';
import { Bell, Radio, Bot, Volume2, VolumeX, Search, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchNagpurLiveWeather } from '../utils/weatherService';

export const Navbar = ({ notifications, onOpenSimulateModal, onOpenAIAssistant, onSelectLocation, locations, onMarkNotificationRead, isDarkMode, onToggleDarkMode }) => {
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');
    const [weatherData, setWeatherData] = useState({ temperature: 31, label: 'Nagpur Live', icon: '☀️' });
    const [audioEnabled, setAudioEnabled] = useState(true);
    const [showNotifications, setShowNotifications] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const { user, roleConfig, hasPermission, logout } = useAuth();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
            setDate(now.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);

        // Fetch Live Weather from Open-Meteo API
        fetchNagpurLiveWeather().then(data => setWeatherData(data));
        const weatherInterval = setInterval(() => {
            fetchNagpurLiveWeather().then(data => setWeatherData(data));
        }, 300000); // 5 mins

        return () => {
            clearInterval(interval);
            clearInterval(weatherInterval);
        };
    }, []);
    const handleSearch = (q) => {
        setSearchQuery(q);
        if (!q.trim()) {
            setSearchResults([]);
            return;
        }
        const filtered = locations.filter(l => l.name.toLowerCase().includes(q.toLowerCase()) ||
            l.zone.toLowerCase().includes(q.toLowerCase()) ||
            (l.marathiName && l.marathiName.includes(q)));
        setSearchResults(filtered.slice(0, 5));
    };
    const unreadCount = notifications.filter(n => !n.read).length;
    return (<header className="bg-[#161821] border-b border-[#2a2c38] sticky top-0 z-40 px-4 h-14 flex items-center justify-between gap-4">
      {/* Left Section: Logo & System Identity */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#d4a843] rounded flex items-center justify-center text-[#0e0f13] font-bold text-xs shadow-md shrink-0">
          NTP
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold tracking-wider text-[#e8e6e3] uppercase flex items-center gap-2">
              <span>Nagpur Traffic Police</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" title="System Online"></span>
            </h1>
          </div>
          <p className="text-[10px] text-[#6b6a68] uppercase tracking-widest font-bold font-mono">
            Control Room Dashboard
          </p>
        </div>
      </div>

      {/* Middle Section: Quick Search & Weather/Clock */}
      <div className="hidden lg:flex items-center gap-3 flex-1 max-w-xl mx-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-[#6b6a68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <input type="text" placeholder="Search junctions, zones (Sitabuldi, Sadar, MIHAN)..." value={searchQuery} onChange={(e) => handleSearch(e.target.value)} className="w-full bg-[#1c1e28] border border-[#2a2c38] rounded pl-8 pr-3 py-1 text-xs text-[#e8e6e3] placeholder-[#6b6a68] focus:outline-none focus:border-[#d4a843]/50 transition-colors"/>
          {searchResults.length > 0 && (<div className="absolute left-0 right-0 top-full mt-1 bg-[#1c1e28] border border-[#2a2c38] rounded shadow-2xl overflow-hidden z-50">
              {searchResults.map((loc) => (<button key={loc.id} onClick={() => {
                    onSelectLocation(loc.id);
                    setSearchQuery('');
                    setSearchResults([]);
                }} className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#22242f] border-b border-[#2a2c38] last:border-0 transition-colors">
                  <div>
                    <span className="font-semibold text-[#e8e6e3]">{loc.name}</span>
                    <span className="text-[#6b6a68] ml-2">({loc.zone} Zone)</span>
                  </div>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${loc.riskLevel === 'HIGH' ? 'bg-red-500/15 text-red-400 border border-red-500/30' :
                    loc.riskLevel === 'MEDIUM' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' :
                        'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'}`}>
                    Risk {loc.riskScore}
                  </span>
                </button>))}
            </div>)}
        </div>

        {/* Live Open-Meteo Weather API & IST Real-Time Clock */}
        <div className="flex items-center gap-2 bg-[#1c1e28] border border-[#2a2c38] px-2.5 py-1 rounded text-[11px] font-mono shadow-sm">
          <span className="text-[#9b9a97] flex items-center gap-1 font-semibold">
            <span>{weatherData.icon}</span>
            <span>{weatherData.temperature}°C Nagpur ({weatherData.label})</span>
          </span>
          <span className="text-[#363846]">|</span>
          <span className="text-[#d4a843] font-bold">{time || '10:30:00 AM'}</span>
          <span className="text-[#363846]">|</span>
          <span className="text-[#6b6a68]">ID: {user?.badgeNumber || '#9822'}</span>
        </div>
      </div>

      {/* Right Section: Actions & Controls */}
      <div className="flex items-center gap-2">
        {/* Simulate Incident Button */}
        {hasPermission('canSimulateIncident') && (<button onClick={onOpenSimulateModal} id="btn-simulate-incident" className="flex items-center gap-1.5 bg-red-700 hover:bg-red-600 text-white text-xs font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer">
            <Radio className="w-3.5 h-3.5 animate-pulse text-white"/>
            <span className="hidden sm:inline">Simulate Incident</span>
            <span className="sm:hidden">Simulate</span>
          </button>)}

        {/* AI Assistant Button */}
        {hasPermission('canAccessAIAssistant') && (<button onClick={onOpenAIAssistant} id="btn-ai-assistant" className="flex items-center gap-1.5 bg-[#d4a843] hover:bg-[#c2873a] text-[#0e0f13] text-xs font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer">
            <Bot className="w-3.5 h-3.5"/>
            <span className="hidden md:inline">AI Assistant</span>
            <span className="md:hidden">AI</span>
          </button>)}

        {/* Audio Toggle */}
        <button onClick={() => setAudioEnabled(!audioEnabled)} title={audioEnabled ? 'Alarm Audio Enabled' : 'Audio Muted'} className={`p-1.5 rounded border text-xs transition-colors cursor-pointer ${audioEnabled
            ? 'bg-[#1c1e28] border-[#2a2c38] text-[#d4a843] hover:bg-[#22242f]'
            : 'bg-[#161821] border-[#2a2c38] text-[#6b6a68] hover:bg-[#22242f]'}`}>
          {audioEnabled ? <Volume2 className="w-4 h-4"/> : <VolumeX className="w-4 h-4"/>}
        </button>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`p-1.5 rounded border text-xs transition-all duration-300 cursor-pointer ${
            isDarkMode
              ? 'bg-[#1c1e28] border-[#2a2c38] text-yellow-400 hover:bg-[#22242f]'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
          }`}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-1.5 rounded bg-[#1c1e28] border border-[#2a2c38] text-[#9b9a97] hover:text-[#e8e6e3] hover:bg-[#22242f] transition-colors cursor-pointer">
            <Bell className="w-4 h-4"/>
            {unreadCount > 0 && (<span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-red-500 text-[9px] font-bold text-white shadow-lg animate-pulse">
                {unreadCount}
              </span>)}
          </button>

          {showNotifications && (<div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#1c1e28] border border-[#2a2c38] rounded-lg shadow-2xl overflow-hidden z-50">
              <div className="p-2.5 bg-[#161821] border-b border-[#2a2c38] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-3.5 h-3.5 text-[#d4a843]"/>
                  <span className="text-xs font-bold text-[#e8e6e3]">Live Alert Notifications</span>
                </div>
                <span className="text-[10px] text-[#d4a843] font-mono">{unreadCount} Unread</span>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-[#2a2c38]/60">
                {notifications.length === 0 ? (<div className="p-4 text-center text-xs text-[#6b6a68]">
                    No active notifications
                  </div>) : (notifications.map((notif) => (<div key={notif.id} onClick={() => {
                    onMarkNotificationRead(notif.id);
                    if (notif.locationId)
                        onSelectLocation(notif.locationId);
                    setShowNotifications(false);
                }} className={`p-2.5 text-xs cursor-pointer transition-colors ${notif.read ? 'bg-black/15 hover:bg-white/5' : 'bg-[#d4a843]/5 hover:bg-[#d4a843]/10'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-[#e8e6e3]">{notif.title}</span>
                        <span className="text-[10px] text-[#6b6a68] font-mono whitespace-nowrap">{notif.timestamp}</span>
                      </div>
                      <p className="text-[#9b9a97] mt-1 text-[11px] leading-relaxed">{notif.message}</p>
                    </div>)))}
              </div>
            </div>)}
        </div>

        {/* User Profile & Logout */}
        <div className="flex items-center gap-3 ml-2 pl-2 border-l border-slate-700">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-[#e8e6e3] leading-none">{user?.displayName}</span>
            <span className="text-[10px] text-[#6b6a68] font-mono mt-1" style={{ color: roleConfig?.accentColor }}>
              {roleConfig?.label}
            </span>
          </div>
          
          <button onClick={logout} className="p-1.5 rounded bg-[#22242f] hover:bg-red-900/40 hover:text-red-400 text-[#9b9a97] transition-colors border border-[#2a2c38]" title="Logout">
            <LogOut size={16}/>
          </button>
        </div>
      </div>
    </header>);
};
