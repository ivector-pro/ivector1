'use client';

/**
 * SIEM Dashboard Page
 * Security Information and Event Management interface
 */

import { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    RefreshCw,
    Download,
    AlertTriangle,
    Clock,
    Activity,
    ChevronRight,
    ChevronDown,
    Eye,
    X
} from 'lucide-react';
import { useAlertsStore } from '@/stores';
import { DataTable, SeverityBadge, TimeAgo, JsonViewer, Modal } from '@/components/shared';
import styles from './siem.module.css';

// Mock SIEM logs for demonstration
const mockLogs = [
    { id: 1, timestamp: '2024-02-08T14:23:45Z', source: 'windows-security', level: 'critical', event_id: 4625, message: 'Failed login attempt for user admin from 192.168.1.105', host: 'DC01', category: 'Authentication' },
    { id: 2, timestamp: '2024-02-08T14:22:30Z', source: 'firewall', level: 'high', event_id: 1001, message: 'Blocked connection to known C2 server 45.33.32.156:443', host: 'FW01', category: 'Network' },
    { id: 3, timestamp: '2024-02-08T14:21:15Z', source: 'endpoint', level: 'high', event_id: 2001, message: 'Suspicious PowerShell execution detected: encoded command', host: 'WS-NYC-042', category: 'Execution' },
    { id: 4, timestamp: '2024-02-08T14:20:00Z', source: 'windows-security', level: 'medium', event_id: 4648, message: 'Explicit credential use by SYSTEM account', host: 'SRV-DB01', category: 'Privilege Escalation' },
    { id: 5, timestamp: '2024-02-08T14:18:45Z', source: 'dns', level: 'medium', event_id: 3001, message: 'DNS query to suspicious domain: evil-c2-server.xyz', host: 'WS-NYC-015', category: 'DNS' },
    { id: 6, timestamp: '2024-02-08T14:17:30Z', source: 'endpoint', level: 'low', event_id: 2010, message: 'New scheduled task created: UpdateCheck', host: 'WS-LA-008', category: 'Persistence' },
    { id: 7, timestamp: '2024-02-08T14:16:15Z', source: 'aws-cloudtrail', level: 'high', event_id: 4001, message: 'IAM policy modified: AdministratorAccess attached to user', host: 'AWS', category: 'Cloud' },
    { id: 8, timestamp: '2024-02-08T14:15:00Z', source: 'email-gateway', level: 'medium', event_id: 5001, message: 'Phishing email quarantined: Invoice_Q4.pdf.exe attachment', host: 'MAIL01', category: 'Email' },
];

const logSources = ['All Sources', 'windows-security', 'firewall', 'endpoint', 'dns', 'aws-cloudtrail', 'email-gateway'];
const severityLevels = ['All', 'critical', 'high', 'medium', 'low'];

