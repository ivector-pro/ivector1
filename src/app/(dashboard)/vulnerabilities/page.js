'use client';

/**
 * Vulnerability Scanner Page
 * CVE scanning and vulnerability management
 */

import { useState } from 'react';
import {
    Shield,
    AlertTriangle,
    Bug,
    Server,
    Search,
    Clock,
    ExternalLink,
    ChevronRight
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo } from '@/components/shared';
import styles from './vulns.module.css';

const mockVulnerabilities = [
    { id: 1, cve: 'CVE-2024-21413', title: 'Microsoft Outlook Remote Code Execution', severity: 'critical', cvss: 9.8, affected: 45, status: 'unpatched', discovered: '2024-02-08', exploitAvailable: true },
    { id: 2, cve: 'CVE-2024-0519', title: 'Chrome V8 Out of Bounds Memory Access', severity: 'high', cvss: 8.8, affected: 120, status: 'patching', discovered: '2024-02-06', exploitAvailable: true },
    { id: 3, cve: 'CVE-2023-50387', title: 'DNS DNSSEC Validation Vulnerability', severity: 'high', cvss: 7.5, affected: 8, status: 'unpatched', discovered: '2024-02-01', exploitAvailable: false },
    { id: 4, cve: 'CVE-2024-21762', title: 'FortiOS Out-of-bound Write', severity: 'critical', cvss: 9.6, affected: 3, status: 'patched', discovered: '2024-01-25', exploitAvailable: true },
    { id: 5, cve: 'CVE-2023-46805', title: 'Ivanti Connect Secure Authentication Bypass', severity: 'critical', cvss: 8.2, affected: 12, status: 'mitigated', discovered: '2024-01-10', exploitAvailable: true },
];

const mockAssets = [
    { hostname: 'WS-NYC-042', critical: 2, high: 5, medium: 12, low: 8 },
    { hostname: 'SRV-DB01', critical: 1, high: 3, medium: 8, low: 15 },
    { hostname: 'DC01', critical: 0, high: 2, medium: 6, low: 10 },
    { hostname: 'MAIL01', critical: 1, high: 4, medium: 10, low: 12 },
];

const statusColors = {
    unpatched: '#ff3366',
    patching: '#ffd700',
    patched: '#00ff88',
    mitigated: '#00d4ff',
};

export default function VulnScannerPage() {
    const [selectedVuln, setSelectedVuln] = useState(null);
    const [activeTab, setActiveTab] = useState('vulnerabilities');

    const vulnColumns = [
        {
            key: 'cve',
            header: 'CVE',
            width: '140px',
            render: (val) => <code className={styles.cveCode}>{val}</code>
        },
        {
            key: 'severity',
            header: 'Severity',
            width: '100px',
            render: (val) => <SeverityBadge severity={val} />
        },
        {
            key: 'cvss',
            header: 'CVSS',
            width: '80px',
            render: (val) => (
                <span className={styles.cvssScore} style={{ color: val >= 9 ? '#ff3366' : val >= 7 ? '#ff8c00' : '#ffd700' }}>
                    {val}
                </span>
            )
        },
        { key: 'title', header: 'Title', render: (val) => <span className={styles.vulnTitle}>{val}</span> },
        {
            key: 'affected',
            header: 'Affected',
            width: '90px',
            render: (val) => <span className={styles.affected}>{val} hosts</span>
        },
        {
            key: 'status',
            header: 'Status',
            width: '100px',
            render: (val) => (
                <span className={styles.statusBadge} style={{ color: statusColors[val], borderColor: statusColors[val] }}>
                    {val}
                </span>
            )
        },
        {
            key: 'exploitAvailable',
            header: 'Exploit',
            width: '70px',
            render: (val) => val ? (
                <span className={styles.exploitTag}>
                    <Bug size={12} />
                    Yes
                </span>
            ) : '-'
        },
    ];

    const assetColumns = [
        { key: 'hostname', header: 'Hostname', render: (val) => <strong className={styles.hostname}>{val}</strong> },
        {
            key: 'critical',
            header: 'Critical',
            width: '90px',
            render: (val) => <span style={{ color: val > 0 ? '#ff3366' : '#6b7280' }}>{val}</span>
        },
        {
            key: 'high',
            header: 'High',
            width: '90px',
            render: (val) => <span style={{ color: val > 0 ? '#ff8c00' : '#6b7280' }}>{val}</span>
        },
        {
            key: 'medium',
            header: 'Medium',
            width: '90px',
            render: (val) => <span style={{ color: val > 0 ? '#ffd700' : '#6b7280' }}>{val}</span>
        },
        {
            key: 'low',
            header: 'Low',
            width: '90px',
            render: (val) => <span style={{ color: '#6b7280' }}>{val}</span>
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Vulnerability Scanner</h1>
                    <p>CVE tracking and vulnerability management</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockVulnerabilities.filter(v => v.severity === 'critical').length}</span>
                        <span className={styles.statLabel}>Critical</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff8c00' }} />
                    <div>
                        <span className={styles.statValue}>{mockVulnerabilities.filter(v => v.severity === 'high').length}</span>
                        <span className={styles.statLabel}>High</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Server size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockAssets.length}</span>
                        <span className={styles.statLabel}>Assets Scanned</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Bug size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{mockVulnerabilities.filter(v => v.exploitAvailable).length}</span>
                        <span className={styles.statLabel}>Exploitable</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'vulnerabilities' ? styles.active : ''}`}
                    onClick={() => setActiveTab('vulnerabilities')}
                >
                    <Bug size={16} />
                    Vulnerabilities
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'assets' ? styles.active : ''}`}
                    onClick={() => setActiveTab('assets')}
                >
                    <Server size={16} />
                    Assets
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'vulnerabilities' ? (
                    <DataTable
                        data={mockVulnerabilities}
                        columns={vulnColumns}
                        onRowClick={setSelectedVuln}
                    />
                ) : (
                    <DataTable
                        data={mockAssets}
                        columns={assetColumns}
                    />
                )}
            </div>

            {/* CVE Detail Modal */}
            <Modal
                isOpen={!!selectedVuln}
                onClose={() => setSelectedVuln(null)}
                title={selectedVuln?.cve || 'CVE Details'}
                size="lg"
            >
                {selectedVuln && (
                    <div className={styles.vulnDetail}>
                        <div className={styles.detailHeader}>
                            <SeverityBadge severity={selectedVuln.severity} />
                            <span className={styles.cvssLarge}>CVSS {selectedVuln.cvss}</span>
                            {selectedVuln.exploitAvailable && (
                                <span className={styles.exploitTag}>
                                    <Bug size={12} />
                                    Exploit Available
                                </span>
                            )}
                        </div>

                        <h3 className={styles.vulnTitleLarge}>{selectedVuln.title}</h3>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>CVE ID</span>
                                <code>{selectedVuln.cve}</code>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Affected Hosts</span>
                                <span>{selectedVuln.affected}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Status</span>
                                <span style={{ color: statusColors[selectedVuln.status] }}>{selectedVuln.status}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Discovered</span>
                                <span>{selectedVuln.discovered}</span>
                            </div>
                        </div>

                        <div className={styles.vulnActions}>
                            <a href={`https://nvd.nist.gov/vuln/detail/${selectedVuln.cve}`} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                                <ExternalLink size={16} />
                                View on NVD
                            </a>
                            <button className={styles.patchBtn}>Start Remediation</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
