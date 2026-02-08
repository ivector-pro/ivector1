'use client';

/**
 * SOAR Page
 * Security Orchestration, Automation and Response
 */

import { useState } from 'react';
import {
    Zap,
    Play,
    Pause,
    CheckCircle,
    Clock,
    AlertTriangle,
    GitBranch,
    ArrowRight,
    Eye,
    Settings
} from 'lucide-react';
import { DataTable, Modal, TimeAgo } from '@/components/shared';
import styles from './soar.module.css';

const mockPlaybooks = [
    {
        id: 1,
        name: 'Phishing Response',
        description: 'Automated phishing email investigation and containment',
        status: 'active',
        triggers: 'Email Gateway Alert',
        lastRun: '2024-02-08T14:20:00Z',
        runs: 156,
        successRate: 94,
        steps: ['Extract IOCs', 'Check Reputation', 'Block Sender', 'Quarantine Email', 'Notify User', 'Create Ticket']
    },
    {
        id: 2,
        name: 'Malware Containment',
        description: 'Isolate infected endpoints and collect forensic data',
        status: 'active',
        triggers: 'EDR Malware Detection',
        lastRun: '2024-02-08T13:45:00Z',
        runs: 89,
        successRate: 97,
        steps: ['Isolate Endpoint', 'Kill Process', 'Collect Memory Dump', 'Hash Analysis', 'Update Block List', 'Create Ticket']
    },
    {
        id: 3,
        name: 'Brute Force Response',
        description: 'Block IPs and reset credentials after brute force attempts',
        status: 'active',
        triggers: 'SIEM Correlation Rule',
        lastRun: '2024-02-08T12:30:00Z',
        runs: 234,
        successRate: 99,
        steps: ['Block Source IP', 'Reset Password', 'Enable MFA', 'Notify User', 'Create Ticket']
    },
    {
        id: 4,
        name: 'Data Exfiltration Response',
        description: 'Detect and block unauthorized data transfers',
        status: 'paused',
        triggers: 'DLP Alert',
        lastRun: '2024-02-07T18:00:00Z',
        runs: 45,
        successRate: 88,
        steps: ['Block Transfer', 'Capture Traffic', 'Identify User', 'Revoke Access', 'Escalate to Manager']
    },
];

const mockExecutions = [
    { id: 1, playbook: 'Phishing Response', status: 'completed', startTime: '2024-02-08T14:20:00Z', duration: '45s', triggeredBy: 'Email Alert #1234' },
    { id: 2, playbook: 'Malware Containment', status: 'running', startTime: '2024-02-08T14:25:00Z', duration: '12s', triggeredBy: 'EDR Alert #5678' },
    { id: 3, playbook: 'Brute Force Response', status: 'completed', startTime: '2024-02-08T14:10:00Z', duration: '23s', triggeredBy: 'SIEM Rule Match' },
    { id: 4, playbook: 'Phishing Response', status: 'failed', startTime: '2024-02-08T13:55:00Z', duration: '67s', triggeredBy: 'Email Alert #1230' },
];

