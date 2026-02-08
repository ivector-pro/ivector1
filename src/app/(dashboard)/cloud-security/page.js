'use client';

/**
 * Cloud Security Page
 * Cloud infrastructure monitoring and security
 */

import { useState } from 'react';
import {
    Cloud,
    AlertTriangle,
    Shield,
    Server,
    Database,
    Lock,
    Unlock,
    Activity,
    Clock,
    CheckCircle,
    XCircle
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo } from '@/components/shared';
import styles from './cloud.module.css';

const mockResources = [
    { id: 1, name: 'prod-web-server-01', type: 'EC2', provider: 'AWS', region: 'us-east-1', status: 'running', compliance: 85, findings: 3 },
    { id: 2, name: 'customer-data-bucket', type: 'S3', provider: 'AWS', region: 'us-east-1', status: 'compliant', compliance: 100, findings: 0 },
    { id: 3, name: 'public-assets-bucket', type: 'S3', provider: 'AWS', region: 'us-west-2', status: 'non-compliant', compliance: 40, findings: 5 },
    { id: 4, name: 'prod-database', type: 'RDS', provider: 'AWS', region: 'us-east-1', status: 'running', compliance: 95, findings: 1 },
    { id: 5, name: 'dev-vm-01', type: 'Compute Engine', provider: 'GCP', region: 'us-central1', status: 'running', compliance: 70, findings: 4 },
];

const mockFindings = [
    { id: 1, timestamp: '2024-02-08T14:20:00Z', resource: 'public-assets-bucket', finding: 'S3 Bucket Publicly Accessible', severity: 'critical', status: 'open' },
    { id: 2, timestamp: '2024-02-08T14:15:00Z', resource: 'public-assets-bucket', finding: 'No Bucket Encryption Enabled', severity: 'high', status: 'open' },
    { id: 3, timestamp: '2024-02-08T13:30:00Z', resource: 'prod-web-server-01', finding: 'Security Group Allows 0.0.0.0/0', severity: 'high', status: 'open' },
    { id: 4, timestamp: '2024-02-08T12:00:00Z', resource: 'dev-vm-01', finding: 'Instance Without IAM Role', severity: 'medium', status: 'open' },
    { id: 5, timestamp: '2024-02-07T18:00:00Z', resource: 'prod-database', finding: 'RDS Not Multi-AZ', severity: 'low', status: 'resolved' },
];

const mockCloudTrail = [
    { id: 1, timestamp: '2024-02-08T14:25:00Z', event: 'CreateSecurityGroup', user: 'admin@company.com', source: '192.168.1.50', region: 'us-east-1' },
    { id: 2, timestamp: '2024-02-08T14:20:00Z', event: 'PutBucketPolicy', user: 'developer@company.com', source: '192.168.1.55', region: 'us-east-1' },
    { id: 3, timestamp: '2024-02-08T14:15:00Z', event: 'ModifyInstanceAttribute', user: 'admin@company.com', source: '192.168.1.50', region: 'us-west-2' },
    { id: 4, timestamp: '2024-02-08T14:10:00Z', event: 'DeleteSecurityGroup', user: 'admin@company.com', source: '192.168.1.50', region: 'us-east-1' },
];

const typeIcons = {
    EC2: Server,
    S3: Database,
    RDS: Database,
    'Compute Engine': Server,
};

export default function CloudSecurityPage() {
    const [activeTab, setActiveTab] = useState('resources');
    const [selectedResource, setSelectedResource] = useState(null);

    const resourceColumns = [
        {
            key: 'name',
            header: 'Resource',
            render: (val, row) => {
                const Icon = typeIcons[row.type] || Cloud;
                return (
                    <span className={styles.resource}>
                        <Icon size={16} />
                        {val}
                    </span>
                );
            }
        },
        { key: 'type', header: 'Type', width: '120px' },
        { key: 'provider', header: 'Provider', width: '80px' },
        { key: 'region', header: 'Region', width: '110px' },
        {
            key: 'compliance',
            header: 'Compliance',
            width: '120px',
            render: (val) => (
                <div className={styles.complianceBar}>
                    <div
                        className={styles.complianceFill}
                        style={{
                            width: `${val}%`,
                            background: val >= 90 ? '#00ff88' : val >= 70 ? '#ffd700' : '#ff3366'
                        }}
                    />
                    <span>{val}%</span>
                </div>
            )
        },
        {
            key: 'findings',
            header: 'Findings',
            width: '90px',
            render: (val) => val > 0 ? (
                <span className={styles.findingsCount}>{val}</span>
            ) : <CheckCircle size={16} style={{ color: '#00ff88' }} />
        },
    ];

    const findingsColumns = [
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
        { key: 'resource', header: 'Resource', width: '160px', render: (val) => <code className={styles.resourceCode}>{val}</code> },
        { key: 'finding', header: 'Finding', render: (val) => <span className={styles.findingText}>{val}</span> },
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
    ];

    const trailColumns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '110px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        { key: 'event', header: 'Event', render: (val) => <code className={styles.eventCode}>{val}</code> },
        { key: 'user', header: 'User', width: '170px' },
        { key: 'source', header: 'Source IP', width: '120px', render: (val) => <code className={styles.ip}>{val}</code> },
        { key: 'region', header: 'Region', width: '100px' },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Cloud Security</h1>
                    <p>Cloud infrastructure monitoring and compliance</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Cloud size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockResources.length}</span>
                        <span className={styles.statLabel}>Resources</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockFindings.filter(f => f.severity === 'critical').length}</span>
                        <span className={styles.statLabel}>Critical</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Shield size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockResources.filter(r => r.compliance >= 90).length}</span>
                        <span className={styles.statLabel}>Compliant</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <XCircle size={24} style={{ color: '#ffd700' }} />
                    <div>
                        <span className={styles.statValue}>{mockFindings.filter(f => f.status === 'open').length}</span>
                        <span className={styles.statLabel}>Open Findings</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'resources' ? styles.active : ''}`}
                    onClick={() => setActiveTab('resources')}
                >
                    <Server size={16} />
                    Resources
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'findings' ? styles.active : ''}`}
                    onClick={() => setActiveTab('findings')}
                >
                    <AlertTriangle size={16} />
                    Findings
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'cloudtrail' ? styles.active : ''}`}
                    onClick={() => setActiveTab('cloudtrail')}
                >
                    <Activity size={16} />
                    CloudTrail
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'resources' && (
                    <DataTable
                        data={mockResources}
                        columns={resourceColumns}
                        onRowClick={setSelectedResource}
                    />
                )}
                {activeTab === 'findings' && (
                    <DataTable
                        data={mockFindings}
                        columns={findingsColumns}
                    />
                )}
                {activeTab === 'cloudtrail' && (
                    <DataTable
                        data={mockCloudTrail}
                        columns={trailColumns}
                    />
                )}
            </div>
        </div>
    );
}
