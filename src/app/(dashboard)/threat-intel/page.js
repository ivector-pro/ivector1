'use client';

/**
 * Threat Intelligence Page
 * IOC lookup and threat research interface
 */

import { useState } from 'react';
import {
    Globe,
    Search,
    Target,
    AlertTriangle,
    ExternalLink,
    CheckCircle,
    XCircle,
    Clock,
    Database,
    FileText
} from 'lucide-react';
import { SeverityBadge, DataTable, Modal, TimeAgo } from '@/components/shared';
import styles from './threat-intel.module.css';

const mockIOCs = [
    { id: 1, type: 'IP', value: '45.33.32.156', threat: 'C2 Server', confidence: 95, source: 'AlienVault OTX', lastSeen: '2024-02-08T14:00:00Z', tags: ['APT29', 'Cobalt Strike'] },
    { id: 2, type: 'Domain', value: 'evil-c2-server.xyz', threat: 'Malware Distribution', confidence: 88, source: 'VirusTotal', lastSeen: '2024-02-08T12:30:00Z', tags: ['Emotet'] },
    { id: 3, type: 'Hash', value: 'd41d8cd98f00b204e9800998ecf8427e', threat: 'Ransomware', confidence: 99, source: 'MISP', lastSeen: '2024-02-08T10:15:00Z', tags: ['LockBit', 'Ransomware'] },
    { id: 4, type: 'IP', value: '185.220.101.1', threat: 'TOR Exit Node', confidence: 100, source: 'TOR Project', lastSeen: '2024-02-08T14:25:00Z', tags: ['TOR', 'Anonymization'] },
    { id: 5, type: 'URL', value: 'hxxp://malware.example/payload.exe', threat: 'Malware Dropper', confidence: 92, source: 'URLhaus', lastSeen: '2024-02-07T18:00:00Z', tags: ['Dropper'] },
];

const mockMITRE = [
    { id: 'T1486', name: 'Data Encrypted for Impact', tactic: 'Impact', description: 'Adversaries may encrypt data on target systems...' },
    { id: 'T1059.001', name: 'PowerShell', tactic: 'Execution', description: 'Adversaries may abuse PowerShell commands...' },
    { id: 'T1071.004', name: 'DNS', tactic: 'Command and Control', description: 'Adversaries may communicate using DNS...' },
    { id: 'T1110', name: 'Brute Force', tactic: 'Credential Access', description: 'Adversaries may use brute force techniques...' },
];

export default function ThreatIntelPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('iocs');
    const [selectedIOC, setSelectedIOC] = useState(null);

    const filteredIOCs = mockIOCs.filter(ioc =>
        ioc.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ioc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ioc.threat.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const iocColumns = [
        {
            key: 'type',
            header: 'Type',
            width: '80px',
            render: (val) => <span className={styles.typeBadge}>{val}</span>
        },
        {
            key: 'value',
            header: 'Indicator',
            render: (val) => <code className={styles.iocValue}>{val}</code>
        },
        { key: 'threat', header: 'Threat', width: '150px' },
        {
            key: 'confidence',
            header: 'Confidence',
            width: '100px',
            render: (val) => (
                <div className={styles.confidenceBar}>
                    <div className={styles.confidenceFill} style={{ width: `${val}%` }} />
                    <span>{val}%</span>
                </div>
            )
        },
        { key: 'source', header: 'Source', width: '120px', render: (val) => <span className={styles.source}>{val}</span> },
        {
            key: 'tags',
            header: 'Tags',
            width: '180px',
            render: (val) => (
                <div className={styles.tags}>
                    {val.slice(0, 2).map((tag, i) => (
                        <span key={i} className={styles.tag}>{tag}</span>
                    ))}
                </div>
            )
        },
    ];

    const mitreColumns = [
        { key: 'id', header: 'ID', width: '100px', render: (val) => <code className={styles.mitreId}>{val}</code> },
        { key: 'name', header: 'Technique', render: (val) => <strong className={styles.mitreName}>{val}</strong> },
        { key: 'tactic', header: 'Tactic', width: '180px', render: (val) => <span className={styles.tacticBadge}>{val}</span> },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Threat Intelligence</h1>
                    <p>IOC Lookup and MITRE ATT&CK Navigator</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Database size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockIOCs.length}</span>
                        <span className={styles.statLabel}>IOCs Tracked</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Target size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{mockMITRE.length}</span>
                        <span className={styles.statLabel}>MITRE Techniques</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockIOCs.filter(i => i.confidence >= 90).length}</span>
                        <span className={styles.statLabel}>High Confidence</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'iocs' ? styles.active : ''}`}
                    onClick={() => setActiveTab('iocs')}
                >
                    <Globe size={16} />
                    IOC Database
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'mitre' ? styles.active : ''}`}
                    onClick={() => setActiveTab('mitre')}
                >
                    <Target size={16} />
                    MITRE ATT&CK
                </button>
            </div>

            {/* Search */}
            <div className={styles.searchBar}>
                <Search size={18} />
                <input
                    type="text"
                    placeholder={activeTab === 'iocs' ? 'Search IOCs (IP, domain, hash, URL)...' : 'Search MITRE techniques...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'iocs' ? (
                    <DataTable
                        data={filteredIOCs}
                        columns={iocColumns}
                        onRowClick={setSelectedIOC}
                    />
                ) : (
                    <DataTable
                        data={mockMITRE}
                        columns={mitreColumns}
                    />
                )}
            </div>

            {/* IOC Detail Modal */}
            <Modal
                isOpen={!!selectedIOC}
                onClose={() => setSelectedIOC(null)}
                title="IOC Details"
                size="lg"
            >
                {selectedIOC && (
                    <div className={styles.iocDetail}>
                        <div className={styles.detailHeader}>
                            <span className={styles.typeBadge}>{selectedIOC.type}</span>
                            <code className={styles.iocValueLarge}>{selectedIOC.value}</code>
                        </div>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Threat Type</span>
                                <span>{selectedIOC.threat}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Confidence</span>
                                <span>{selectedIOC.confidence}%</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Source</span>
                                <span>{selectedIOC.source}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Last Seen</span>
                                <TimeAgo timestamp={selectedIOC.lastSeen} />
                            </div>
                        </div>

                        <div className={styles.tagsSection}>
                            <span className={styles.detailLabel}>Tags</span>
                            <div className={styles.tags}>
                                {selectedIOC.tags.map((tag, i) => (
                                    <span key={i} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
