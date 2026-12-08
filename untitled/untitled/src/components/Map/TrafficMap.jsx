import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Flame, Eye, Crosshair, Radio } from 'lucide-react';
export const TrafficMap = ({ locations, incidents, cctvFeeds, selectedLocationId, onSelectLocation, onDeployOfficers, onViewLocationDetails, isDarkMode }) => {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersLayerRef = useRef(null);
    const circlesLayerRef = useRef(null);
    const incidentsLayerRef = useRef(null);
    const cctvLayerRef = useRef(null);
    const tileLayerRef = useRef(null);
    const [riskFilter, setRiskFilter] = useState('ALL');
    const [showHeatCircles, setShowHeatCircles] = useState(true);
    const [showCCTV, setShowCCTV] = useState(true);
    const [showIncidents, setShowIncidents] = useState(true);
    const [mapStyle, setMapStyle] = useState('dark');
    // Center on Nagpur
    const NAGPUR_CENTER = [21.1458, 79.0882];

    // Dynamic map basemap updater
    useEffect(() => {
        if (tileLayerRef.current) {
            tileLayerRef.current.setUrl(
                isDarkMode
                    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
                    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            );
        }
    }, [isDarkMode]);

    // Initialize Map
    useEffect(() => {
        if (!mapContainerRef.current || mapInstanceRef.current)
            return;
        const map = L.map(mapContainerRef.current, {
            center: NAGPUR_CENTER,
            zoom: 13,
            minZoom: 11,
            maxZoom: 18,
            zoomControl: false,
        });
        
        // CartoDB Basemap depending on theme
        const baseLayerUrl = isDarkMode
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

        const tileLayer = L.tileLayer(baseLayerUrl, {
            attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap contributors | Nagpur Traffic Police',
            subdomains: 'abcd',
            maxZoom: 19,
        });
        tileLayer.addTo(map);
        tileLayerRef.current = tileLayer;

        // Layer groups for markers, circles, cctv, incidents
        const circlesLayer = L.layerGroup().addTo(map);
        const markersLayer = L.layerGroup().addTo(map);
        const incidentsLayer = L.layerGroup().addTo(map);
        const cctvLayer = L.layerGroup().addTo(map);
        circlesLayerRef.current = circlesLayer;
        markersLayerRef.current = markersLayer;
        incidentsLayerRef.current = incidentsLayer;
        cctvLayerRef.current = cctvLayer;
        mapInstanceRef.current = map;
        // Fix map sizing on resize
        const resizeObserver = new ResizeObserver(() => {
            map.invalidateSize();
        });
        resizeObserver.observe(mapContainerRef.current);
        return () => {
            resizeObserver.disconnect();
            map.remove();
            mapInstanceRef.current = null;
        };
    }, []);
    // Update Markers and Heat Circles
    useEffect(() => {
        const map = mapInstanceRef.current;
        if (!map || !markersLayerRef.current || !circlesLayerRef.current)
            return;
        markersLayerRef.current.clearLayers();
        circlesLayerRef.current.clearLayers();
        const filteredLocations = locations.filter((loc) => riskFilter === 'ALL' || loc.riskLevel === riskFilter);
        filteredLocations.forEach((loc) => {
            const isSelected = loc.id === selectedLocationId;
            const isHigh = loc.riskLevel === 'HIGH';
            const isMedium = loc.riskLevel === 'MEDIUM';
            const isLow = loc.riskLevel === 'LOW';

            // Red for High, Yellow for Medium, Green for Low
            const color = isHigh ? '#ef4444' : isMedium ? '#eab308' : '#10b981';

            // 1. Draw Heat / Risk Radius Circle
            if (showHeatCircles) {
                const radius = isHigh ? 900 : isMedium ? 600 : 380;
                const circle = L.circle([loc.latitude, loc.longitude], {
                    radius: radius,
                    color: color,
                    weight: isSelected ? 3 : 1.8,
                    opacity: 0.95,
                    fillColor: color,
                    fillOpacity: isHigh ? 0.32 : isMedium ? 0.22 : 0.2,
                    className: isHigh ? 'pulse-ring-red' : isMedium ? 'pulse-ring-yellow' : '',
                });
                circle.addTo(circlesLayerRef.current);
            }
            // 2. Custom Glowing HTML Marker Icon — using inline styles (Tailwind doesn't apply inside Leaflet injected HTML)
            const bgColor = isHigh ? '#450a0a' : isMedium ? '#422006' : '#052e16';
            const borderColor = isHigh ? '#ef4444' : isMedium ? '#eab308' : '#10b981';
            const textColor = isHigh ? '#fecaca' : isMedium ? '#fef08a' : '#bbf7d0';
            const glowColor = isHigh ? 'rgba(239,68,68,0.5)' : isMedium ? 'rgba(234,179,8,0.4)' : 'rgba(16,185,129,0.3)';
            const pingHtml = isHigh
                ? `<div style="position:absolute;inset:-10px;border-radius:9999px;background:rgba(239,68,68,0.35);animation:ping 1.2s cubic-bezier(0,0,0.2,1) infinite;"></div>`
                : isMedium
                ? `<div style="position:absolute;inset:-8px;border-radius:9999px;background:rgba(234,179,8,0.25);animation:pulse 2s cubic-bezier(0.4,0,0.6,1) infinite;"></div>`
                : '';
            const ringStyle = isSelected ? `outline: 3px solid #22d3ee; outline-offset: 3px;` : '';
            const markerHtml = `
        <div style="position:relative;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);width:36px;height:36px;">
          ${pingHtml}
          <div style="width:36px;height:36px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:900;font-size:11px;background:${bgColor};color:${textColor};border:2.5px solid ${borderColor};box-shadow:0 0 12px ${glowColor},0 2px 8px rgba(0,0,0,0.8);${ringStyle}cursor:pointer;transition:transform 0.15s;">
            ${loc.riskScore}
          </div>
          <div style="position:absolute;bottom:-20px;white-space:nowrap;padding:2px 6px;border-radius:4px;background:rgba(2,6,23,0.96);border:1px solid rgba(100,116,139,0.5);font-size:10px;font-weight:700;color:#f1f5f9;pointer-events:none;">
            ${loc.name.split(' ')[0]}${loc.status === 'Unmanned' ? ' ⚠️' : ''}
          </div>
        </div>
      `;
            const customIcon = L.divIcon({
                className: 'custom-traffic-marker',
                html: markerHtml,
                iconSize: [36, 36],
                iconAnchor: [18, 18],
            });
            const marker = L.marker([loc.latitude, loc.longitude], { icon: customIcon });
            // Create rich popup
            const statusBadge = loc.status === 'Unmanned'
                ? '<span class="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-bold">⚠️ UNMANNED</span>'
                : loc.status === 'Under-covered'
                    ? '<span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold">⚠️ Under-covered</span>'
                    : '<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold">✓ Optimal</span>';
            const reasonsHtml = loc.primaryReasons
                .slice(0, 3)
                .map((r) => `<li class="text-[11px] text-slate-300 flex items-start gap-1.5"><span class="text-cyan-400 mt-0.5">•</span><span>${r}</span></li>`)
                .join('');
            const popupContent = document.createElement('div');
            popupContent.className = 'p-3.5 max-w-[280px] sm:max-w-[320px] font-sans';
            popupContent.innerHTML = `
        <div class="flex items-start justify-between gap-2 border-b border-slate-700/80 pb-2 mb-2">
          <div>
            <h3 class="font-extrabold text-sm text-white">${loc.name}</h3>
            <p class="text-[11px] text-slate-400">${loc.marathiName || ''} • ${loc.zone} Zone</p>
          </div>
          <div class="text-right">
            <span class="font-mono text-base font-extrabold ${isHigh ? 'text-red-400' : isMedium ? 'text-amber-400' : 'text-emerald-400'}">
              ${loc.riskScore}<span class="text-xs text-slate-400">/100</span>
            </span>
            <div class="text-[10px] uppercase font-bold tracking-wider ${isHigh ? 'text-red-400' : isMedium ? 'text-amber-400' : 'text-emerald-400'}">
              ${loc.riskLevel} RISK
            </div>
          </div>
        </div>

        <div class="mb-2.5">
          <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Key Risk Factors:</div>
          <ul class="space-y-1">${reasonsHtml}</ul>
        </div>

        <div class="grid grid-cols-2 gap-2 bg-slate-950/70 p-2 rounded-lg border border-slate-800 mb-3 text-xs">
          <div>
            <span class="text-[10px] text-slate-400 block">Current Coverage</span>
            <span class="font-mono font-bold text-white">${loc.policeCoverage} Officer${loc.policeCoverage === 1 ? '' : 's'}</span>
          </div>
          <div>
            <span class="text-[10px] text-slate-400 block">AI Recommended</span>
            <span class="font-mono font-bold text-cyan-400">${loc.recommendedOfficers} Officers</span>
          </div>
        </div>

        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="text-xs text-slate-400">Status:</span>
          ${statusBadge}
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
          <button id="popup-btn-details-${loc.id}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-colors flex items-center justify-center gap-1 cursor-pointer">
            View Details
          </button>
          <button id="popup-btn-deploy-${loc.id}" class="w-full px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white border border-cyan-400/40 shadow-sm shadow-cyan-900/50 transition-colors flex items-center justify-center gap-1 cursor-pointer">
            Deploy Officers
          </button>
        </div>
      `;
            // Attach event listeners for popup buttons
            const detailsBtn = popupContent.querySelector(`#popup-btn-details-${loc.id}`);
            if (detailsBtn) {
                detailsBtn.addEventListener('click', () => {
                    onViewLocationDetails(loc);
                });
            }
            const deployBtn = popupContent.querySelector(`#popup-btn-deploy-${loc.id}`);
            if (deployBtn) {
                deployBtn.addEventListener('click', () => {
                    onDeployOfficers(loc);
                });
            }
            marker.bindPopup(popupContent, { maxWidth: 340, className: 'police-control-popup' });
            marker.on('click', () => {
                onSelectLocation(loc.id);
            });
            marker.addTo(markersLayerRef.current);
            if (isSelected) {
                marker.openPopup();
            }
        });
        // 3. CCTV Feed markers
        if (showCCTV && cctvLayerRef.current) {
            cctvLayerRef.current.clearLayers();
            cctvFeeds.forEach((feed) => {
                const cctvHtml = `
          <div class="p-1 rounded-md bg-cyan-950/90 border border-cyan-400 text-cyan-300 text-[10px] font-mono flex items-center gap-1 shadow-lg transform hover:scale-110 cursor-pointer">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>${feed.cameraId}</span>
          </div>
        `;
                const cctvIcon = L.divIcon({
                    className: 'cctv-marker',
                    html: cctvHtml,
                    iconSize: [60, 20],
                    iconAnchor: [30, 10],
                });
                const cctvMarker = L.marker([feed.latitude, feed.longitude + 0.003], { icon: cctvIcon });
                cctvMarker.bindTooltip(`<b>${feed.name}</b><br/>Vehicles: ${feed.vehiclesPerMin}/min | Violations: ${feed.violationsCount}`, {
                    className: 'bg-slate-900 text-white text-xs border border-cyan-500/40 rounded px-2 py-1',
                });
                cctvMarker.addTo(cctvLayerRef.current);
            });
        }
        // 4. Incident Pins
        if (showIncidents && incidentsLayerRef.current) {
            incidentsLayerRef.current.clearLayers();
            const activeInc = incidents.filter((i) => i.status !== 'Resolved');
            activeInc.forEach((inc) => {
                const loc = locations.find((l) => l.id === inc.locationId);
                if (!loc)
                    return;
                const incHtml = `
          <div class="w-6 h-6 rounded-full bg-orange-600 border-2 border-white text-white flex items-center justify-center text-[10px] font-extrabold shadow-lg animate-bounce">
            !
          </div>
        `;
                const incIcon = L.divIcon({
                    className: 'incident-marker',
                    html: incHtml,
                    iconSize: [24, 24],
                    iconAnchor: [12, 24],
                });
                const incMarker = L.marker([loc.latitude + 0.002, loc.longitude - 0.002], { icon: incIcon });
                incMarker.bindTooltip(`<b>Incident: ${inc.type}</b><br/>${inc.description}`, {
                    className: 'bg-slate-900 text-orange-300 text-xs border border-orange-500/50 rounded px-2 py-1',
                });
                incMarker.addTo(incidentsLayerRef.current);
            });
        }
    }, [locations, incidents, cctvFeeds, selectedLocationId, riskFilter, showHeatCircles, showCCTV, showIncidents]);
    // Fly to selected location
    useEffect(() => {
        if (!selectedLocationId || !mapInstanceRef.current)
            return;
        const loc = locations.find((l) => l.id === selectedLocationId);
        if (loc) {
            mapInstanceRef.current.flyTo([loc.latitude, loc.longitude], 15, { duration: 1.2 });
        }
    }, [selectedLocationId, locations]);
    const handleRecenter = () => {
        if (mapInstanceRef.current) {
            mapInstanceRef.current.flyTo(NAGPUR_CENTER, 13, { duration: 1 });
        }
    };
    const handleZoomIn = () => {
        if (mapInstanceRef.current)
            mapInstanceRef.current.zoomIn();
    };
    const handleZoomOut = () => {
        if (mapInstanceRef.current)
            mapInstanceRef.current.zoomOut();
    };
    return (<div className="relative w-full h-full min-h-[500px] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col">
      {/* Top Map Toolbar */}
      <div className="absolute top-3 left-3 right-3 z-[1000] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Risk Level Filter Chips */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 shadow-xl pointer-events-auto">
          <span className="text-[10px] font-bold text-slate-400 px-2 uppercase tracking-wider font-mono">
            Filter Risk:
          </span>
          <button onClick={() => setRiskFilter('ALL')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${riskFilter === 'ALL'
            ? 'bg-blue-600 text-white shadow-sm shadow-blue-900'
            : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            All ({locations.length})
          </button>
          <button onClick={() => setRiskFilter('HIGH')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${riskFilter === 'HIGH'
            ? 'bg-red-600 text-white shadow-sm shadow-red-900'
            : 'text-red-400 hover:bg-red-950/50'}`}>
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
            High ({locations.filter((l) => l.riskLevel === 'HIGH').length})
          </button>
          <button onClick={() => setRiskFilter('MEDIUM')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${riskFilter === 'MEDIUM'
            ? 'bg-amber-600 text-white shadow-sm shadow-amber-900'
            : 'text-amber-400 hover:bg-amber-950/50'}`}>
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            Medium ({locations.filter((l) => l.riskLevel === 'MEDIUM').length})
          </button>
          <button onClick={() => setRiskFilter('LOW')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${riskFilter === 'LOW'
            ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-900'
            : 'text-emerald-400 hover:bg-emerald-950/50'}`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Low ({locations.filter((l) => l.riskLevel === 'LOW').length})
          </button>
        </div>

        {/* Layer Toggles & Map Controls */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 shadow-xl pointer-events-auto">
          <button onClick={() => setShowHeatCircles(!showHeatCircles)} title="Toggle Heat Zones" className={`px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${showHeatCircles ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Flame className="w-3.5 h-3.5 text-cyan-400"/>
            <span className="hidden sm:inline">Heat Zones</span>
          </button>
          <button onClick={() => setShowCCTV(!showCCTV)} title="Toggle Camera Pins" className={`px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${showCCTV ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Eye className="w-3.5 h-3.5 text-blue-400"/>
            <span className="hidden sm:inline">Smart Cameras</span>
          </button>
          <button onClick={() => setShowIncidents(!showIncidents)} title="Toggle Incident Pins" className={`px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${showIncidents ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Radio className="w-3.5 h-3.5 text-orange-400"/>
            <span className="hidden sm:inline">Incidents</span>
          </button>
          <div className="w-px h-4 bg-slate-700 mx-0.5"></div>
          <button onClick={handleRecenter} title="Recenter Map on Nagpur" className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
            <Crosshair className="w-4 h-4 text-cyan-400"/>
          </button>
        </div>
      </div>

      {/* Map Element Container */}
      <div ref={mapContainerRef} className="w-full flex-1 z-10"/>

      {/* Bottom Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-2xl flex flex-wrap items-center gap-3.5 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500 border border-red-300 shadow-sm shadow-red-500 animate-pulse"></span>
          <span className="text-slate-200 font-semibold">High Risk (75+)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500 border border-amber-300"></span>
          <span className="text-slate-200 font-medium">Medium Risk (60-74)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500 border border-emerald-300"></span>
          <span className="text-slate-200 font-medium">Low Risk (0-59)</span>
        </div>
      </div>

      {/* Map Zoom Controls */}
      <div className="absolute bottom-3 right-3 z-[1000] flex flex-col gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 shadow-2xl">
        <button onClick={handleZoomIn} className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-base text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer" title="Zoom In">
          +
        </button>
        <div className="h-px bg-slate-800"></div>
        <button onClick={handleZoomOut} className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-base text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer" title="Zoom Out">
          -
        </button>
      </div>
    </div>);
};
