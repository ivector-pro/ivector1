/**
 * I-VECTOR Theme Constants
 * File: src/lib/constants.js
 * 
 * Design tokens and configuration for the SOC Simulator
 * Following the Universal Contract exactly
 */

export const COLORS = {
    cyberBlack: '#0a0a0f',
    cyberDark: '#12121a',
    cyberCard: '#1a1a2e',
    cyberBorder: '#2a2a3e',
    neonBlue: '#00d4ff',
    neonGreen: '#00ff88',
    neonPurple: '#8b5cf6',
    neonRed: '#ff3366',
    neonOrange: '#ff8c00',
    neonYellow: '#ffd700',
    textPrimary: '#ffffff',
    textSecondary: '#a0a0b0',
    textMuted: '#6b7280',
};

export const SEVERITY_COLORS = {
    critical: '#ff3366',
    high: '#ff8c00',
    medium: '#ffd700',
    low: '#00d4ff',
    info: '#6b7280',
};

export const STATUS_COLORS = {
    online: '#00ff88',
    offline: '#6b7280',
    warning: '#ffd700',
    critical: '#ff3366',
    contained: '#8b5cf6',
};

export const SCENARIO_PHASES = [
    'NOT_STARTED',
    'BRIEFING',
    'ACTIVE',
    'INVESTIGATION',
    'CONTAINMENT',
    'ERADICATION',
    'RECOVERY',
    'DEBRIEF',
    'COMPLETED',
];

export const PHASE_COLORS = {
    NOT_STARTED: '#6b7280',
    BRIEFING: '#00d4ff',
    ACTIVE: '#00ff88',
    INVESTIGATION: '#ffd700',
    CONTAINMENT: '#ff8c00',
    ERADICATION: '#ff3366',
    RECOVERY: '#8b5cf6',
    DEBRIEF: '#00d4ff',
    COMPLETED: '#00ff88',
};

export const SOC_TOOLS = [
    { id: 'command-center', name: 'Command Center', path: '/command-center', icon: 'LayoutDashboard', category: 'overview' },
    { id: 'siem', name: 'SIEM', path: '/siem', icon: 'Monitor', category: 'detection' },
    { id: 'edr', name: 'EDR', path: '/edr', icon: 'Shield', category: 'detection' },
    { id: 'firewall', name: 'Firewall', path: '/firewall', icon: 'Flame', category: 'network' },
    { id: 'ids', name: 'IDS/IPS', path: '/ids-ips', icon: 'AlertTriangle', category: 'detection' },
    { id: 'soar', name: 'SOAR', path: '/soar', icon: 'Workflow', category: 'response' },
    { id: 'threat-intel', name: 'Threat Intel', path: '/threat-intel', icon: 'Globe', category: 'analysis' },
    { id: 'email', name: 'Email Security', path: '/email-security', icon: 'Mail', category: 'analysis' },
    { id: 'network', name: 'Network', path: '/network', icon: 'Network', category: 'network' },
    { id: 'sandbox', name: 'Sandbox', path: '/sandbox', icon: 'Box', category: 'analysis' },
    { id: 'ticketing', name: 'Ticketing', path: '/ticketing', icon: 'Ticket', category: 'response' },
    { id: 'terminal', name: 'Terminal', path: '/terminal', icon: 'Terminal', category: 'response' },
    { id: 'identity', name: 'IAM/AD', path: '/identity', icon: 'Users', category: 'access' },
    { id: 'dlp', name: 'DLP', path: '/dlp', icon: 'Lock', category: 'access' },
    { id: 'vuln', name: 'Vuln Scanner', path: '/vulnerability-scanner', icon: 'Bug', category: 'assessment' },
    { id: 'cloud', name: 'Cloud Security', path: '/cloud-security', icon: 'Cloud', category: 'access' },
];

export const TOOL_CATEGORIES = {
    overview: { label: 'Overview', color: '#00d4ff' },
    detection: { label: 'Detection', color: '#ff3366' },
    network: { label: 'Network', color: '#ff8c00' },
    analysis: { label: 'Analysis', color: '#8b5cf6' },
    response: { label: 'Response', color: '#00ff88' },
    access: { label: 'Access Control', color: '#ffd700' },
    assessment: { label: 'Assessment', color: '#00d4ff' },
};

export const EXPERIENCE_LEVELS = [
    { value: 'beginner', label: 'Beginner', description: 'New to SOC operations' },
    { value: 'intermediate', label: 'Intermediate', description: '1-2 years experience' },
    { value: 'advanced', label: 'Advanced', description: '3+ years experience' },
    { value: 'expert', label: 'Expert', description: 'Senior analyst / Team lead' },
];

