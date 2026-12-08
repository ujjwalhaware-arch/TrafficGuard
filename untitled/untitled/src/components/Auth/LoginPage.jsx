import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, User, Radio, Zap, Activity, CheckCircle2, ShieldCheck, FileText, ChevronRight } from 'lucide-react';
import { ROLE_CONFIGS, USER_PROFILES } from '../../types/authTypes';
import { useAuth } from '../../context/AuthContext';

export const LoginPage = () => {
    const { login, quickLogin } = useAuth();
    const [selectedRole, setSelectedRole] = useState('commissioner');
    const [username, setUsername] = useState('controller');
    const [password, setPassword] = useState('nagpur@2024');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRoleChange = (roleKey) => {
        setSelectedRole(roleKey);
        setError('');
        if (roleKey === 'commissioner') {
            setUsername('controller');
            setPassword('nagpur@2024');
        } else if (roleKey === 'inspector') {
            setUsername('trafficpolice');
            setPassword('traffic@2024');
        } else {
            setUsername('citizen');
            setPassword('user@2024');
        }
    };

    const handleCardQuickLogin = (roleKey) => {
        setIsLoading(true);
        setTimeout(() => {
            quickLogin(roleKey);
        }, 300);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedRole || !username.trim() || !password.trim()) return;
        setIsLoading(true);
        setError('');
        await new Promise((r) => setTimeout(r, 500));
        const result = login(username.trim(), password.trim(), selectedRole);
        if (!result.success) {
            setError(result.error || 'Authentication failed. Please check credentials.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between font-sans selection:bg-amber-500 selection:text-slate-950 relative overflow-hidden">
            {/* High-Tech Accent Lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-sky-500 to-emerald-500 z-50" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Official Top Bar Header */}
            <header className="w-full border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md px-6 py-3.5 flex items-center justify-between z-10">
                <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-500/10">
                        <Shield className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                        <div className="flex items-center space-x-2">
                            <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase">Government of Maharashtra</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-xs text-slate-400">Home Department</span>
                        </div>
                        <h1 className="text-sm font-bold text-slate-100 tracking-tight">Nagpur City Traffic Police — Integrated AI Command Control</h1>
                    </div>
                </div>
                
                <div className="hidden md:flex items-center space-x-6 text-xs">
                    <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                        <Radio className="w-3 h-3 animate-pulse" />
                        <span className="font-mono font-medium">Command Gateway Active</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 font-mono">
                        <Activity className="w-3.5 h-3.5 text-sky-400" />
                        <span>Latency: 16ms</span>
                    </div>
                </div>
            </header>

            {/* Main Content Split Screen */}
            <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex items-center justify-center z-10">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    {/* Left Column: Command Telemetry & System Highlights */}
                    <div className="lg:col-span-7 space-y-6 hidden lg:block pr-6">
                        <div className="inline-flex items-center space-x-2 bg-slate-900/90 border border-amber-500/30 px-3 py-1.5 rounded-lg text-xs text-amber-300 font-medium shadow-md">
                            <Zap className="w-3.5 h-3.5 text-amber-400" />
                            <span>Live Control Room Telemetry • 15 Critical Hotspots Monitored</span>
                        </div>

                        <div className="space-y-3">
                            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
                                Next-Gen AI Traffic Management & Patrol Unit Allocation
                            </h2>
                            <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                                Real-time multi-factor risk scoring, automated QRT officer dispatch, and priority emergency green corridors for Nagpur City Traffic Police Command Room.
                            </p>
                        </div>

                        {/* Real-time Junction Metrics Showcase */}
                        <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-amber-500/40 transition">
                                <div className="flex items-center justify-between text-xs text-slate-400">
                                    <span>Sitabuldi Interchange</span>
                                    <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded font-mono font-bold">92 Risk</span>
                                </div>
                                <div className="text-lg font-bold text-slate-100">4 Patrol Officers Deployed</div>
                                <p className="text-xs text-slate-500">Multi-vehicle gridlock management</p>
                            </div>

                            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-emerald-500/40 transition">
                                <div className="flex items-center justify-between text-xs text-slate-400">
                                    <span>Medical GMC Corridor</span>
                                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-mono font-bold">Green Lane</span>
                                </div>
                                <div className="text-lg font-bold text-slate-100">Ambulance Priority Lock</div>
                                <p className="text-xs text-slate-500">Green corridor override active</p>
                            </div>
                        </div>

                        {/* Security Standards */}
                        <div className="flex items-center space-x-6 text-xs text-slate-400 pt-4 border-t border-slate-800/80">
                            <div className="flex items-center space-x-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                <span>STQC Certified Platform</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                                <span>256-Bit Encrypted Communication</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <FileText className="w-4 h-4 text-amber-400" />
                                <span>NIC ITMS Security Compliant</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sleek Access Terminal */}
                    <div className="lg:col-span-5 w-full">
                        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-xl relative space-y-6">
                            
                            {/* Terminal Header */}
                            <div className="space-y-1 border-b border-slate-800 pb-5">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Command Portal Access</span>
                                    <span className="text-xs font-mono text-slate-500">ID: NTP-2026</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-100">Select Access Level</h3>
                                <p className="text-xs text-slate-400">Choose your role to open command portal</p>
                            </div>

                            {/* Role Cards with Quick Instant Access */}
                            <div className="space-y-2.5">
                                <div className="grid grid-cols-1 gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => handleCardQuickLogin('commissioner')}
                                        className="w-full flex items-center justify-between p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-500/50 transition group text-left cursor-pointer"
                                    >
                                        <div className="flex items-center space-x-3.5">
                                            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-base shadow-sm">
                                                🛡️
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                                                    {USER_PROFILES.commissioner.displayName}
                                                </div>
                                                <div className="text-[11px] text-slate-400">Traffic Controller • Strategic Command Center</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleCardQuickLogin('inspector')}
                                        className="w-full flex items-center justify-between p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 hover:border-sky-500/50 transition group text-left cursor-pointer"
                                    >
                                        <div className="flex items-center space-x-3.5">
                                            <div className="w-9 h-9 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-400 font-bold text-base shadow-sm">
                                                👮
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-sky-300 group-hover:text-sky-200">
                                                    {USER_PROFILES.inspector.displayName}
                                                </div>
                                                <div className="text-[11px] text-slate-400">Traffic Police • Field Operations (Badge: NTP-4521)</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleCardQuickLogin('citizen')}
                                        className="w-full flex items-center justify-between p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition group text-left cursor-pointer"
                                    >
                                        <div className="flex items-center space-x-3.5">
                                            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-base shadow-sm">
                                                🧑‍💻
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-emerald-300 group-hover:text-emerald-200">
                                                    {USER_PROFILES.citizen.displayName}
                                                </div>
                                                <div className="text-[11px] text-slate-400">Public Citizen Violation Reporting Portal</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition" />
                                    </button>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="relative flex items-center justify-center my-4">
                                <div className="border-t border-slate-800 w-full" />
                                <span className="bg-slate-900 px-3 text-[11px] font-mono text-slate-500 uppercase">Or Sign In with Passcode</span>
                            </div>

                            {/* Credentials Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs mb-3">
                                    {Object.keys(ROLE_CONFIGS).map((key) => (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => handleRoleChange(key)}
                                            className={`py-1.5 px-2 rounded-lg font-semibold transition text-center capitalize cursor-pointer ${
                                                selectedRole === key
                                                    ? 'bg-slate-800 text-amber-400 shadow-sm border border-slate-700'
                                                    : 'text-slate-400 hover:text-slate-200'
                                            }`}
                                        >
                                            {ROLE_CONFIGS[key].label}
                                        </button>
                                    ))}
                                </div>

                                <div>
                                    <label className="text-xs font-medium text-slate-300 mb-1.5 flex items-center space-x-1.5">
                                        <User className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Username / Service ID</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => { setUsername(e.target.value); setError(''); }}
                                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/60 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition outline-none"
                                        placeholder="Username"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-medium text-slate-300 mb-1.5 flex items-center space-x-1.5">
                                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Passcode</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                                            className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/60 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition outline-none pr-10"
                                            placeholder="Passcode"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300 transition cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-3 text-xs text-rose-300 flex items-center space-x-2">
                                        <span>⚠️</span>
                                        <span>{error}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 px-4 rounded-xl transition shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Shield className="w-4 h-4" />
                                            <span>Authenticate & Enter Portal</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

            {/* Official Footer */}
            <footer className="w-full border-t border-slate-800/80 bg-slate-900/40 px-6 py-3 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0 z-10">
                <div>© 2026 Nagpur City Traffic Police Command Center • ITMS Core Platform</div>
                <div className="flex items-center space-x-4">
                    <span>Authorized Access Only</span>
                    <span>•</span>
                    <span>NIC STQC Certified System</span>
                    <span>•</span>
                    <span className="text-amber-400 font-medium">Nagpur Smart City ITMS</span>
                </div>
            </footer>
        </div>
    );
};
