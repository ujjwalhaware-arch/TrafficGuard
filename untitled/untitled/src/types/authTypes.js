export const ROLE_CONFIGS = {
    commissioner: {
        role: 'commissioner',
        label: 'Traffic Controller',
        description: 'Full command center access. Manage deployments, accept AI recommendations, receive citizen reports, and oversee all operations.',
        icon: '🛡️',
        accentColor: '#f59e0b',
        accentGradient: 'linear-gradient(135deg, #f59e0b, #d97706, #b45309)',
        allowedTabs: ['dashboard', 'heatmap', 'risk-analysis', 'deployment', 'incidents', 'reports', 'personnel', 'settings'],
        permissions: {
            canSimulateIncident: true,
            canAcceptReject: true,
            canAccessAIAssistant: true,
            canModifyDeployment: true,
            canManagePersonnel: true,
            canViewReports: true,
            canReportIncident: false,
            canReceiveCitizenReports: true,
        },
    },
    inspector: {
        role: 'inspector',
        label: 'Traffic Police',
        description: 'Field operations view. Manage incidents, patrol zones, and enforce traffic law on ground.',
        icon: '👮',
        accentColor: '#3b82f6',
        accentGradient: 'linear-gradient(135deg, #3b82f6, #2563eb, #1d4ed8)',
        allowedTabs: ['dashboard', 'incidents', 'personnel'],
        permissions: {
            canSimulateIncident: false,
            canAcceptReject: false,
            canAccessAIAssistant: false,
            canModifyDeployment: false,
            canManagePersonnel: false,
            canViewReports: false,
            canReportIncident: false,
            canReceiveCitizenReports: false,
        },
    },
    citizen: {
        role: 'citizen',
        label: 'Citizen (Naagrik)',
        description: 'Report traffic violations, accidents, and obstructions. Track your complaints in real-time.',
        icon: '🧑‍💻',
        accentColor: '#10b981',
        accentGradient: 'linear-gradient(135deg, #10b981, #059669, #047857)',
        allowedTabs: [],
        permissions: {
            canSimulateIncident: false,
            canAcceptReject: false,
            canAccessAIAssistant: false,
            canModifyDeployment: false,
            canManagePersonnel: false,
            canViewReports: false,
            canReportIncident: true,
            canReceiveCitizenReports: false,
        },
    },
};

// Hardcoded credentials for hackathon demo - support both legacy and new names
export const VALID_CREDENTIALS = [
    { username: 'commissioner', password: 'nagpur@2024', role: 'commissioner' },
    { username: 'controller', password: 'nagpur@2024', role: 'commissioner' },
    { username: 'inspector', password: 'traffic@2024', role: 'inspector' },
    { username: 'trafficpolice', password: 'traffic@2024', role: 'inspector' },
    { username: 'citizen', password: 'user@2024', role: 'citizen' },
];

export const USER_PROFILES = {
    commissioner: {
        id: 'user-comm-001',
        username: 'controller',
        displayName: 'Traffic Controller (Dr. Ravindra Kadam, IPS)',
        role: 'commissioner',
    },
    inspector: {
        id: 'user-insp-001',
        username: 'trafficpolice',
        displayName: 'Traffic Police (SI Prashant Deshmukh)',
        role: 'inspector',
        zone: 'Central',
        badgeNumber: 'NTP-4521',
    },
    citizen: {
        id: 'user-ctz-001',
        username: 'citizen',
        displayName: 'Aarav Sharma (Citizen)',
        role: 'citizen',
    },
};
