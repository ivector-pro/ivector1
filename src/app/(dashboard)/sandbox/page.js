'use client';

/**
 * Sandbox Page
 * Malware analysis and file detonation
 */

import { useState } from 'react';
import {
    Box,
    AlertTriangle,
    CheckCircle,
    Upload,
    FileText,
    Activity,
    Cpu,
    Network,
    HardDrive,
    Clock,
    Eye,
    ChevronDown
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo, JsonViewer } from '@/components/shared';
import styles from './sandbox.module.css';

const mockAnalyses = [
    {
        id: 1,
        timestamp: '2024-02-08T14:15:00Z',
        filename: 'Invoice_Q4_2024.pdf.exe',
        hash: 'd41d8cd98f00b204e9800998ecf8427e',
        verdict: 'malicious',
        score: 95,
        malwareFamily: 'Emotet',
        tags: ['Trojan', 'Downloader', 'C2'],
        analysis_time: '3m 45s'
    },
    {
        id: 2,
        timestamp: '2024-02-08T13:50:00Z',
        filename: 'update_patch.js',
        hash: 'abc123def456789012345678901234ab',
        verdict: 'malicious',
        score: 88,
        malwareFamily: 'Cobalt Strike',
        tags: ['Beacon', 'C2', 'RAT'],
        analysis_time: '4m 12s'
    },
    {
        id: 3,
        timestamp: '2024-02-08T12:30:00Z',
        filename: 'quarterly_report.docx',
        hash: 'cde789012345678901234567890abcde',
        verdict: 'clean',
        score: 5,
        malwareFamily: null,
        tags: [],
        analysis_time: '2m 30s'
    },
    {
        id: 4,
        timestamp: '2024-02-08T11:00:00Z',
        filename: 'setup_tool.exe',
        hash: 'fgh456789012345678901234567890fg',
        verdict: 'suspicious',
        score: 55,
        malwareFamily: null,
        tags: ['PUP', 'Adware'],
        analysis_time: '3m 00s'
    },
];

const mockBehaviors = [
    { type: 'process', description: 'Created process: powershell.exe with encoded command', severity: 'high' },
    { type: 'network', description: 'Connected to C2 server: 45.33.32.156:443', severity: 'critical' },
    { type: 'file', description: 'Dropped file: C:\\Users\\Public\\payload.dll', severity: 'high' },
    { type: 'registry', description: 'Modified registry: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', severity: 'high' },
    { type: 'network', description: 'DNS query to suspicious domain: evil-c2.xyz', severity: 'medium' },
];

const verdictColors = {
    malicious: '#ff3366',
    suspicious: '#ffd700',
    clean: '#00ff88',
};

