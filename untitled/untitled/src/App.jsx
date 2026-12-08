import React, { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { KPIHeader } from './components/KPIHeader';
import { TrafficMap } from './components/Map/TrafficMap';
import { AIDeploymentRecommendations } from './components/AI/AIDeploymentRecommendations';
import { DeploymentPlanner } from './components/Deployment/DeploymentPlanner';
import { BaselineComparison } from './components/Comparison/BaselineComparison';
import { RecentIncidentsTable } from './components/Incidents/RecentIncidentsTable';
import { RiskAnalysisView } from './components/Analytics/RiskAnalysisView';
import { CCTVMonitorView } from './components/CCTV/CCTVMonitorView';
import { IncidentsView } from './components/Incidents/IncidentsView';
import { PersonnelView } from './components/Personnel/PersonnelView';
import { ReportsView } from './components/Reports/ReportsView';
import { SettingsView } from './components/Settings/SettingsView';
import { SimulateIncidentModal } from './components/SimulateIncidentModal';
import { AIAssistantModal } from './components/AI/AIAssistantModal';
import { LocationDetailsModal } from './components/LocationDetailsModal';
import { Footer } from './components/Footer';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/Auth/LoginPage';
import { CitizenReportPage } from './components/Citizen/CitizenReportPage';
import { InspectorNotificationBanner } from './components/Inspector/InspectorNotificationBanner';
import { DeploymentAlertBanner } from './components/Inspector/DeploymentAlertBanner';
import { generateTrackingId } from './types/citizenReportTypes';
import { ScenarioSimulationBar } from './components/ScenarioSimulationBar';
import { initialLocations, initialIncidents, initialOfficers, initialCCTVFeeds, initialNotifications, defaultWeights } from './data/mockData';
import { recalculateRiskScores, generateDeploymentRecommendations, optimizePoliceAllocation, applyScenarioModifiers, detectCascadingSpillover, applyLiveTimePatternToLocations } from './utils/aiRiskEngine';
export function AppContent() {
    const { user, role, isAuthenticated, isTabAllowed } = useAuth();
    // Navigation & Modal States
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSimulateModalOpen, setIsSimulateModalOpen] = useState(false);
    const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
    const [selectedLocationDetail, setSelectedLocationDetail] = useState(null);
    const [mapSelectedLocationId, setMapSelectedLocationId] = useState(undefined);
    // Core Data States
    const [weights, setWeights] = useState(defaultWeights);
    const [locations, setLocations] = useState(() => recalculateRiskScores(initialLocations, defaultWeights));
    const [incidents, setIncidents] = useState(initialIncidents);
    const [officers, setOfficers] = useState(initialOfficers);
    const [cctvFeeds, setCCTVFeeds] = useState(initialCCTVFeeds);
    const [notifications, setNotifications] = useState(initialNotifications);
    const [recommendations, setRecommendations] = useState(() => generateDeploymentRecommendations(locations));
    const [inspectorNotifications, setInspectorNotifications] = useState([]);
    const [deploymentAlerts, setDeploymentAlerts] = useState(() => {
        try { const saved = localStorage.getItem('tg_deploymentAlerts'); return saved ? JSON.parse(saved) : []; } catch { return []; }
    });
    const [citizenReports, setCitizenReports] = useState([]);
    const [toastMessage, setToastMessage] = useState(null);
    const [isDarkMode, setIsDarkMode] = useState(true);

    // Scenario & Historical Pattern Simulation States
    const [selectedWeather, setSelectedWeather] = useState('clear');
    const [selectedEvent, setSelectedEvent] = useState('none');
    const [timeOfDay, setTimeOfDay] = useState('08:30 AM');
    const [isAutoSimulating, setIsAutoSimulating] = useState(false);

    // Persist deployment alerts to localStorage
    React.useEffect(() => {
        localStorage.setItem('tg_deploymentAlerts', JSON.stringify(deploymentAlerts));
    }, [deploymentAlerts]);

    // Recalculate recommendations when locations change
    const refreshLocationsAndRecs = (newLocations, currentWeights = weights) => {
        const updated = recalculateRiskScores(newLocations, currentWeights);
        setLocations(updated);
        setRecommendations(generateDeploymentRecommendations(updated));
    };

    const updateScenarioData = (weather, event, time) => {
        const updated = applyScenarioModifiers(initialLocations, weather, event, time);
        refreshLocationsAndRecs(updated);
    };

    const handleSelectWeather = (weather) => {
        setSelectedWeather(weather);
        updateScenarioData(weather, selectedEvent, timeOfDay);
    };

    const handleSelectEvent = (event) => {
        setSelectedEvent(event);
        updateScenarioData(selectedWeather, event, timeOfDay);
    };

    const handleSelectTimeOfDay = (time) => {
        setTimeOfDay(time);
        updateScenarioData(selectedWeather, selectedEvent, time);
    };

    const handleResetSimulation = () => {
        setSelectedWeather('clear');
        setSelectedEvent('none');
        setTimeOfDay('08:30 AM');
        setIsAutoSimulating(false);
        refreshLocationsAndRecs(initialLocations);
    };

    // Auto-Play Simulation Interval
    React.useEffect(() => {
        if (!isAutoSimulating) return;
        const timeSlots = ['08:30 AM', '01:30 PM', '06:30 PM', '11:00 PM'];
        const interval = setInterval(() => {
            setTimeOfDay((prev) => {
                const currentIndex = timeSlots.indexOf(prev);
                const nextIndex = (currentIndex + 1) % timeSlots.length;
                const nextTime = timeSlots[nextIndex];
                updateScenarioData(selectedWeather, selectedEvent, nextTime);
                return nextTime;
            });
        }, 3500);
        return () => clearInterval(interval);
    }, [isAutoSimulating, selectedWeather, selectedEvent]);

    const cascadingAlert = detectCascadingSpillover(locations);

    const handleAutoDeploySpillover = () => {
        const availableForce = officers.filter((o) => o.status === 'Available').length + 30;
        const optimized = optimizePoliceAllocation(locations, availableForce);
        refreshLocationsAndRecs(optimized);
        showToast(`⚡ Emergency Officers Dispatched to Downstream Bottlenecks! Spillover Controlled.`);
    };

    const handleApplyLiveTimePattern = () => {
        const result = applyLiveTimePatternToLocations(initialLocations, new Date());
        refreshLocationsAndRecs(result.locations);
        showToast(result.advisoryMessage);
    };

    // ============================================================
    // AUTOMATIC LIVE TIME PATTERN ENGINE (Runs every 60 seconds)
    // Continuously syncs dashboard with real IST clock patterns.
    // Fires deployment alerts when transitioning into peak windows.
    // ============================================================
    const lastTimeSlotRef = React.useRef('');

    React.useEffect(() => {
        // Apply immediately on mount
        const applyTimePattern = () => {
            const now = new Date();
            const result = applyLiveTimePatternToLocations(initialLocations, now);
            refreshLocationsAndRecs(result.locations);

            // Detect time slot transitions and fire alerts
            if (lastTimeSlotRef.current && lastTimeSlotRef.current !== result.timeSlotName) {
                // We just entered a new time window
                const hours = now.getHours();

                // Pre-peak and peak alerts
                if (hours >= 7 && hours < 9) {
                    showToast(`🔔 PRE-PEAK ALERT (${result.formattedTime}): Morning rush approaching in ${9 - hours} hour(s). Start deploying Traffic Police to Sitabuldi, Sadar & Medical corridors!`);
                } else if (hours >= 9 && hours < 12) {
                    showToast(`🚨 MORNING PEAK ACTIVE (${result.formattedTime}): Nagpur traffic at 90-100% capacity! ${result.topDeploymentTarget ? `Deploy ${result.topDeploymentTarget.recommendedOfficers} officers to ${result.topDeploymentTarget.name} NOW!` : 'All high-risk zones need full coverage.'}`);
                } else if (hours >= 16 && hours < 17) {
                    showToast(`🔔 PRE-PEAK ALERT (${result.formattedTime}): Evening gridlock approaching! Pre-deploy officers to Sitabuldi, Variety Sq & Rahate Colony before 5 PM surge.`);
                } else if (hours >= 17 && hours < 21) {
                    showToast(`🚨 EVENING PEAK ACTIVE (${result.formattedTime}): Maximum traffic volume! ${result.topDeploymentTarget ? `Priority: ${result.topDeploymentTarget.name} (Risk ${result.topDeploymentTarget.riskScore})` : 'Full deployment active.'}`);
                } else if (hours >= 21 && hours < 23) {
                    showToast(`🌆 POST-PEAK (${result.formattedTime}): Traffic winding down. Begin phased withdrawal from low-risk zones.`);
                } else if (hours >= 23 || hours < 5) {
                    showToast(`🌙 NIGHT MODE (${result.formattedTime}): Minimal traffic. Skeleton crew sufficient. Highway freight patrol advisory active.`);
                }
            }

            lastTimeSlotRef.current = result.timeSlotName;
        };

        // Run immediately
        applyTimePattern();

        // Then run every 60 seconds
        const interval = setInterval(applyTimePattern, 60000);
        return () => clearInterval(interval);
    }, []); // Empty deps — runs on mount, cleans up on unmount
    // Web Audio Synthesizer for Police Dispatch Chime
    const playAlertChime = useCallback(() => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext)
                return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
        }
        catch (e) {
            // Audio autoplay policy fallback
        }
    }, []);
    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 4000);
    };
    // 1. Simulate Incident Trigger
    const handleTriggerSimulation = (data) => {
        const targetLoc = locations.find((l) => l.id === data.locationId);
        if (!targetLoc)
            return;
        // Create new incident
        const newInc = {
            id: `inc-${Date.now()}`,
            type: data.type,
            locationId: data.locationId,
            locationName: targetLoc.name,
            severity: data.severity,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
            description: data.description,
            status: 'Reported',
            assignedOfficers: 0,
        };
        setIncidents((prev) => [newInc, ...prev]);
        // Boost location congestion & obstructions
        const severityBoost = data.severity === 'Critical' ? 25 : data.severity === 'High' ? 18 : data.severity === 'Medium' ? 12 : 6;
        const updatedLocations = locations.map((loc) => {
            if (loc.id === data.locationId) {
                return {
                    ...loc,
                    congestion: Math.min(100, loc.congestion + severityBoost),
                    obstructions: Math.min(100, loc.obstructions + (data.type === 'Road Obstruction' || data.type === 'Accident' ? 30 : 10)),
                    accidents: Math.min(100, loc.accidents + (data.type === 'Accident' ? 25 : 5)),
                };
            }
            return loc;
        });
        refreshLocationsAndRecs(updatedLocations);
        // Create Notification
        const newNotif = {
            id: `notif-${Date.now()}`,
            title: `⚠️ ${data.severity} Incident: ${data.type}`,
            message: `${targetLoc.name} (${targetLoc.zone} Zone) reported ${data.type}. Risk score surged! AI recommends reinforcing deployment.`,
            type: data.severity === 'Critical' ? 'danger' : 'warning',
            timestamp: 'Just now',
            read: false,
            locationId: targetLoc.id,
        };
        setNotifications((prev) => [newNotif, ...prev]);
        // Audio & Toast
        playAlertChime();
        showToast(`🚨 Incident Broadcasted: ${data.type} at ${targetLoc.name}`);
        setMapSelectedLocationId(targetLoc.id);
    };
    const handleCitizenReportSubmit = (reportData) => {
        const targetLoc = locations.find((l) => l.id === reportData.locationId);
        if (!targetLoc)
            return;
        // We can simulate an incident creation from this
        handleTriggerSimulation({
            locationId: reportData.locationId,
            type: reportData.type,
            severity: reportData.severity,
            description: reportData.description
        });
        // Add to citizen reports (mocking backend save)
        const newReport = {
            ...reportData,
            id: `cr-${Date.now()}`,
            trackingId: generateTrackingId(),
            status: 'Assigned',
            assignedInspector: `Insp. ${targetLoc.zone} Zone`,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        };
        setCitizenReports(prev => [newReport, ...prev]);
        setInspectorNotifications(prev => [newReport, ...prev]);
    };
    // Helper: Send deployment alert to Traffic Police dashboard
    const sendDeploymentAlert = (locationName, officerCount, locationId) => {
        const loc = locations.find(l => l.id === locationId);
        const alert = {
            id: `dep-${Date.now()}`,
            type: 'Deployment Order',
            locationName,
            locationId,
            officerCount,
            zone: loc?.zone || '',
            riskLevel: loc?.riskLevel || 'HIGH',
            riskScore: loc?.riskScore || 80,
            marathiName: loc?.marathiName || '',
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
            isDeploymentOrder: true,
        };
        setDeploymentAlerts(prev => [alert, ...prev]);
    };

    // 2. Accept Recommendation
    const handleAcceptRecommendation = (recId) => {
        const rec = recommendations.find((r) => r.id === recId);
        if (!rec)
            return;
        // Update location police count
        const updatedLocations = locations.map((l) => {
            if (l.id === rec.locationId) {
                return {
                    ...l,
                    policeCoverage: rec.recommendedOfficers,
                };
            }
            return l;
        });
        refreshLocationsAndRecs(updatedLocations);
        // Update recommendation status
        setRecommendations((prev) => prev.map((r) => (r.id === recId ? { ...r, status: 'Accepted' } : r)));
        showToast(`✓ Recommendation Accepted: ${rec.recommendedOfficers} Officers deployed to ${rec.locationName}`);
        sendDeploymentAlert(rec.locationName, rec.recommendedOfficers, rec.locationId);
    };
    // 3. Modify Recommendation
    const handleModifyRecommendation = (recId, count) => {
        const rec = recommendations.find((r) => r.id === recId);
        if (!rec)
            return;
        const updatedLocations = locations.map((l) => {
            if (l.id === rec.locationId) {
                return {
                    ...l,
                    policeCoverage: count,
                };
            }
            return l;
        });
        refreshLocationsAndRecs(updatedLocations);
        setRecommendations((prev) => prev.map((r) => (r.id === recId ? { ...r, status: 'Accepted', recommendedOfficers: count } : r)));
        showToast(`✓ Modified Deployment Applied: ${count} Officers assigned to ${rec.locationName}`);
        sendDeploymentAlert(rec.locationName, count, rec.locationId);
    };
    // 4. Reject Recommendation
    const handleRejectRecommendation = (recId, reason) => {
        setRecommendations((prev) => prev.map((r) => (r.id === recId ? { ...r, status: 'Rejected', rejectReason: reason } : r)));
        showToast(`✕ Recommendation Rejected: Override reason logged in police audit trail.`);
    };
    // 5. Auto-Optimize Deployment
    const handleAutoOptimizeDeployment = () => {
        const availableForce = officers.filter((o) => o.status === 'Available').length + 30;
        const optimized = optimizePoliceAllocation(locations, availableForce);
        refreshLocationsAndRecs(optimized);
        showToast(`⚡ AI Auto-Allocation Executed: Balanced force deployed across all critical sectors`);
    };
    // 6. Manual Location Police Update
    const handleUpdateLocationPolice = (locationId, count) => {
        const updatedLocations = locations.map((l) => {
            if (l.id === locationId) {
                return { ...l, policeCoverage: count };
            }
            return l;
        });
        refreshLocationsAndRecs(updatedLocations);
        if (selectedLocationDetail && selectedLocationDetail.id === locationId) {
            setSelectedLocationDetail({ ...selectedLocationDetail, policeCoverage: count });
        }
    };
    // 7. Resolve Incident
    const handleResolveIncident = (incidentId) => {
        setIncidents((prev) => prev.map((i) => (i.id === incidentId ? { ...i, status: 'Resolved' } : i)));
        showToast(`✓ Incident marked as Resolved`);
    };
    // 8. Assign Officer to Incident
    const handleAssignOfficersToIncident = (incidentId) => {
        const inc = incidents.find((i) => i.id === incidentId);
        if (!inc)
            return;
        setIncidents((prev) => prev.map((i) => (i.id === incidentId ? { ...i, assignedOfficers: i.assignedOfficers + 1, status: 'In Progress' } : i)));
        handleUpdateLocationPolice(inc.locationId, (locations.find((l) => l.id === inc.locationId)?.policeCoverage || 0) + 1);
        showToast(`+1 Officer Dispatched to Incident Site`);
    };
    // 9. Reassign Officer
    const handleReassignOfficer = (officerId, newLocationId) => {
        const newLoc = locations.find((l) => l.id === newLocationId);
        if (!newLoc)
            return;
        const officer = officers.find(o => o.id === officerId);
        setOfficers((prev) => prev.map((o) => o.id === officerId
            ? {
                ...o,
                assignedLocationId: newLocationId,
                assignedLocationName: newLoc.name,
                status: 'Deployed',
            }
            : o));
        showToast(`🚔 ${officer?.name || 'Officer'} reassigned to ${newLoc.name}`);
        // Send deployment alert (visible to Traffic Police dashboard)
        sendDeploymentAlert(newLoc.name, 1, newLocationId);
    };
    // 9b. Toggle Rest / Active for Officer
    const handleRestOfficer = (officerId) => {
        const officer = officers.find(o => o.id === officerId);
        if (!officer) return;
        const newStatus = officer.status === 'On Rest' ? 'Deployed' : 'On Rest';
        setOfficers((prev) => prev.map((o) => o.id === officerId
            ? { ...o, status: newStatus }
            : o));
        if (newStatus === 'On Rest') {
            showToast(`☕ ${officer.name} marked as On Rest`);
        } else {
            showToast(`✅ ${officer.name} activated back to Deployed`);
        }
    };
    // 10. Update AI Weights
    const handleUpdateWeights = (newWeights) => {
        setWeights(newWeights);
        refreshLocationsAndRecs(locations, newWeights);
    };
    const handleResetWeights = () => {
        setWeights(defaultWeights);
        refreshLocationsAndRecs(locations, defaultWeights);
    };
    // Summary Metrics
    const highRiskCount = locations.filter((l) => l.riskLevel === 'HIGH').length;
    const activeIncidentsCount = incidents.filter((i) => i.status !== 'Resolved').length;
    const availableOfficersCount = officers.filter((o) => o.status === 'Available').length + 30;
    if (!isAuthenticated) {
        return <LoginPage />;
    }
    if (role === 'citizen') {
        return (<CitizenReportPage locations={locations} onReportSubmit={handleCitizenReportSubmit} myReports={citizenReports} />);
    }
    return (<div className={`min-h-screen ${isDarkMode ? 'bg-[#0e0f13] text-[#e8e6e3]' : 'bg-gray-100 text-gray-900'} flex flex-col font-sans selection:bg-amber-600 selection:text-white transition-colors duration-300`}>
        {/* Citizen reports → Controller sees them */}
        {role === 'commissioner' && (<InspectorNotificationBanner reports={inspectorNotifications} onDismiss={(id) => setInspectorNotifications(prev => prev.filter(r => r.id !== id))} onViewDetails={(id) => {
            setActiveTab('incidents');
            setInspectorNotifications(prev => prev.filter(r => r.id !== id));
        }} />)}
        {/* Deployment orders → Traffic Police sees them */}
        {role === 'inspector' && (<DeploymentAlertBanner alerts={deploymentAlerts} onDismiss={(id) => setDeploymentAlerts(prev => prev.filter(a => a.id !== id))} />)}
        {/* Toast Alert Popup */}
        {toastMessage && (<div className="fixed top-14 right-4 z-50 bg-[#1c1e28] border border-[#d4a843]/40 text-amber-200 px-3 py-1.5 rounded-lg shadow-2xl text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-top duration-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            <span>{toastMessage}</span>
        </div>)}

        {/* Top Navbar */}
        <Navbar notifications={notifications} onOpenSimulateModal={() => setIsSimulateModalOpen(true)} onOpenAIAssistant={() => setIsAIAssistantOpen(true)} onSelectLocation={(locId) => {
            setMapSelectedLocationId(locId);
            const loc = locations.find((l) => l.id === locId);
            if (loc)
                setSelectedLocationDetail(loc);
        }} locations={locations} onMarkNotificationRead={(id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))} isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(prev => !prev)} />

        {/* Main Body Layout: Sidebar + View Content */}
        <div className="flex-1 flex overflow-hidden">
            {/* Navigation Sidebar */}
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} locations={locations} incidents={incidents} officers={officers} highRiskCount={highRiskCount} />

            {/* Dynamic Content View Area */}
            <main className="flex-1 p-3 lg:p-4 overflow-y-auto max-w-[1600px] mx-auto w-full">
                {/* Historical Traffic Scenario Simulation Engine */}
                <ScenarioSimulationBar
                    selectedWeather={selectedWeather}
                    onSelectWeather={handleSelectWeather}
                    selectedEvent={selectedEvent}
                    onSelectEvent={handleSelectEvent}
                    timeOfDay={timeOfDay}
                    onSelectTimeOfDay={handleSelectTimeOfDay}
                    isAutoSimulating={isAutoSimulating}
                    onToggleAutoSimulate={() => setIsAutoSimulating(!isAutoSimulating)}
                    cascadingAlert={cascadingAlert}
                    onAutoDeploySpillover={handleAutoDeploySpillover}
                    onResetSimulation={handleResetSimulation}
                />

                {/* Always Render KPI Cards on Top */}
                <KPIHeader highRiskCount={highRiskCount} activeIncidentsCount={activeIncidentsCount} availableOfficers={availableOfficersCount} avgResponseTime={12.4} highRiskDiff={3} incidentsDiff={2} />

                {/* TAB: DASHBOARD (Full Command Center Overview) */}
                {activeTab === 'dashboard' && (<div className="space-y-3">
                    {/* Top Row: Tactical Leaflet Map + AI Recommendations Side-by-Side */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch min-h-[500px]">
                        {/* Map (8 Cols) */}
                        <div className="lg:col-span-8 h-[500px]">
                            <TrafficMap locations={locations} incidents={incidents} cctvFeeds={cctvFeeds} selectedLocationId={mapSelectedLocationId} onSelectLocation={(locId) => {
                                setMapSelectedLocationId(locId);
                                const loc = locations.find((l) => l.id === locId);
                                if (loc)
                                    setSelectedLocationDetail(loc);
                            }} onDeployOfficers={(loc) => {
                                handleUpdateLocationPolice(loc.id, loc.recommendedOfficers);
                                showToast(`🚔 Deployed ${loc.recommendedOfficers} officers to ${loc.name}`);
                                sendDeploymentAlert(loc.name, loc.recommendedOfficers, loc.id);
                            }} onViewLocationDetails={(loc) => setSelectedLocationDetail(loc)} isDarkMode={isDarkMode} />
                        </div>

                        {/* AI Recommendations Panel (4 Cols) */}
                        <div className="lg:col-span-4 h-[500px]">
                            <AIDeploymentRecommendations recommendations={recommendations} locations={locations} onAccept={handleAcceptRecommendation} onModify={handleModifyRecommendation} onReject={handleRejectRecommendation} onSelectLocation={(locId) => {
                                setMapSelectedLocationId(locId);
                                const loc = locations.find((l) => l.id === locId);
                                if (loc)
                                    setSelectedLocationDetail(loc);
                            }} />
                        </div>
                    </div>

                    {/* Baseline vs AI Comparison */}
                    <BaselineComparison locations={locations} />

                    {/* High Risk Ranked Locations + Recent Incidents */}
                    <RecentIncidentsTable incidents={incidents} locations={locations} onSelectLocation={(locId) => {
                        setMapSelectedLocationId(locId);
                        const loc = locations.find((l) => l.id === locId);
                        if (loc)
                            setSelectedLocationDetail(loc);
                    }} onViewLocationDetails={(loc) => setSelectedLocationDetail(loc)} onViewAllIncidents={() => setActiveTab('incidents')} />
                </div>)}

                {/* TAB: RISK HEATMAP */}
                {activeTab === 'heatmap' && (<div className="space-y-3">
                    <div className="h-[650px]">
                        <TrafficMap locations={locations} incidents={incidents} cctvFeeds={cctvFeeds} selectedLocationId={mapSelectedLocationId} onSelectLocation={(locId) => {
                            setMapSelectedLocationId(locId);
                            const loc = locations.find((l) => l.id === locId);
                            if (loc)
                                setSelectedLocationDetail(loc);
                        }} onDeployOfficers={(loc) => handleUpdateLocationPolice(loc.id, loc.recommendedOfficers)} onViewLocationDetails={(loc) => setSelectedLocationDetail(loc)} />
                    </div>
                </div>)}

                {/* TAB: RISK ANALYSIS (Analytics & Charts) */}
                {activeTab === 'risk-analysis' && (<RiskAnalysisView locations={locations} incidents={incidents} />)}

                {/* TAB: DEPLOYMENT PLANNER */}
                {activeTab === 'deployment' && (<DeploymentPlanner locations={locations} officers={officers} onUpdateLocationPolice={handleUpdateLocationPolice} onAutoOptimizeDeployment={handleAutoOptimizeDeployment} onSelectLocation={(locId) => {
                    setMapSelectedLocationId(locId);
                    const loc = locations.find((l) => l.id === locId);
                    if (loc)
                        setSelectedLocationDetail(loc);
                }} />)}

                {/* TAB: INCIDENTS */}
                {activeTab === 'incidents' && (<IncidentsView incidents={incidents} locations={locations} onOpenSimulateModal={() => setIsSimulateModalOpen(true)} onResolveIncident={handleResolveIncident} onAssignOfficersToIncident={handleAssignOfficersToIncident} onSelectLocation={(locId) => {
                    setMapSelectedLocationId(locId);
                    const loc = locations.find((l) => l.id === locId);
                    if (loc)
                        setSelectedLocationDetail(loc);
                }} />)}

                {/* TAB: CCTV MONITOR */}
                {activeTab === 'cctv' && (<CCTVMonitorView cctvFeeds={cctvFeeds} onSelectLocation={(locId) => {
                    setMapSelectedLocationId(locId);
                    const loc = locations.find((l) => l.id === locId);
                    if (loc)
                        setSelectedLocationDetail(loc);
                }} />)}

                {/* TAB: REPORTS */}
                {activeTab === 'reports' && (<ReportsView locations={locations} incidents={incidents} officers={officers} />)}

                {/* TAB: PERSONNEL */}
                {activeTab === 'personnel' && (<PersonnelView officers={officers} locations={locations} onReassignOfficer={handleReassignOfficer} canReassign={role === 'commissioner'} onRestOfficer={handleRestOfficer} />)}

                {/* TAB: SETTINGS */}
                {activeTab === 'settings' && (<SettingsView weights={weights} onUpdateWeights={handleUpdateWeights} onResetWeights={handleResetWeights} />)}

                {/* Footer */}
                <Footer />
            </main>
        </div>

        {/* MODALS */}
        {/* 1. Simulate Incident Modal */}
        <SimulateIncidentModal isOpen={isSimulateModalOpen} onClose={() => setIsSimulateModalOpen(false)} locations={locations} onTriggerSimulation={handleTriggerSimulation} />

        {/* 2. Traffic AI Assistant Modal */}
        <AIAssistantModal isOpen={isAIAssistantOpen} onClose={() => setIsAIAssistantOpen(false)} locations={locations} incidents={incidents} officers={officers} onSelectLocation={(locId) => {
            setMapSelectedLocationId(locId);
            setIsAIAssistantOpen(false);
        }} />

        {/* 3. Location Explainable AI Details Modal */}
        <LocationDetailsModal location={selectedLocationDetail} onClose={() => setSelectedLocationDetail(null)} onUpdatePolice={handleUpdateLocationPolice} incidents={incidents} cctvFeeds={cctvFeeds} />
    </div>);
}
export function App() {
    return (<AuthProvider>
        <AppContent />
    </AuthProvider>);
}
export default App;
