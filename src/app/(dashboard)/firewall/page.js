'use client';

/**
 * Firewall Page
 * Firewall rules and traffic monitoring
 */

import { useState } from 'react';
import {
    Flame,
    Shield,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Search,
    Plus,
    ArrowRight,
    Globe,
    Server,
    Clock
} from 'lucide-react';
import { DataTable, Modal, TimeAgo } from '@/components/shared';
import styles from './firewall.module.css';

const mockRules = [
    { id: 1, name: 'Block Known C2 IPs', action: 'block', source: 'Any', destination: '45.33.32.156/32', port: 'Any', protocol: 'Any', hits: 1523, status: 'active' },
    { id: 2, name: 'Allow HTTPS Outbound', action: 'allow', source: '192.168.0.0/16', destination: 'Any', port: '443', protocol: 'TCP', hits: 892451, status: 'active' },
    { id: 3, name: 'Block TOR Exit Nodes', action: 'block', source: 'Any', destination: 'TOR_EXIT_NODES', port: 'Any', protocol: 'Any', hits: 234, status: 'active' },
    { id: 4, name: 'Allow DNS', action: 'allow', source: '192.168.0.0/16', destination: '8.8.8.8, 8.8.4.4', port: '53', protocol: 'UDP', hits: 2341567, status: 'active' },
    { id: 5, name: 'Block Crypto Mining Pools', action: 'block', source: 'Any', destination: 'CRYPTO_POOLS', port: 'Any', protocol: 'Any', hits: 45, status: 'active' },
];

const mockTrafficLogs = [
    { id: 1, timestamp: '2024-02-08T14:25:30Z', action: 'blocked', source_ip: '192.168.1.42', dest_ip: '45.33.32.156', port: 443, protocol: 'TCP', rule: 'Block Known C2 IPs', bytes: 0 },
    { id: 2, timestamp: '2024-02-08T14:25:28Z', action: 'allowed', source_ip: '192.168.1.15', dest_ip: '142.250.80.46', port: 443, protocol: 'TCP', rule: 'Allow HTTPS Outbound', bytes: 15234 },
    { id: 3, timestamp: '2024-02-08T14:25:25Z', action: 'blocked', source_ip: '192.168.1.42', dest_ip: '185.220.101.1', port: 9001, protocol: 'TCP', rule: 'Block TOR Exit Nodes', bytes: 0 },
    { id: 4, timestamp: '2024-02-08T14:25:20Z', action: 'allowed', source_ip: '192.168.1.100', dest_ip: '8.8.8.8', port: 53, protocol: 'UDP', rule: 'Allow DNS', bytes: 128 },
];

export default function FirewallPage() {
    const [activeTab, setActiveTab] = useState('rules');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredRules = mockRules.filter(rule =>
        rule.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const ruleColumns = [
        {
            key: 'action',
            header: '',
            width: '40px',
            render: (val) => val === 'allow'
                ? <CheckCircle size={18} style={{ color: '#00ff88' }} />
                : <XCircle size={18} style={{ color: '#ff3366' }} />
        },
        { key: 'name', header: 'Rule Name', render: (val) => <strong className={styles.ruleName}>{val}</strong> },
        {
            key: 'source',
            header: 'Source',
            render: (val) => <code className={styles.ipCode}>{val}</code>
        },
        {
            key: 'arrow',
            header: '',
            width: '40px',
            render: () => <ArrowRight size={14} style={{ color: '#6b7280' }} />
        },
        {
            key: 'destination',
            header: 'Destination',
            render: (val) => <code className={styles.ipCode}>{val}</code>
        },
        { key: 'port', header: 'Port', width: '80px' },
        { key: 'protocol', header: 'Protocol', width: '80px' },
        {
            key: 'hits',
            header: 'Hits',
            width: '100px',
            render: (val) => <span className={styles.hits}>{val.toLocaleString()}</span>
        },
    ];

    const logColumns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '120px',
            render: (val) => <TimeAgo timestamp={val} />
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
        {
            key: 'source_ip',
            header: 'Source IP',
            render: (val) => <code className={styles.ipCode}>{val}</code>
        },
        {
            key: 'dest_ip',
            header: 'Destination',
            render: (val) => <code className={styles.ipCode}>{val}</code>
        },
        { key: 'port', header: 'Port', width: '80px' },
        { key: 'protocol', header: 'Protocol', width: '80px' },
        { key: 'rule', header: 'Rule', render: (val) => <span className={styles.ruleRef}>{val}</span> },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Firewall Management</h1>
                    <p>Monitor and manage firewall rules and traffic</p>
                </div>
                <button className={styles.addBtn}>
                    <Plus size={18} />
                    Add Rule
                </button>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Shield size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockRules.length}</span>
                        <span className={styles.statLabel}>Active Rules</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockRules.filter(r => r.action === 'allow').length}</span>
                        <span className={styles.statLabel}>Allow Rules</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <XCircle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockRules.filter(r => r.action === 'block').length}</span>
                        <span className={styles.statLabel}>Block Rules</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ffd700' }} />
                    <div>
                        <span className={styles.statValue}>{mockTrafficLogs.filter(l => l.action === 'blocked').length}</span>
                        <span className={styles.statLabel}>Blocked Today</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'rules' ? styles.active : ''}`}
                    onClick={() => setActiveTab('rules')}
                >
                    <Shield size={16} />
                    Rules
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'logs' ? styles.active : ''}`}
                    onClick={() => setActiveTab('logs')}
                >
                    <Clock size={16} />
                    Traffic Logs
                </button>
            </div>

            {/* Search */}
            <div className={styles.searchBar}>
                <Search size={18} />
                <input
                    type="text"
                    placeholder={activeTab === 'rules' ? 'Search rules...' : 'Search logs...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'rules' ? (
                    <DataTable data={filteredRules} columns={ruleColumns} />
                ) : (
                    <DataTable data={mockTrafficLogs} columns={logColumns} />
                )}
            </div>
        </div>
    );
}