export default function SOARPage() {
    const [selectedPlaybook, setSelectedPlaybook] = useState(null);
    const [activeTab, setActiveTab] = useState('playbooks');

    const statusColors = {
        active: '#00ff88',
        paused: '#ffd700',
        disabled: '#6b7280',
    };

    const execStatusColors = {
        completed: '#00ff88',
        running: '#00d4ff',
        failed: '#ff3366',
        pending: '#ffd700',
    };

    const executionColumns = [
        {
            key: 'startTime',
            header: 'Time',
            width: '120px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        { key: 'playbook', header: 'Playbook', render: (val) => <strong className={styles.playbookName}>{val}</strong> },
        {
            key: 'status',
            header: 'Status',
            width: '100px',
            render: (val) => (
                <span className={styles.statusBadge} style={{ color: execStatusColors[val], borderColor: execStatusColors[val] }}>
                    {val === 'running' && <span className={styles.runningDot} />}
                    {val}
                </span>
            )
        },
        { key: 'duration', header: 'Duration', width: '80px' },
        { key: 'triggeredBy', header: 'Triggered By', render: (val) => <span className={styles.trigger}>{val}</span> },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>SOAR</h1>
                    <p>Security Orchestration, Automation and Response</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Zap size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockPlaybooks.length}</span>
                        <span className={styles.statLabel}>Playbooks</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Play size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockPlaybooks.filter(p => p.status === 'active').length}</span>
                        <span className={styles.statLabel}>Active</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{mockPlaybooks.reduce((a, p) => a + p.runs, 0)}</span>
                        <span className={styles.statLabel}>Total Runs</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockExecutions.filter(e => e.status === 'failed').length}</span>
                        <span className={styles.statLabel}>Failed Today</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'playbooks' ? styles.active : ''}`}
                    onClick={() => setActiveTab('playbooks')}
                >
                    <GitBranch size={16} />
                    Playbooks
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'executions' ? styles.active : ''}`}
                    onClick={() => setActiveTab('executions')}
                >
                    <Clock size={16} />
                    Executions
                </button>
            </div>

            {/* Content */}
            {activeTab === 'playbooks' && (
                <div className={styles.playbooksGrid}>
                    {mockPlaybooks.map(playbook => (
                        <div
                            key={playbook.id}
                            className={styles.playbookCard}
                            onClick={() => setSelectedPlaybook(playbook)}
                        >
                            <div className={styles.playbookHeader}>
                                <div className={styles.playbookIcon}>
                                    <Zap size={20} />
                                </div>
                                <span
                                    className={styles.playbookStatus}
                                    style={{ color: statusColors[playbook.status] }}
                                >
                                    {playbook.status === 'active' ? <Play size={12} /> : <Pause size={12} />}
                                    {playbook.status}
                                </span>
                            </div>

                            <h3>{playbook.name}</h3>
                            <p>{playbook.description}</p>

                            <div className={styles.playbookMeta}>
                                <span><strong>{playbook.runs}</strong> runs</span>
                                <span><strong>{playbook.successRate}%</strong> success</span>
                            </div>

                            <div className={styles.playbookTrigger}>
                                <span className={styles.triggerLabel}>Trigger:</span>
                                <span>{playbook.triggers}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'executions' && (
                <div className={styles.tableContainer}>
                    <DataTable data={mockExecutions} columns={executionColumns} />
                </div>
            )}

            {/* Playbook Detail Modal */}
            <Modal
                isOpen={!!selectedPlaybook}
                onClose={() => setSelectedPlaybook(null)}
                title={selectedPlaybook?.name || 'Playbook Details'}
                size="lg"
            >
                {selectedPlaybook && (
                    <div className={styles.playbookDetail}>
                        <p className={styles.playbookDesc}>{selectedPlaybook.description}</p>

                        <div className={styles.detailMeta}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Status</span>
                                <span style={{ color: statusColors[selectedPlaybook.status] }}>{selectedPlaybook.status}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Total Runs</span>
                                <span>{selectedPlaybook.runs}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Success Rate</span>
                                <span>{selectedPlaybook.successRate}%</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Trigger</span>
                                <span>{selectedPlaybook.triggers}</span>
                            </div>
                        </div>

                        <h4>Workflow Steps</h4>
                        <div className={styles.stepsFlow}>
                            {selectedPlaybook.steps.map((step, i) => (
                                <div key={i} className={styles.stepItem}>
                                    <div className={styles.stepNumber}>{i + 1}</div>
                                    <span>{step}</span>
                                    {i < selectedPlaybook.steps.length - 1 && (
                                        <ArrowRight size={16} className={styles.stepArrow} />
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className={styles.playbookActions}>
                            <button className={styles.runBtn}>
                                <Play size={16} />
                                Run Now
                            </button>
                            <button className={styles.configBtn}>
                                <Settings size={16} />
                                Configure
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
