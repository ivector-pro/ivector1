'use client';

/**
 * IAM/Active Directory Page
 * Identity and access management
 */

import { useState } from 'react';
import {
    Users,
    Shield,
    Key,
    AlertTriangle,
    CheckCircle,
    Clock,
    Search,
    User,
    MapPin,
    LogIn,
    LogOut
} from 'lucide-react';
import { DataTable, Modal, TimeAgo } from '@/components/shared';
import styles from './iam.module.css';

const mockUsers = [
    { id: 1, username: 'jsmith', displayName: 'John Smith', email: 'jsmith@company.com', department: 'IT', status: 'active', mfa: true, lastLogin: '2024-02-08T14:20:00Z', riskScore: 15 },
    { id: 2, username: 'jdoe', displayName: 'Jane Doe', email: 'jdoe@company.com', department: 'Finance', status: 'active', mfa: true, lastLogin: '2024-02-08T13:45:00Z', riskScore: 25 },
    { id: 3, username: 'mwilson', displayName: 'Mike Wilson', email: 'mwilson@company.com', department: 'HR', status: 'active', mfa: false, lastLogin: '2024-02-08T10:00:00Z', riskScore: 45 },
    { id: 4, username: 'sconnor', displayName: 'Sarah Connor', email: 'sconnor@company.com', department: 'Engineering', status: 'locked', mfa: true, lastLogin: '2024-02-07T18:00:00Z', riskScore: 85 },
    { id: 5, username: 'admin', displayName: 'System Admin', email: 'admin@company.com', department: 'IT', status: 'active', mfa: true, lastLogin: '2024-02-08T14:25:00Z', riskScore: 10 },
];

const mockAuthLogs = [
    { id: 1, timestamp: '2024-02-08T14:25:00Z', user: 'sconnor', event: 'Failed Login', location: 'Russia', ip: '185.220.101.1', device: 'Unknown', status: 'failed' },
    { id: 2, timestamp: '2024-02-08T14:24:00Z', user: 'sconnor', event: 'Failed Login', location: 'Russia', ip: '185.220.101.1', device: 'Unknown', status: 'failed' },
    { id: 3, timestamp: '2024-02-08T14:23:00Z', user: 'sconnor', event: 'Failed Login', location: 'Russia', ip: '185.220.101.1', device: 'Unknown', status: 'failed' },
    { id: 4, timestamp: '2024-02-08T14:20:00Z', user: 'jsmith', event: 'Login Success', location: 'New York, US', ip: '192.168.1.50', device: 'Windows 11', status: 'success' },
    { id: 5, timestamp: '2024-02-08T13:45:00Z', user: 'jdoe', event: 'Login Success', location: 'New York, US', ip: '192.168.1.55', device: 'MacBook Pro', status: 'success' },
];