export const GRADES = {
    A: { label: 'Expert', badge: 'gold', minScore: 90, color: '#ffd700' },
    B: { label: 'Proficient', badge: 'silver', minScore: 75, color: '#c0c0c0' },
    C: { label: 'Developing', badge: 'bronze', minScore: 60, color: '#cd7f32' },
    F: { label: 'Needs Improvement', badge: 'none', minScore: 0, color: '#6b7280' },
};

export const API_ENDPOINTS = {
    // Auth
    AUTH_REGISTER: '/auth/register',
    AUTH_LOGIN: '/auth/login',
    AUTH_ME: '/auth/me',

    // Scenarios
    SCENARIOS: '/scenarios',
    SCENARIO_START: (id) => `/scenarios/${id}/start`,
    SCENARIO_SESSION: (id) => `/scenarios/session/${id}`,
    SCENARIO_ACTION: (id) => `/scenarios/session/${id}/action`,
    SCENARIO_ADVANCE: (id) => `/scenarios/session/${id}/advance`,
    SCENARIO_END: (id) => `/scenarios/session/${id}/end`,
    SCENARIO_INJECTS: (id) => `/scenarios/session/${id}/injects`,

    // SIEM
    SIEM_SEARCH: '/siem/search',
    SIEM_ALERTS: '/siem/alerts',
    SIEM_ALERT: (id) => `/siem/alerts/${id}`,
    SIEM_DASHBOARD: '/siem/dashboard',
    SIEM_CORRELATIONS: '/siem/correlations',

    // EDR
    EDR_ENDPOINTS: '/edr/endpoints',
    EDR_ENDPOINT: (id) => `/edr/endpoints/${id}`,
    EDR_PROCESSES: (id) => `/edr/endpoints/${id}/processes`,
    EDR_TIMELINE: (id) => `/edr/endpoints/${id}/timeline`,
    EDR_DETECTIONS: '/edr/detections',
    EDR_CONTAIN: (id) => `/edr/endpoints/${id}/contain`,
    EDR_RELEASE: (id) => `/edr/endpoints/${id}/release`,

    // Firewall
    FIREWALL_RULES: '/firewall/rules',
    FIREWALL_LOGS: '/firewall/logs',
    FIREWALL_BLOCK_IP: '/firewall/block-ip',
    FIREWALL_BLOCKED: '/firewall/blocked-ips',
    FIREWALL_STATS: '/firewall/traffic-stats',

    // Other tools follow similar pattern...
    IDS_ALERTS: '/ids/alerts',
    IDS_SIGNATURES: '/ids/signatures',

    SOAR_PLAYBOOKS: '/soar/playbooks',
    SOAR_CASES: '/soar/cases',

    EMAIL_QUEUE: '/email/queue',

    NETWORK_TOPOLOGY: '/network/topology',
    NETWORK_ASSETS: '/network/assets',

    THREAT_INTEL_SEARCH: '/threat-intel/search',
    THREAT_INTEL_FEEDS: '/threat-intel/feeds',
    THREAT_INTEL_ADVERSARIES: '/threat-intel/adversaries',

    SANDBOX_SUBMIT_FILE: '/sandbox/submit-file',
    SANDBOX_SUBMIT_URL: '/sandbox/submit-url',
    SANDBOX_SUBMISSIONS: '/sandbox/submissions',

    TERMINAL_CONNECT: '/terminal/connect',
    TERMINAL_EXECUTE: '/terminal/execute',

    TICKETS: '/tickets',

    IDENTITY_USERS: '/identity/users',
    IDENTITY_AUTH_LOGS: '/identity/auth-logs',
    IDENTITY_GROUPS: '/identity/groups',

    DLP_VIOLATIONS: '/dlp/violations',
    DLP_POLICIES: '/dlp/policies',

    VULN_SCAN_RESULTS: '/vuln/scan-results',
    VULN_LIST: '/vuln/vulnerabilities',

    CLOUD_FINDINGS: '/cloud/findings',
    CLOUD_TRAIL: '/cloud/cloudtrail',
    CLOUD_RESOURCES: '/cloud/resources',

    // Evaluation & Training
    EVALUATE: (sessionId) => `/evaluate/${sessionId}`,
    EVALUATIONS_USER: (userId) => `/evaluations/user/${userId}`,
    COACHING: (evalId) => `/coaching/${evalId}`,
    TRAINING_PROGRESS: (userId) => `/training/progress/${userId}`,
    TRAINING_LEADERBOARD: '/training/leaderboard',
    TRAINING_SKILLS: (userId) => `/training/skills/${userId}`,

    // AI Chat
    AI_CHAT: '/ai/chat',
};
