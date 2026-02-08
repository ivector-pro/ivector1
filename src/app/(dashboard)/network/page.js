'use client';

/**
 * Network Analysis Page
 * Network traffic and topology monitoring
 */

import { useState } from 'react';
import {
    Network,
    Activity,
    Globe,
    Server,
    ArrowRight,
    Clock,
    Download,
    Upload,
    AlertTriangle
} from 'lucide-react';
import { DataTable, TimeAgo } from '@/components/shared';
import styles from './network.module.css';

const mockConnections = [
    { id: 1, timestamp: '2024-02-08T14:25:30Z', src_ip: '192.168.1.42', src_port: 54321, dest_ip: '45.33.32.156', dest_port: 443, protocol: 'TCP', state: 'SYN_SENT', bytes_in: 0, bytes_out: 1024, flag: 'suspicious' },
    { id: 2, timestamp: '2024-02-08T14:25:28Z', src_ip: '192.168.1.15', src_port: 52000, dest_ip: '142.250.80.46', dest_port: 443, protocol: 'TCP', state: 'ESTABLISHED', bytes_in: 15234, bytes_out: 8192, flag: 'normal' },
    { id: 3, timestamp: '2024-02-08T14:25:25Z', src_ip: '192.168.1.100', src_port: 50123, dest_ip: '8.8.8.8', dest_port: 53, protocol: 'UDP', state: 'CONNECTED', bytes_in: 128, bytes_out: 64, flag: 'normal' },
    { id: 4, timestamp: '2024-02-08T14:25:20Z', src_ip: '10.0.0.50', src_port: 22, dest_ip: '192.168.1.1', dest_port: 22, protocol: 'TCP', state: 'ESTABLISHED', bytes_in: 4096, bytes_out: 2048, flag: 'normal' },
    { id: 5, timestamp: '2024-02-08T14:25:15Z', src_ip: '192.168.1.42', src_port: 54322, dest_ip: '185.220.101.1', dest_port: 9001, protocol: 'TCP', state: 'SYN_SENT', bytes_in: 0, bytes_out: 512, flag: 'suspicious' },
];

const mockTopTalkers = [
    { ip: '192.168.1.42', hostname: 'WS-NYC-042', bytes_in: 1024576, bytes_out: 2097152, connections: 45 },
    { ip: '192.168.1.100', hostname: 'SRV-DB01', bytes_in: 5242880, bytes_out: 1048576, connections: 120 },
    { ip: '192.168.1.15', hostname: 'WS-NYC-015', bytes_in: 524288, bytes_out: 262144, connections: 28 },
];

const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function NetworkPage() {
    const [activeTab, setActiveTab] = useState('connections');

    const connectionColumns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '100px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'src_ip',
            header: 'Source',
            render: (val, row) => (
                <span className={styles.endpoint}>
                    <code>{val}</code>
                    <span className={styles.port}>:{row.src_port}</span>
                </span>
            )
        },
        {
            key: 'arrow',
            header: '',
            width: '30px',
            render: () => <ArrowRight size={14} style={{ color: '#6b7280' }} />
        },
        {
            key: 'dest_ip',
            header: 'Destination',
            render: (val, row) => (
                <span className={styles.endpoint}>
                    <code>{val}</code>
                    <span className={styles.port}>:{row.dest_port}</span>
                </span>
            )
        },
        { key: 'protocol', header: 'Proto', width: '70px' },
        { key: 'state', header: 'State', width: '100px', render: (val) => <span className={styles.state}>{val}</span> },
        {
            key: 'bytes_in',
            header: 'In',
            width: '80px',
            render: (val) => <span className={styles.bytesIn}><Download size={12} />{formatBytes(val)}</span>
        },
        {
            key: 'bytes_out',
            header: 'Out',
            width: '80px',
            render: (val) => <span className={styles.bytesOut}><Upload size={12} />{formatBytes(val)}</span>
        },
        {
            key: 'flag',
            header: '',
            width: '80px',
            render: (val) => val === 'suspicious' && (
                <span className={styles.flagBadge}>
                    <AlertTriangle size={12} />
                    Suspicious
                </span>
            )
        },
    ];

    const talkerColumns = [
        { key: 'ip', header: 'IP Address', render: (val) => <code className={styles.ip}>{val}</code> },
        { key: 'hostname', header: 'Hostname' },
        { key: 'bytes_in', header: 'Bytes In', render: (val) => formatBytes(val) },
        { key: 'bytes_out', header: 'Bytes Out', render: (val) => formatBytes(val) },
        { key: 'connections', header: 'Connections' },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Network Analysis</h1>
                    <p>Monitor network traffic and connections</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Network size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockConnections.length}</span>
                        <span className={styles.statLabel}>Active Connections</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Download size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{formatBytes(mockConnections.reduce((a, c) => a + c.bytes_in, 0))}</span>
                        <span className={styles.statLabel}>Inbound Traffic</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Upload size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{formatBytes(mockConnections.reduce((a, c) => a + c.bytes_out, 0))}</span>
                        <span className={styles.statLabel}>Outbound Traffic</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockConnections.filter(c => c.flag === 'suspicious').length}</span>
                        <span className={styles.statLabel}>Suspicious</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'connections' ? styles.active : ''}`}
                    onClick={() => setActiveTab('connections')}
                >
                    <Activity size={16} />
                    Live Connections
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'talkers' ? styles.active : ''}`}
                    onClick={() => setActiveTab('talkers')}
                >
                    <Server size={16} />
                    Top Talkers
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'connections' ? (
                    <DataTable data={mockConnections} columns={connectionColumns} />
                ) : (
                    <DataTable data={mockTopTalkers} columns={talkerColumns} />
                )}
            </div>
        </div>
    );
}