export default function IAMPage() {
    const [activeTab, setActiveTab] = useState('users');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);

    const filteredUsers = mockUsers.filter(u =>
        u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.username.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const userColumns = [
        {
            key: 'displayName',
            header: 'User',
            render: (val, row) => (
                <div className={styles.userCell}>
                    <div className={styles.avatar}>{val.charAt(0)}</div>
                    <div>
                        <strong>{val}</strong>
                        <span className={styles.username}>@{row.username}</span>
                    </div>
                </div>
            )
        },
        { key: 'department', header: 'Department', width: '120px' },
        {
            key: 'status',
            header: 'Status',
            width: '100px',
            render: (val) => (
                <span className={`${styles.statusBadge} ${styles[val]}`}>
                    {val}
                </span>
            )
        },
        {
            key: 'mfa',
            header: 'MFA',
            width: '80px',
            render: (val) => val
                ? <CheckCircle size={16} style={{ color: '#00ff88' }} />
                : <AlertTriangle size={16} style={{ color: '#ffd700' }} />
        },
        {
            key: 'riskScore',
            header: 'Risk',
            width: '100px',
            render: (val) => (
                <div className={styles.riskBar}>
                    <div
                        className={styles.riskFill}
                        style={{
                            width: `${val}%`,
                            background: val < 30 ? '#00ff88' : val < 60 ? '#ffd700' : '#ff3366'
                        }}
                    />
                    <span>{val}</span>
                </div>
            )
        },
        {
            key: 'lastLogin',
            header: 'Last Login',
            width: '110px',
            render: (val) => <TimeAgo timestamp={val} />
        },
    ];

    const logColumns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '110px',
            render: (val) => <TimeAgo timestamp={val} />
        },
        { key: 'user', header: 'User', width: '100px', render: (val) => <code>@{val}</code> },
        { key: 'event', header: 'Event', render: (val) => <span className={styles.event}>{val}</span> },
        {
            key: 'location',
            header: 'Location',
            width: '140px',
            render: (val) => (
                <span className={styles.location}>
                    <MapPin size={14} />
                    {val}
                </span>
            )
        },
        { key: 'ip', header: 'IP', width: '120px', render: (val) => <code className={styles.ip}>{val}</code> },
        {
            key: 'status',
            header: '',
            width: '80px',
            render: (val) => val === 'success'
                ? <LogIn size={16} style={{ color: '#00ff88' }} />
                : <LogOut size={16} style={{ color: '#ff3366' }} />
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>IAM / Active Directory</h1>
                    <p>Identity and access management</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Users size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockUsers.length}</span>
                        <span className={styles.statLabel}>Total Users</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockUsers.filter(u => u.status === 'active').length}</span>
                        <span className={styles.statLabel}>Active</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Shield size={24} style={{ color: '#8b5cf6' }} />
                    <div>
                        <span className={styles.statValue}>{mockUsers.filter(u => u.mfa).length}</span>
                        <span className={styles.statLabel}>MFA Enabled</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockUsers.filter(u => u.riskScore > 50).length}</span>
                        <span className={styles.statLabel}>High Risk</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'users' ? styles.active : ''}`}
                    onClick={() => setActiveTab('users')}
                >
                    <Users size={16} />
                    Users
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'logs' ? styles.active : ''}`}
                    onClick={() => setActiveTab('logs')}
                >
                    <Clock size={16} />
                    Auth Logs
                </button>
            </div>

            {/* Search */}
            <div className={styles.searchBar}>
                <Search size={18} />
                <input
                    type="text"
                    placeholder={activeTab === 'users' ? 'Search users...' : 'Search logs...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                {activeTab === 'users' ? (
                    <DataTable
                        data={filteredUsers}
                        columns={userColumns}
                        onRowClick={setSelectedUser}
                    />
                ) : (
                    <DataTable
                        data={mockAuthLogs}
                        columns={logColumns}
                    />
                )}
            </div>

            {/* User Detail Modal */}
            <Modal
                isOpen={!!selectedUser}
                onClose={() => setSelectedUser(null)}
                title="User Details"
                size="md"
            >
                {selectedUser && (
                    <div className={styles.userDetail}>
                        <div className={styles.profileHeader}>
                            <div className={styles.avatarLarge}>{selectedUser.displayName.charAt(0)}</div>
                            <div>
                                <h3>{selectedUser.displayName}</h3>
                                <span>@{selectedUser.username}</span>
                            </div>
                        </div>

                        <div className={styles.detailGrid}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Email</span>
                                <span>{selectedUser.email}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Department</span>
                                <span>{selectedUser.department}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Status</span>
                                <span className={`${styles.statusBadge} ${styles[selectedUser.status]}`}>{selectedUser.status}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>MFA</span>
                                <span>{selectedUser.mfa ? 'Enabled' : 'Disabled'}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Risk Score</span>
                                <span>{selectedUser.riskScore}/100</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Last Login</span>
                                <TimeAgo timestamp={selectedUser.lastLogin} />
                            </div>
                        </div>

                        <div className={styles.userActions}>
                            <button className={styles.actionBtn}>Reset Password</button>
                            <button className={styles.actionBtn}>Disable Account</button>
                            <button className={styles.actionBtn}>View Full History</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
