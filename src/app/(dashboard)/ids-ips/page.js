'use client';

/**
 * IDS/IPS Page
 * Intrusion Detection/Prevention System interface
 */

import { useState } from 'react';
import {
    AlertTriangle,
    Shield,
    Activity,
    Target,
    Clock,
    Filter,
    ChevronDown
} from 'lucide-react';
import { DataTable, SeverityBadge, TimeAgo, Modal, JsonViewer } from '@/components/shared';
import styles from './ids.module.css';

const mockAlerts = [
    { id: 1, timestamp: '2024-02-08T14:25:00Z', signature: 'ET TROJAN CobaltStrike Beacon Activity', severity: 'critical', src_ip: '192.168.1.42', dest_ip: '45.33.32.156', protocol: 'TCP', action: 'blocked', category: 'A Network Trojan was Detected' },
    { id: 2, timestamp: '2024-02-08T14:24:30Z', signature: 'ET SCAN Potential SSH Scan', severity: 'medium', src_ip: '10.0.0.50', dest_ip: '192.168.1.1', protocol: 'TCP', action: 'alerted', category: 'Attempted Information Leak' },
    { id: 3, timestamp: '2024-02-08T14:23:45Z', signature: 'ET POLICY DNS Query to .onion Domain', severity: 'high', src_ip: '192.168.1.15', dest_ip: '8.8.8.8', protocol: 'UDP', action: 'alerted', category: 'Potential Corporate Privacy Violation' },
    { id: 4, timestamp: '2024-02-08T14:22:00Z', signature: 'ET EXPLOIT Possible SQL Injection Attempt', severity: 'high', src_ip: '203.0.113.50', dest_ip: '192.168.1.100', protocol: 'TCP', action: 'blocked', category: 'Web Application Attack' },
    { id: 5, timestamp: '2024-02-08T14:20:15Z', signature: 'ET INFO Possible NMap Scan', severity: 'low', src_ip: '10.0.0.100', dest_ip: '192.168.1.0/24', protocol: 'ICMP', action: 'alerted', category: 'Network Scan' },
];

export default function IDSPage() {
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [severityFilter, setSeverityFilter] = useState('all');

    const filteredAlerts = mockAlerts.filter(alert =>
        severityFilter === 'all' || alert.severity === severityFilter
    );

    const columns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '120px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'severity',
            header: 'Severity',
            width: '100px',
            render: (val) => <SeverityBadge severity={val} />
        },
        {
            key: 'signature',
            header: 'Signature',
            render: (val) => <span className={styles.signature}>{val}</span>
        },
        {
            key: 'src_ip',
            header: 'Source',
            width: '130px',
            render: (val) => <code className={styles.ip}>{val}</code>
        },
        {
            key: 'dest_ip',
            header: 'Destination',
            width: '130px',
            render: (val) => <code className={styles.ip}>{val}</code>
        },
        {
            key: 'action',
            header: 'Action',
            width: '100px',
            render: (val) => (
                <span className={`${styles.actionBadge} ${styles[val]}`}>
                    {val}
                </span>
            )
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>IDS/IPS</h1>
                    <p>Intrusion Detection and Prevention System</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockAlerts.filter(a => a.severity === 'critical').length}</span>
                        <span className={styles.statLabel}>Critical</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff8c00' }} />
                    <div>
                        <span className={styles.statValue}>{mockAlerts.filter(a => a.severity === 'high').length}</span>
                        <span className={styles.statLabel}>High</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Shield size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockAlerts.filter(a => a.action === 'blocked').length}</span>
                        <span className={styles.statLabel}>Blocked</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Activity size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockAlerts.length}</span>
                        <span className={styles.statLabel}>Total Alerts</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.filterGroup}>
                    <Filter size={16} />
                    <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
                        <option value="all">All Severities</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={filteredAlerts}
                    columns={columns}
                    onRowClick={setSelectedAlert}
                />
            </div>

            {/* Detail Modal */}
            <Modal
                isOpen={!!selectedAlert}
                onClose={() => setSelectedAlert(null)}
                title="IDS Alert Details"
                size="lg"
            >
                {selectedAlert && (
                    <div className={styles.alertDetail}>
                        <div className={styles.detailHeader}>
                            <SeverityBadge severity={selectedAlert.severity} />
                            <span className={`${styles.actionBadge} ${styles[selectedAlert.action]}`}>
                                {selectedAlert.action}
                            </span>
                        </div>

                        <div className={styles.signatureBlock}>
                            <h4>Signature</h4>
                            <p>{selectedAlert.signature}</p>
                        </div>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Source IP</span>
                                <code>{selectedAlert.src_ip}</code>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Destination IP</span>
                                <code>{selectedAlert.dest_ip}</code>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Protocol</span>
                                <span>{selectedAlert.protocol}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Category</span>
                                <span>{selectedAlert.category}</span>
                            </div>
                        </div>

                        <div className={styles.rawData}>
                            <h4>Raw Alert Data</h4>
                            <JsonViewer data={selectedAlert} />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
