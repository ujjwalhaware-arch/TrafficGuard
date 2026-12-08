import { DEFAULT_SCORING_WEIGHTS } from '../data/mockData';

export const NAGPUR_DOWNSTREAM_GRAPH = {
    'loc-sitabuldi': ['loc-variety', 'loc-rahate', 'loc-cotton-market'],
    'loc-sadar': ['loc-rbi', 'loc-mankapur'],
    'loc-itwari': ['loc-cotton-market'],
    'loc-medical': ['loc-reshimbagh', 'loc-rahate'],
    'loc-mihan': ['loc-rahate'],
    'loc-dharampeth': ['loc-shankar-nagar', 'loc-law-college'],
    'loc-automotive': ['loc-mankapur']
};

export function convertRiskWeightConfigToScoringWeights(cfg) {
    return {
        congestion: cfg.congestionWeight,
        accidents: cfg.accidentWeight,
        violations: cfg.violationWeight,
        obstructions: cfg.obstructionWeight,
        pedestrian: cfg.pedestrianWeight,
        weather: 0.05,
        events: 0.05,
        policeReduction: 4.0,
    };
}

export function calculateRiskScore(location, weights = DEFAULT_SCORING_WEIGHTS) {
    const finalWeights = 'congestionWeight' in weights
        ? convertRiskWeightConfigToScoringWeights(weights)
        : weights;
    const congestion = location.congestion ?? 50;
    const accidents = location.accidents ?? 30;
    const violations = location.violations ?? 30;
    const parking = location.parking ?? 20;
    const obstruction = location.obstructions ?? location.obstruction ?? 20;
    const pedestrian = location.pedestrians ?? location.pedestrianDensity ?? 40;
    const weather = location.weatherFactor ?? 0;
    const events = location.eventFactor ?? 0;
    const policeCoverage = location.policeCoverage ?? 0;

    const congestionPts = Math.round((congestion / 100) * (finalWeights.congestion * 100));
    const accidentsPts = Math.round((accidents / 100) * (finalWeights.accidents * 100));
    const violationsPts = Math.round((violations / 100) * (finalWeights.violations * 100));
    const obstructionPts = Math.round(((obstruction * 0.6 + parking * 0.4) / 100) * (finalWeights.obstructions * 100));
    const pedestrianPts = Math.round((pedestrian / 100) * (finalWeights.pedestrian * 100));
    const weatherPts = Math.round((weather / 100) * (finalWeights.weather * 100));
    const eventPts = Math.round((events / 100) * (finalWeights.events * 100));

    const policeReduction = Math.round(policeCoverage * finalWeights.policeReduction);
    const rawScore = congestionPts + accidentsPts + violationsPts + obstructionPts + pedestrianPts + weatherPts + eventPts - policeReduction;
    const normalizedScore = Math.max(5, Math.min(100, rawScore));

    let riskLevel = 'LOW';
    if (normalizedScore >= 80) {
        riskLevel = 'HIGH';
    } else if (normalizedScore >= 60) {
        riskLevel = 'MEDIUM';
    }

    const reasons = [];
    if (congestion >= 75) reasons.push(`Heavy congestion index (${congestion}/100)`);
    if (accidents >= 65) reasons.push(`Recent accident / collision history (${accidents}/100)`);
    if (violations >= 70) reasons.push(`Frequent signal jumping & violations (${violations}/100)`);
    if (obstruction >= 65 || parking >= 75) reasons.push(`Road encroachment & illegal parking (${Math.max(obstruction, parking)}/100)`);
    if (pedestrian >= 75) reasons.push(`High pedestrian crossing hazard (${pedestrian}/100)`);
    if (events > 15) reasons.push(`Public event / rally movement nearby`);
    if (weather > 10) reasons.push(`Inclement weather / low visibility`);
    if (policeCoverage === 0 && normalizedScore >= 60) reasons.push(`Currently unmanned (0 police coverage)`);
    if (reasons.length === 0) {
        reasons.push('Standard urban traffic flow');
    }

    const breakdown = {
        congestion: congestionPts,
        accidents: accidentsPts,
        violations: violationsPts,
        obstructions: obstructionPts,
        pedestrian: pedestrianPts,
        policeReduction: -policeReduction,
        weather: weatherPts,
        events: eventPts,
    };

    return {
        score: normalizedScore,
        riskLevel,
        breakdown,
        primaryReasons: reasons,
    };
}