export default function SandboxPage() {
    const [selectedAnalysis, setSelectedAnalysis] = useState(null);
    const [activeTab, setActiveTab] = useState('summary');

    const columns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '100px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        {
            key: 'score',
            header: 'Score',
            width: '80px',
            render: (val, row) => (
                <span className={styles.scoreCircle} style={{ borderColor: verdictColors[row.verdict] }}>
                    {val}
                </span>
            )
        },
        {
            key: 'filename',
            header: 'File',
            render: (val) => <span className={styles.filename}>{val}</span>
        },
        {
            key: 'verdict',
            header: 'Verdict',
            width: '100px',
            render: (val) => (
                <span className={styles.verdictBadge} style={{ color: verdictColors[val], borderColor: verdictColors[val] }}>
                    {val}
                </span>
            )
        },
        {
            key: 'malwareFamily',
            header: 'Family',
            width: '120px',
            render: (val) => val ? <span className={styles.family}>{val}</span> : '-'
        },
        {
            key: 'tags',
            header: 'Tags',
            width: '180px',
            render: (val) => val.length > 0 ? (
                <div className={styles.tags}>
                    {val.slice(0, 2).map((t, i) => (
                        <span key={i} className={styles.tag}>{t}</span>
                    ))}
                </div>
            ) : '-'
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Sandbox Analysis</h1>
                    <p>Malware detonation and behavior analysis</p>
                </div>
                <button className={styles.uploadBtn}>
                    <Upload size={18} />
                    Submit File
                </button>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Box size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockAnalyses.length}</span>
                        <span className={styles.statLabel}>Analyses</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockAnalyses.filter(a => a.verdict === 'malicious').length}</span>
                        <span className={styles.statLabel}>Malicious</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockAnalyses.filter(a => a.verdict === 'clean').length}</span>
                        <span className={styles.statLabel}>Clean</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Clock size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>3m</span>
                        <span className={styles.statLabel}>Avg Time</span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={mockAnalyses}
                    columns={columns}
                    onRowClick={setSelectedAnalysis}
                />
            </div>

            {/* Analysis Detail Modal */}
            <Modal
                isOpen={!!selectedAnalysis}
                onClose={() => setSelectedAnalysis(null)}
                title="Sandbox Report"
                size="xl"
            >
                {selectedAnalysis && (
                    <div className={styles.analysisDetail}>
                        {/* Header */}
                        <div className={styles.reportHeader}>
                            <div className={styles.scoreLarge} style={{ borderColor: verdictColors[selectedAnalysis.verdict] }}>
                                <span className={styles.scoreNumber}>{selectedAnalysis.score}</span>
                                <span className={styles.scoreOf}>/100</span>
                            </div>
                            <div className={styles.fileMeta}>
                                <h3>{selectedAnalysis.filename}</h3>
                                <code className={styles.hash}>{selectedAnalysis.hash}</code>
                                {selectedAnalysis.malwareFamily && (
                                    <span className={styles.familyBadge}>{selectedAnalysis.malwareFamily}</span>
                                )}
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className={styles.detailTabs}>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'summary' ? styles.active : ''}`}
                                onClick={() => setActiveTab('summary')}
                            >
                                <Activity size={16} />
                                Behaviors
                            </button>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'network' ? styles.active : ''}`}
                                onClick={() => setActiveTab('network')}
                            >
                                <Network size={16} />
                                Network
                            </button>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'files' ? styles.active : ''}`}
                                onClick={() => setActiveTab('files')}
                            >
                                <HardDrive size={16} />
                                Files
                            </button>
                        </div>

                        {activeTab === 'summary' && (
                            <div className={styles.behaviorsTab}>
                                <div className={styles.behaviorList}>
                                    {mockBehaviors.map((behavior, i) => (
                                        <div key={i} className={`${styles.behaviorItem} ${styles[behavior.severity]}`}>
                                            <div className={styles.behaviorIcon}>
                                                {behavior.type === 'process' && <Cpu size={16} />}
                                                {behavior.type === 'network' && <Network size={16} />}
                                                {behavior.type === 'file' && <HardDrive size={16} />}
                                                {behavior.type === 'registry' && <FileText size={16} />}
                                            </div>
                                            <div className={styles.behaviorContent}>
                                                <span className={styles.behaviorType}>{behavior.type}</span>
                                                <p>{behavior.description}</p>
                                            </div>
                                            <SeverityBadge severity={behavior.severity} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'network' && (
                            <div className={styles.networkTab}>
                                <div className={styles.networkItem}>
                                    <Network size={16} />
                                    <span>45.33.32.156:443</span>
                                    <span className={styles.c2Tag}>C2 Server</span>
                                </div>
                                <div className={styles.networkItem}>
                                    <Network size={16} />
                                    <span>evil-c2.xyz</span>
                                    <span className={styles.dnsTag}>DNS</span>
                                </div>
                            </div>
                        )}

                        {activeTab === 'files' && (
                            <div className={styles.filesTab}>
                                <div className={styles.fileItem}>
                                    <HardDrive size={16} />
                                    <span>C:\Users\Public\payload.dll</span>
                                    <span className={styles.droppedTag}>Dropped</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
