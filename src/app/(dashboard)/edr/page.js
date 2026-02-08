'use client';

/**
 * EDR (Endpoint Detection & Response) Page
 * Endpoint monitoring and threat detection interface
 */

import { useState } from 'react';
import {
    Monitor,
    Shield,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Search,
    RefreshCw,
    ChevronRight,
    Cpu,
    HardDrive,
    Activity,
    Clock,
    Eye
} from 'lucide-react';
import { SeverityBadge, DataTable, Modal, TimeAgo } from '@/components/shared';
import styles from './edr.module.css';

const mockEndpoints = [
    { id: 1, hostname: 'WS-NYC-042', ip: '192.168.1.42', os: 'Windows 11', status: 'compromised', lastSeen: '2024-02-08T14:25:00Z', alerts: 3, agent: 'Active' },
    { id: 2, hostname: 'SRV-DB01', ip: '192.168.1.100', os: 'Windows Server 2022', status: 'healthy', lastSeen: '2024-02-08T14:24:00Z', alerts: 0, agent: 'Active' },
    { id: 3, hostname: 'WS-LA-008', ip: '192.168.2.8', os: 'Windows 10', status: 'warning', lastSeen: '2024-02-08T14:20:00Z', alerts: 1, agent: 'Active' },
    { id: 4, hostname: 'DC01', ip: '192.168.1.1', os: 'Windows Server 2019', status: 'healthy', lastSeen: '2024-02-08T14:23:00Z', alerts: 0, agent: 'Active' },
    { id: 5, hostname: 'WS-NYC-015', ip: '192.168.1.15', os: 'Windows 11', status: 'warning', lastSeen: '2024-02-08T14:18:00Z', alerts: 2, agent: 'Active' },
    { id: 6, hostname: 'MAIL01', ip: '192.168.1.50', os: 'Windows Server 2022', status: 'healthy', lastSeen: '2024-02-08T14:22:00Z', alerts: 0, agent: 'Active' },
];

const mockProcesses = [
    { pid: 4532, name: 'powershell.exe', user: 'SYSTEM', parent: 'cmd.exe', started: '14:20:15', suspicious: true, cmdline: 'powershell -enc SQBFAFgAIAAoACgATgBlAHcA...' },
    { pid: 1244, name: 'svchost.exe', user: 'SYSTEM', parent: 'services.exe', started: '09:00:01', suspicious: false, cmdline: 'C:\\Windows\\system32\\svchost.exe -k netsvcs' },
    { pid: 7890, name: 'chrome.exe', user: 'jsmith', parent: 'explorer.exe', started: '10:15:30', suspicious: false, cmdline: '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"' },
    { pid: 3344, name: 'rundll32.exe', user: 'jsmith', parent: 'powershell.exe', started: '14:21:00', suspicious: true, cmdline: 'rundll32.exe javascript:"\\..\\mshtml,RunHTMLApplication"' },
];

const statusColors = {
    healthy: '#00ff88',
    warning: '#ffd700',
    compromised: '#ff3366',
};

export default function EDRPage() {
    const [selectedEndpoint, setSelectedEndpoint] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showProcesses, setShowProcesses] = useState(false);

    const filteredEndpoints = mockEndpoints.filter(ep =>
        ep.hostname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.ip.includes(searchQuery)
    );

    const StatusIcon = ({ status }) => {
        if (status === 'healthy') return <CheckCircle size={16} style={{ color: statusColors.healthy }} />;
        if (status === 'warning') return <AlertTriangle size={16} style={{ color: statusColors.warning }} />;
        return <XCircle size={16} style={{ color: statusColors.compromised }} />;
    };

    const columns = [
        {
            key: 'status_icon',
            header: '',
            width: '40px',
            render: (_, row) => <StatusIcon status={row.status} />
        },
        {
            key: 'hostname',
            header: 'Hostname',
            render: (val) => <strong className={styles.hostname}>{val}</strong>
        },
        { key: 'ip', header: 'IP Address', render: (val) => <code className={styles.ip}>{val}</code> },
        { key: 'os', header: 'OS', width: '180px' },
        {
            key: 'status',
            header: 'Status',
            width: '120px',
            render: (val) => (
                <span className={styles.statusBadge} style={{ color: statusColors[val], borderColor: statusColors[val] }}>
                    {val}
                </span>
            )
        },
        {
            key: 'alerts',
            header: 'Alerts',
            width: '80px',
            render: (val) => val > 0 ? <span className={styles.alertCount}>{val}</span> : <span className={styles.noAlerts}>0</span>
        },
        {
            key: 'lastSeen',
            header: 'Last Seen',
            width: '120px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'actions',
            header: '',
            width: '100px',
            render: (_, row) => (
                <button className={styles.viewBtn} onClick={() => { setSelectedEndpoint(row); setShowProcesses(true); }}>
                    <Eye size={14} />
                    Inspect
                </button>
            )
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>EDR Console</h1>
                    <p>Endpoint Detection and Response</p>
                </div>
                <button className={styles.refreshBtn}>
                    <RefreshCw size={18} />
                    Sync Endpoints
                </button>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Monitor size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockEndpoints.length}</span>
                        <span className={styles.statLabel}>Total Endpoints</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockEndpoints.filter(e => e.status === 'healthy').length}</span>
                        <span className={styles.statLabel}>Healthy</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ffd700' }} />
                    <div>
                        <span className={styles.statValue}>{mockEndpoints.filter(e => e.status === 'warning').length}</span>
                        <span className={styles.statLabel}>Warning</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <XCircle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockEndpoints.filter(e => e.status === 'compromised').length}</span>
                        <span className={styles.statLabel}>Compromised</span>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className={styles.searchBar}>
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search endpoints by hostname or IP..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Endpoints Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={filteredEndpoints}
                    columns={columns}
                    onRowClick={(row) => { setSelectedEndpoint(row); setShowProcesses(true); }}
                />
            </div>

            {/* Process Viewer Modal */}
            <Modal
                isOpen={showProcesses}
                onClose={() => setShowProcesses(false)}
                title={`Processes on ${selectedEndpoint?.hostname || ''}`}
                size="xl"
            >
                <div className={styles.processViewer}>
                    <div className={styles.endpointInfo}>
                        <span><strong>IP:</strong> {selectedEndpoint?.ip}</span>
                        <span><strong>OS:</strong> {selectedEndpoint?.os}</span>
                        <span><strong>Status:</strong> {selectedEndpoint?.status}</span>
                    </div>

                    <h4>Running Processes</h4>
                    <div className={styles.processList}>
                        {mockProcesses.map(proc => (
                            <div key={proc.pid} className={`${styles.processItem} ${proc.suspicious ? styles.suspicious : ''}`}>
                                <div className={styles.processHeader}>
                                    <span className={styles.processName}>
                                        <Cpu size={14} />
                                        {proc.name}
                                    </span>
                                    <span className={styles.processPid}>PID: {proc.pid}</span>
                                    {proc.suspicious && <span className={styles.suspiciousTag}>Suspicious</span>}
                                </div>
                                <div className={styles.processDetails}>
                                    <span><strong>User:</strong> {proc.user}</span>
                                    <span><strong>Parent:</strong> {proc.parent}</span>
                                    <span><strong>Started:</strong> {proc.started}</span>
                                </div>
                                <code className={styles.cmdline}>{proc.cmdline}</code>
                            </div>
                        ))}
                    </div>
                </div>
            </Modal>
        </div>
    );
}