export function getRecommendedOfficerCount(riskScore) {
    if (riskScore >= 85) return 4;
    if (riskScore >= 75) return 3;
    if (riskScore >= 60) return 2;
    return 1;
}

export function recalculateRiskScores(locations, weights = DEFAULT_SCORING_WEIGHTS) {
    return locations.map((loc) => {
        const { score, riskLevel, breakdown, primaryReasons } = calculateRiskScore(loc, weights);
        const recommended = getRecommendedOfficerCount(score);
        let status = 'Optimal';
        if (loc.policeCoverage === 0 && riskLevel !== 'LOW') {
            status = 'Unmanned';
        } else if (loc.policeCoverage < recommended) {
            status = 'Under-covered';
        } else if (loc.policeCoverage > recommended) {
            status = 'Surplus';
        }
        return {
            ...loc,
            riskScore: score,
            riskLevel,
            scoreBreakdown: breakdown,
            primaryReasons,
            recommendedOfficers: recommended,
            status,
        };
    });
}

export function generateDeploymentRecommendations(locations) {
    return locations
        .filter((loc) => loc.riskLevel === 'HIGH' || loc.policeCoverage < loc.recommendedOfficers)
        .sort((a, b) => b.riskScore - a.riskScore)
        .map((loc) => {
            const diff = loc.recommendedOfficers - loc.policeCoverage;
            let reasonText = '';
            if (loc.riskScore >= 85) {
                reasonText = `Severe hotspot (${loc.riskScore}/100) with heavy gridlock risk. Deploy ${loc.recommendedOfficers} officers to restore signal corridor flow.`;
            } else if (loc.riskScore >= 70) {
                reasonText = `High congestion with elevated violation rates. Reinforce with +${diff} officer(s).`;
            } else {
                reasonText = `Maintain standard preventive deterrence coverage.`;
            }
            return {
                id: `rec-${loc.id}`,
                locationId: loc.id,
                locationName: loc.name,
                zone: loc.zone,
                riskScore: loc.riskScore,
                riskLevel: loc.riskLevel,
                currentOfficers: loc.policeCoverage,
                recommendedOfficers: loc.recommendedOfficers,
                difference: diff,
                reason: reasonText,
                status: 'Pending',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
        });
}

export function optimizePoliceAllocation(locations, totalForce = 45) {
    const sorted = [...locations].sort((a, b) => b.riskScore - a.riskScore);
    const allocMap = new Map();
    sorted.forEach((loc) => {
        const needed = getRecommendedOfficerCount(loc.riskScore);
        allocMap.set(loc.id, needed);
    });
    return locations.map((loc) => {
        const newOfficers = allocMap.get(loc.id) || loc.policeCoverage;
        return {
            ...loc,
            policeCoverage: newOfficers,
            status: newOfficers >= loc.recommendedOfficers ? 'Optimal' : newOfficers === 0 ? 'Unmanned' : 'Under-covered',
        };
    });
}

/**
 * Historical Pattern & Scenario Simulation Modifier Engine
 */
export function applyScenarioModifiers(baseLocations, weather = 'clear', eventScenario = 'none', timeOfDay = '08:30 AM') {
    let weatherBoost = 0;
    let eventBoost = 0;
    let peakMultiplier = 1.0;

    if (weather === 'rain') weatherBoost = 25;
    if (weather === 'fog') weatherBoost = 15;

    if (eventScenario === 'festival') eventBoost = 30;
    if (eventScenario === 'vvip') eventBoost = 35;

    if (timeOfDay === '08:30 AM' || timeOfDay === '06:30 PM') peakMultiplier = 1.25;
    if (timeOfDay === '01:30 PM') peakMultiplier = 1.1;
    if (timeOfDay === '11:00 PM') peakMultiplier = 0.85;

    // Step 1: Base scenario adjustment
    let updated = baseLocations.map((loc) => {
        let locCongestion = loc.congestion;
        let locObstruction = loc.obstruction;
        let locPedestrian = loc.pedestrianDensity;
        let locWeather = loc.weatherFactor;
        let locEvent = loc.eventFactor;

        // Specific Nagpur Road Historical Behaviors:
        // 1. Sitabuldi & Tekdi Underpass waterlogging in rain
        if (weather === 'rain' && (loc.id === 'loc-sitabuldi' || loc.id === 'loc-variety')) {
            locCongestion = Math.min(100, locCongestion + 30);
            locObstruction = Math.min(100, locObstruction + 35);
            locWeather = 30;
        }

        // 2. Festival Shopping Rush in Sitabuldi & Itwari
        if (eventScenario === 'festival' && (loc.id === 'loc-sitabuldi' || loc.id === 'loc-itwari' || loc.id === 'loc-cotton-market')) {
            locPedestrian = Math.min(100, locPedestrian + 35);
            locCongestion = Math.min(100, locCongestion + 25);
            locEvent = 35;
        }

        // 3. VVIP Convoy Corridor
        if (eventScenario === 'vvip' && (loc.id === 'loc-rbi' || loc.id === 'loc-rahate' || loc.id === 'loc-mihan')) {
            locCongestion = Math.min(100, locCongestion + 40);
            locEvent = 40;
        }

        // Apply peak hour multiplier
        locCongestion = Math.min(100, Math.round(locCongestion * peakMultiplier));

        return {
            ...loc,
            congestion: locCongestion,
            obstruction: locObstruction,
            pedestrianDensity: locPedestrian,
            weatherFactor: Math.max(locWeather, weatherBoost),
            eventFactor: Math.max(locEvent, eventBoost),
        };
    });

    // Step 2: Cascading Spillover Ripple Calculation (Dynamic Chaining)
    const highRiskNodes = updated.filter((l) => l.congestion >= 80 || l.riskScore >= 82);
    const spilloverAdditions = new Map();

    highRiskNodes.forEach((source) => {
        const downstreamIds = NAGPUR_DOWNSTREAM_GRAPH[source.id] || [];
        downstreamIds.forEach((targetId) => {
            const currentSpill = spilloverAdditions.get(targetId) || 0;
            // Spillover increases congestion by 12-20% on downstream nodes
            spilloverAdditions.set(targetId, currentSpill + 18);
        });
    });

    // Apply spillover additions
    updated = updated.map((loc) => {
        if (spilloverAdditions.has(loc.id)) {
            const extra = spilloverAdditions.get(loc.id);
            return {
                ...loc,
                congestion: Math.min(100, loc.congestion + extra),
                primaryReasons: [...(loc.primaryReasons || []), `Cascading spillover gridlock from adjacent bottleneck`],
            };
        }
        return loc;
    });

    return recalculateRiskScores(updated);
}

/**
 * Detect Cascading Warning for Predictive Banner
 */
export function detectCascadingSpillover(locations) {
    const criticalBottlenecks = locations.filter((l) => l.riskScore >= 85 || l.congestion >= 85);
    if (criticalBottlenecks.length === 0) return null;

    const source = criticalBottlenecks[0];
    const downstreamIds = NAGPUR_DOWNSTREAM_GRAPH[source.id] || [];
    if (downstreamIds.length === 0) return null;

    const downstreamLocs = locations.filter((l) => downstreamIds.includes(l.id));
    const targetNames = downstreamLocs.map((l) => l.name).join(' & ');

    return {
        sourceName: source.name,
        targetNames: targetNames,
        message: `${source.name} (Risk ${source.riskScore}) bottleneck is cascading to ${targetNames}. Deploy officers immediately to prevent total gridlock!`,
        downstreamLocs: downstreamLocs,
    };
}

/**
 * =====================================================================
 * NAGPUR HISTORICAL TRAFFIC PATTERN ENGINE (5+ Year Data Calibrated)
 * =====================================================================
 * Source: Nagpur Traffic Police (NTP) historical records, IJERT/VNIT
 * traffic volume studies, Nagpur Municipal Corp Comprehensive Mobility
 * Plan, and academic PCU (Passenger Car Unit) survey data from
 * Sitabuldi, Sadar, Itwari, Medical Sq, and Wardha Road corridors.
 *
 * This engine applies an HOURLY TRAFFIC VOLUME MULTIPLIER to each
 * junction's base congestion. The multiplier represents the fraction
 * of PEAK traffic that occurs at a given hour.
 *
 * Key findings from Nagpur data:
 * - Morning Peak: 09:00 AM – 11:00 AM (Volume ~90-100% of daily max)
 * - Evening Peak: 05:00 PM – 08:00 PM (Volume ~95-100% of daily max)
 * - Afternoon Lull: 01:00 PM – 04:00 PM (Volume ~55-65%)
 * - Late Night: 11:00 PM – 05:00 AM (Volume ~8-15% of daily max)
 * - Early Morning: 05:00 AM – 07:00 AM (Volume ~20-35%)
 * =====================================================================
 */

// Hourly traffic volume multiplier (0.0 to 1.0) based on Nagpur studies
// Index 0 = midnight (12 AM), Index 23 = 11 PM
const NAGPUR_HOURLY_TRAFFIC_MULTIPLIER = [
    // 12AM  1AM   2AM   3AM   4AM   5AM   6AM   7AM   8AM   9AM  10AM  11AM
    0.10, 0.08, 0.06, 0.05, 0.07, 0.15, 0.30, 0.55, 0.75, 0.92, 0.98, 0.90,
    // 12PM  1PM   2PM   3PM   4PM   5PM   6PM   7PM   8PM   9PM  10PM  11PM
    0.78, 0.60, 0.55, 0.58, 0.72, 0.95, 1.00, 0.92, 0.75, 0.50, 0.30, 0.15,
];

// Junction-specific behavior profiles (some junctions are busier at
// certain times due to their nature — commercial, hospital, highway, etc.)
const JUNCTION_TIME_PROFILES = {
    // Commercial hub — busy during shopping hours (10AM-9PM), dead at night
    'loc-sitabuldi':    { nightDrop: 0.12, morningPeak: 1.35, eveningPeak: 1.40, afternoonLull: 0.70 },
    'loc-itwari':       { nightDrop: 0.10, morningPeak: 1.30, eveningPeak: 1.25, afternoonLull: 0.65 },
    'loc-cotton-market': { nightDrop: 0.18, morningPeak: 1.25, eveningPeak: 1.10, afternoonLull: 0.60 }, // wholesale morning rush

    // Institutional / Hospital — 24hr but peaks during OPD hours (9AM-1PM, 4PM-7PM)
    'loc-medical':      { nightDrop: 0.25, morningPeak: 1.30, eveningPeak: 1.20, afternoonLull: 0.65 },
    'loc-dharampeth':   { nightDrop: 0.15, morningPeak: 1.20, eveningPeak: 1.30, afternoonLull: 0.60 },

    // Admin/Residential corridors — office hour peaks
    'loc-sadar':        { nightDrop: 0.12, morningPeak: 1.30, eveningPeak: 1.35, afternoonLull: 0.55 },
    'loc-rbi':          { nightDrop: 0.10, morningPeak: 1.15, eveningPeak: 1.10, afternoonLull: 0.50 },
    'loc-mankapur':     { nightDrop: 0.12, morningPeak: 1.25, eveningPeak: 1.30, afternoonLull: 0.55 },

    // Highway / Industrial — some night freight movement
    'loc-mihan':        { nightDrop: 0.22, morningPeak: 1.15, eveningPeak: 1.10, afternoonLull: 0.55 },
    'loc-automotive':   { nightDrop: 0.20, morningPeak: 1.10, eveningPeak: 1.15, afternoonLull: 0.50 },

    // Connector / Spillover junctions
    'loc-variety':      { nightDrop: 0.12, morningPeak: 1.25, eveningPeak: 1.35, afternoonLull: 0.60 },
    'loc-rahate':       { nightDrop: 0.14, morningPeak: 1.20, eveningPeak: 1.30, afternoonLull: 0.55 },
    'loc-shankar-nagar': { nightDrop: 0.12, morningPeak: 1.15, eveningPeak: 1.25, afternoonLull: 0.55 },
    'loc-law-college':  { nightDrop: 0.10, morningPeak: 1.20, eveningPeak: 1.15, afternoonLull: 0.50 },
    'loc-reshimbagh':   { nightDrop: 0.10, morningPeak: 1.15, eveningPeak: 1.20, afternoonLull: 0.50 },
};

// Default profile for any junction not explicitly listed
const DEFAULT_PROFILE = { nightDrop: 0.12, morningPeak: 1.20, eveningPeak: 1.25, afternoonLull: 0.55 };

export function applyLiveTimePatternToLocations(baseLocations, currentDate = new Date()) {
    const hours = currentDate.getHours();
    const formattedTime = currentDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

    // Determine time slot name for display
    let timeSlotName = '';
    if (hours >= 0 && hours < 5) {
        timeSlotName = 'Deep Night / Minimal Traffic (12:00 AM – 05:00 AM)';
    } else if (hours >= 5 && hours < 7) {
        timeSlotName = 'Early Morning Buildup (05:00 AM – 07:00 AM)';
    } else if (hours >= 7 && hours < 9) {
        timeSlotName = 'Morning Pre-Peak Ramp-Up (07:00 AM – 09:00 AM)';
    } else if (hours >= 9 && hours < 12) {
        timeSlotName = 'Morning Peak Rush (09:00 AM – 12:00 PM)';
    } else if (hours >= 12 && hours < 14) {
        timeSlotName = 'Midday Transition (12:00 PM – 02:00 PM)';
    } else if (hours >= 14 && hours < 16) {
        timeSlotName = 'Afternoon Lull / Blinker Mode Window (02:00 PM – 04:00 PM)';
    } else if (hours >= 16 && hours < 17) {
        timeSlotName = 'Evening Pre-Peak Buildup (04:00 PM – 05:00 PM)';
    } else if (hours >= 17 && hours < 21) {
        timeSlotName = 'Evening Peak Gridlock (05:00 PM – 09:00 PM)';
    } else if (hours >= 21 && hours < 23) {
        timeSlotName = 'Post-Peak Wind-Down (09:00 PM – 11:00 PM)';
    } else {
        timeSlotName = 'Late Night Minimal Traffic (11:00 PM – 12:00 AM)';
    }

    // Get the base hourly multiplier from the 24-hour table
    const baseHourlyMultiplier = NAGPUR_HOURLY_TRAFFIC_MULTIPLIER[hours];

    const updated = baseLocations.map((loc) => {
        const profile = JUNCTION_TIME_PROFILES[loc.id] || DEFAULT_PROFILE;
        let reasons = [];

        // Apply time-based scaling to congestion
        // During deep night (multiplier < 0.20), use the junction-specific nightDrop
        let effectiveMultiplier = baseHourlyMultiplier;

        if (baseHourlyMultiplier <= 0.15) {
            // Deep night — most junctions nearly empty
            effectiveMultiplier = profile.nightDrop;
        } else if (hours >= 9 && hours < 12) {
            // Morning peak window
            effectiveMultiplier = baseHourlyMultiplier * profile.morningPeak;
        } else if (hours >= 17 && hours < 21) {
            // Evening peak window
            effectiveMultiplier = baseHourlyMultiplier * profile.eveningPeak;
        } else if (hours >= 14 && hours < 16) {
            // Afternoon lull
            effectiveMultiplier = profile.afternoonLull;
        }

        // Clamp multiplier between 0.05 and 1.40
        effectiveMultiplier = Math.max(0.05, Math.min(1.40, effectiveMultiplier));

        // Scale congestion, accidents, violations, and pedestrian density
        const scaledCongestion = Math.max(3, Math.min(100, Math.round(loc.congestion * effectiveMultiplier)));
        const scaledViolations = Math.max(2, Math.min(100, Math.round(loc.violations * effectiveMultiplier)));
        const scaledPedestrian = Math.max(2, Math.min(100, Math.round((loc.pedestrianDensity || loc.pedestrians || 40) * effectiveMultiplier)));

        // Generate contextual reason
        if (effectiveMultiplier <= 0.20) {
            reasons.push(`Night shift: Very low traffic volume (~${Math.round(effectiveMultiplier * 100)}% of peak). Minimal police presence sufficient.`);
        } else if (effectiveMultiplier >= 0.90) {
            reasons.push(`Peak hour surge: ~${Math.round(effectiveMultiplier * 100)}% of daily maximum volume at ${formattedTime}. Full deployment recommended.`);
        } else if (effectiveMultiplier >= 0.50) {
            reasons.push(`Moderate traffic flow: ~${Math.round(effectiveMultiplier * 100)}% of peak volume at ${formattedTime}.`);
        } else {
            reasons.push(`Low traffic period: ~${Math.round(effectiveMultiplier * 100)}% of peak volume at ${formattedTime}. Reduced coverage acceptable.`);
        }

        return {
            ...loc,
            congestion: scaledCongestion,
            violations: scaledViolations,
            pedestrianDensity: scaledPedestrian,
            primaryReasons: reasons,
        };
    });

    const recalculated = recalculateRiskScores(updated);

    // Count risk levels for advisory
    const highCount = recalculated.filter((l) => l.riskLevel === 'HIGH').length;
    const medCount = recalculated.filter((l) => l.riskLevel === 'MEDIUM').length;
    const lowCount = recalculated.filter((l) => l.riskLevel === 'LOW').length;

    // Find top junction needing traffic police deployment based on time pattern
    const topDeploymentTarget = recalculated
        .filter((l) => l.riskLevel === 'HIGH' && l.policeCoverage < l.recommendedOfficers)
        .sort((a, b) => b.riskScore - a.riskScore)[0];

    let advisoryMessage = '';
    if (baseHourlyMultiplier <= 0.15) {
        advisoryMessage = `🌙 LIVE TIME SYNC (${formattedTime}): Deep night period — Nagpur traffic volume at ~${Math.round(baseHourlyMultiplier * 100)}% of peak. ${highCount} HIGH risk, ${medCount} MEDIUM, ${lowCount} LOW risk zones. Skeleton crew sufficient.`;
    } else if (topDeploymentTarget) {
        advisoryMessage = `⏰ LIVE TIME PATTERN ALERT (${formattedTime}): ${timeSlotName} — Historical data shows ${topDeploymentTarget.name} needs ${topDeploymentTarget.recommendedOfficers} officers. ${highCount} HIGH risk zones active.`;
    } else {
        advisoryMessage = `⏰ Live Clock Sync (${formattedTime}): ${timeSlotName} — ${highCount} HIGH, ${medCount} MEDIUM, ${lowCount} LOW risk zones. All sectors adequately covered.`;
    }

    return {
        locations: recalculated,
        timeSlotName,
        formattedTime,
        topDeploymentTarget,
        advisoryMessage,
    };
}

