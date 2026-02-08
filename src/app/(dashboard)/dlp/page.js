'use client';

/**
 * DLP (Data Loss Prevention) Page
 * Data protection and policy violations
 */

import { useState } from 'react';
import {
    FileWarning,
    Shield,
    AlertTriangle,
    CheckCircle,
    Eye,
    FileText,
    Upload,
    Clock,
    User
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo } from '@/components/shared';
import styles from './dlp.module.css';

const mockViolations = [
    { id: 1, timestamp: '2024-02-08T14:20:00Z', user: 'jdoe', file: 'customer_data_2024.xlsx', policy: 'PII Detection', action: 'blocked', severity: 'critical', destination: 'Dropbox', size: '2.4 MB' },
    { id: 2, timestamp: '2024-02-08T13:45:00Z', user: 'mwilson', file: 'salary_report.pdf', policy: 'Financial Data', action: 'alerted', severity: 'high', destination: 'Gmail', size: '1.1 MB' },
    { id: 3, timestamp: '2024-02-08T12:30:00Z', user: 'sconnor', file: 'project_code.zip', policy: 'Source Code', action: 'blocked', severity: 'high', destination: 'GitHub (Personal)', size: '45 MB' },
    { id: 4, timestamp: '2024-02-08T11:00:00Z', user: 'jsmith', file: 'meeting_notes.docx', policy: 'Confidential Markings', action: 'allowed', severity: 'low', destination: 'Teams', size: '256 KB' },
    { id: 5, timestamp: '2024-02-08T10:15:00Z', user: 'admin', file: 'access_credentials.txt', policy: 'Credential Detection', action: 'blocked', severity: 'critical', destination: 'Slack', size: '12 KB' },
];

const mockPolicies = [
    { id: 1, name: 'PII Detection', status: 'active', matches: 156, action: 'Block', scope: 'All Users', lastUpdated: '2024-02-01' },
    { id: 2, name: 'Financial Data', status: 'active', matches: 89, action: 'Alert', scope: 'Non-Finance', lastUpdated: '2024-01-28' },
    { id: 3, name: 'Source Code', status: 'active', matches: 234, action: 'Block', scope: 'Engineering', lastUpdated: '2024-01-15' },
    { id: 4, name: 'Credential Detection', status: 'active', matches: 45, action: 'Block', scope: 'All Users', lastUpdated: '2024-02-05' },
    { id: 5, name: 'Confidential Markings', status: 'active', matches: 567, action: 'Alert', scope: 'All Users', lastUpdated: '2024-01-20' },
];

const actionColors = {
    blocked: '#ff3366',
    alerted: '#ffd700',
    allowed: '#00ff88',
};

export default function DLPPage() {
    const [activeTab, setActiveTab] = useState('violations');
    const [selectedViolation, setSelectedViolation] = useState(null);

    const violationColumns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '110px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'severity',
            header: 'Severity',
            width: '100px',
            render: (val) => <SeverityBadge severity={val} />
        },
        {
            key: 'user',
            header: 'User',
            width: '100px',
            render: (val) => (
                <span className={styles.user}>
                    <User size={14} />
                    {val}
                </span>
            )
        },
        {
            key: 'file',
            header: 'File',
            render: (val) => (
                <span className={styles.file}>
                    <FileText size={14} />
                    {val}
                </span>
            )
        },
        { key: 'policy', header: 'Policy', width: '140px' },
        {
            key: 'destination',
            header: 'Destination',
            width: '130px',
            render: (val) => <span className={styles.destination}>{val}</span>
        },
        {
            key: 'action',
            header: 'Action',
            width: '90px',
            render: (val) => (
                <span className={styles.actionBadge} style={{ color: actionColors[val], borderColor: actionColors[val] }}>
                    {val}
                </span>
            )
        },
    ];

    const policyColumns = [
        { key: 'name', header: 'Policy Name', render: (val) => <strong className={styles.policyName}>{val}</strong> },
        {
            key: 'status',
            header: 'Status',
            width: '90px',
            render: (val) => (
                <span className={`${styles.statusBadge} ${styles[val]}`}>
                    {val}
                </span>
            )
        },
        { key: 'action', header: 'Action', width: '80px' },
        { key: 'scope', header: 'Scope', width: '120px' },
        { key: 'matches', header: 'Matches', width: '90px', render: (val) => <span className={styles.matches}>{val}</span> },
        { key: 'lastUpdated', header: 'Updated', width: '100px' },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Data Loss Prevention</h1>
                    <p>Protect sensitive data and enforce policies</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <FileWarning size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockViolations.filter(v => v.action === 'blocked').length}</span>
                        <span className={styles.statLabel}>Blocked</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ffd700' }} />
                    <div>
                        <span className={styles.statValue}>{mockViolations.filter(v => v.action === 'alerted').length}</span>
                        <span className={styles.statLabel}>Alerted</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Shield size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockPolicies.length}</span>
                        <span className={styles.statLabel}>Active Policies</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockPolicies.reduce((a, p) => a + p.matches, 0)}</span>
                        <span className={styles.statLabel}>Total Matches</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'violations' ? styles.active : ''}`}
                    onClick={() => setActiveTab('violations')}
                >
                    <AlertTriangle size={16} />
                    Violations
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'policies' ? styles.active : ''}`}
                    onClick={() => setActiveTab('policies')}
                >
                    <Shield size={16} />
                    Policies
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'violations' ? (
                    <DataTable
                        data={mockViolations}
                        columns={violationColumns}
                        onRowClick={setSelectedViolation}
                    />
                ) : (
                    <DataTable
                        data={mockPolicies}
                        columns={policyColumns}
                    />
                )}
            </div>

            {/* Violation Detail Modal */}
            <Modal
                isOpen={!!selectedViolation}
                onClose={() => setSelectedViolation(null)}
                title="DLP Violation Details"
                size="md"
            >
                {selectedViolation && (
                    <div className={styles.violationDetail}>
                        <div className={styles.detailHeader}>
                            <SeverityBadge severity={selectedViolation.severity} />
                            <span
                                className={styles.actionBadge}
                                style={{ color: actionColors[selectedViolation.action], borderColor: actionColors[selectedViolation.action] }}
                            >
                                {selectedViolation.action}
                            </span>
                        </div>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>User</span>
                                <span>{selectedViolation.user}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>File</span>
                                <span>{selectedViolation.file}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Size</span>
                                <span>{selectedViolation.size}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Destination</span>
                                <span>{selectedViolation.destination}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Policy</span>
                                <span>{selectedViolation.policy}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Time</span>
                                <TimeAgo timestamp={selectedViolation.timestamp} />
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