export default function SIEMPage() {
    const [logs, setLogs] = useState(mockLogs);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSource, setSelectedSource] = useState('All Sources');
    const [selectedSeverity, setSelectedSeverity] = useState('All');
    const [timeRange, setTimeRange] = useState('24h');
    const [selectedLog, setSelectedLog] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const filteredLogs = logs.filter(log => {
        if (selectedSource !== 'All Sources' && log.source !== selectedSource) return false;
        if (selectedSeverity !== 'All' && log.level !== selectedSeverity) return false;
        if (searchQuery && !log.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const handleRefresh = async () => {
        setIsRefreshing(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 1000));
        setIsRefreshing(false);
    };

    const handleExport = () => {
        const data = JSON.stringify(filteredLogs, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'siem-logs.json';
        a.click();
    };

    const columns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '140px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'level',
            header: 'Severity',
            width: '100px',
            render: (val) => <SeverityBadge severity={val} />
        },
        {
            key: 'source',
            header: 'Source',
            width: '140px',
            render: (val) => <span className={styles.sourceTag}>{val}</span>
        },
        {
            key: 'host',
            header: 'Host',
            width: '120px',
            render: (val) => <code className={styles.hostCode}>{val}</code>
        },
        {
            key: 'message',
            header: 'Message',
            render: (val) => <span className={styles.logMessage}>{val}</span>
        },
        {
            key: 'actions',
            header: '',
            width: '80px',
            render: (_, row) => (
                <button
                    className={styles.viewBtn}
                    onClick={(e) => { e.stopPropagation(); setSelectedLog(row); }}
                >
                    <Eye size={16} />
                    View
                </button>
            )
        },
    ];

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>SIEM Dashboard</h1>
                    <p>Security Information and Event Management</p>
                </div>
                <div className={styles.headerActions}>
                    <button
                        className={styles.iconBtn}
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                    >
                        <RefreshCw size={18} className={isRefreshing ? styles.spinning : ''} />
                    </button>
                    <button className={styles.iconBtn} onClick={handleExport}>
                        <Download size={18} />
                    </button>
                </div>
            </header>

            {/* Stats Row */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <AlertTriangle size={20} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{logs.filter(l => l.level === 'critical').length}</span>
                        <span className={styles.statLabel}>Critical</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={20} style={{ color: '#ff8c00' }} />
                    <div>
                        <span className={styles.statValue}>{logs.filter(l => l.level === 'high').length}</span>
                        <span className={styles.statLabel}>High</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Activity size={20} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{logs.length}</span>
                        <span className={styles.statLabel}>Total Events</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Clock size={20} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{timeRange}</span>
                        <span className={styles.statLabel}>Time Range</span>
                    </div>
                </div>
            </div>

            {/* Search & Filters */}
            <div className={styles.searchSection}>
                <div className={styles.searchBar}>
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search logs... (e.g., source:firewall level:high message:*blocked*)"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button
                    className={styles.filterToggle}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <Filter size={16} />
                    Filters
                    {showFilters ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
            </div>

            {showFilters && (
                <div className={styles.filtersPanel}>
                    <div className={styles.filterGroup}>
                        <label>Source</label>
                        <select value={selectedSource} onChange={(e) => setSelectedSource(e.target.value)}>
                            {logSources.map(src => (
                                <option key={src} value={src}>{src}</option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>Severity</label>
                        <select value={selectedSeverity} onChange={(e) => setSelectedSeverity(e.target.value)}>
                            {severityLevels.map(level => (
                                <option key={level} value={level}>{level}</option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>Time Range</label>
                        <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
                            <option value="1h">Last 1 hour</option>
                            <option value="6h">Last 6 hours</option>
                            <option value="24h">Last 24 hours</option>
                            <option value="7d">Last 7 days</option>
                            <option value="30d">Last 30 days</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Log Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={filteredLogs}
                    columns={columns}
                    onRowClick={setSelectedLog}
                    emptyMessage="No logs match your search criteria"
                />
            </div>

            {/* Log Detail Modal */}
            <Modal
                isOpen={!!selectedLog}
                onClose={() => setSelectedLog(null)}
                title="Log Details"
                size="lg"
            >
                {selectedLog && (
                    <div className={styles.logDetail}>
                        <div className={styles.logDetailHeader}>
                            <SeverityBadge severity={selectedLog.level} />
                            <span className={styles.detailSource}>{selectedLog.source}</span>
                            <span className={styles.detailTime}>
                                <Clock size={14} />
                                <TimeAgo timestamp={selectedLog.timestamp} />
                            </span>
                        </div>

                        <div className={styles.detailSection}>
                            <h4>Message</h4>
                            <p className={styles.detailMessage}>{selectedLog.message}</p>
                        </div>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Host</span>
                                <code>{selectedLog.host}</code>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Event ID</span>
                                <code>{selectedLog.event_id}</code>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Category</span>
                                <span>{selectedLog.category}</span>
                            </div>
                        </div>

                        <div className={styles.detailSection}>
                            <h4>Raw Event</h4>
                            <JsonViewer data={selectedLog} collapsed={false} />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
