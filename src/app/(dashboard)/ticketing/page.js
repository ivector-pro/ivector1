'use client';

/**
 * Ticketing Page
 * Case management and incident ticketing
 */

import { useState } from 'react';
import {
    Ticket,
    Plus,
    Clock,
    AlertTriangle,
    CheckCircle,
    User,
    Calendar,
    MessageSquare,
    Paperclip,
    ChevronRight
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo } from '@/components/shared';
import styles from './ticketing.module.css';

const mockTickets = [
    {
        id: 'INC-2024-001',
        title: 'Suspected Ransomware on WS-NYC-042',
        priority: 'critical',
        status: 'open',
        assignee: 'John Smith',
        created: '2024-02-08T14:20:00Z',
        updated: '2024-02-08T14:25:00Z',
        sla: '2h',
        slaRemaining: '1h 35m',
        description: 'EDR detected ransomware activity on endpoint WS-NYC-042. Immediate investigation required.',
        comments: 3,
        attachments: 2
    },
    {
        id: 'INC-2024-002',
        title: 'Phishing Campaign Targeting Finance',
        priority: 'high',
        status: 'in_progress',
        assignee: 'Jane Doe',
        created: '2024-02-08T13:00:00Z',
        updated: '2024-02-08T14:00:00Z',
        sla: '4h',
        slaRemaining: '2h 00m',
        description: 'Multiple phishing emails detected targeting finance department. 5 users clicked on malicious links.',
        comments: 8,
        attachments: 5
    },
    {
        id: 'INC-2024-003',
        title: 'Unauthorized Access Attempt - SSH',
        priority: 'medium',
        status: 'in_progress',
        assignee: 'Mike Johnson',
        created: '2024-02-08T10:00:00Z',
        updated: '2024-02-08T12:00:00Z',
        sla: '8h',
        slaRemaining: '4h 00m',
        description: 'Multiple failed SSH login attempts from external IP 203.0.113.50.',
        comments: 4,
        attachments: 1
    },
    {
        id: 'INC-2024-004',
        title: 'DLP Alert - Sensitive Data Upload',
        priority: 'high',
        status: 'resolved',
        assignee: 'Sarah Wilson',
        created: '2024-02-07T15:00:00Z',
        updated: '2024-02-08T09:00:00Z',
        sla: '4h',
        slaRemaining: '-',
        description: 'DLP detected upload of sensitive customer data to external file sharing service.',
        comments: 12,
        attachments: 3
    },
    {
        id: 'INC-2024-005',
        title: 'Malware Detection - Chrome Extension',
        priority: 'low',
        status: 'closed',
        assignee: 'John Smith',
        created: '2024-02-06T09:00:00Z',
        updated: '2024-02-06T14:00:00Z',
        sla: '24h',
        slaRemaining: '-',
        description: 'Potentially unwanted Chrome extension detected on multiple endpoints.',
        comments: 6,
        attachments: 0
    },
];

const statusColors = {
    open: '#ff3366',
    in_progress: '#00d4ff',
    resolved: '#00ff88',
    closed: '#6b7280',
};

const statusLabels = {
    open: 'Open',
    in_progress: 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',
};

export default function TicketingPage() {
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredTickets = mockTickets.filter(t =>
        filterStatus === 'all' || t.status === filterStatus
    );

    const columns = [
        {
            key: 'id',
            header: 'ID',
            width: '120px',
            render: (val) => <code className={styles.ticketId}>{val}</code>
        },
        {
            key: 'priority',
            header: 'Priority',
            width: '100px',
            render: (val) => <SeverityBadge severity={val} />
        },
        { key: 'title', header: 'Title', render: (val) => <span className={styles.ticketTitle}>{val}</span> },
        {
            key: 'status',
            header: 'Status',
            width: '110px',
            render: (val) => (
                <span className={styles.statusBadge} style={{ color: statusColors[val], borderColor: statusColors[val] }}>
                    {statusLabels[val]}
                </span>
            )
        },
        {
            key: 'assignee',
            header: 'Assignee',
            width: '130px',
            render: (val) => (
                <span className={styles.assignee}>
                    <User size={14} />
                    {val}
                </span>
            )
        },
        {
            key: 'slaRemaining',
            header: 'SLA',
            width: '100px',
            render: (val, row) => (
                <span className={`${styles.sla} ${row.status === 'open' ? styles.slaCritical : ''}`}>
                    <Clock size={14} />
                    {val}
                </span>
            )
        },
        {
            key: 'updated',
            header: 'Updated',
            width: '100px',
            render: (val) => <TimeAgo timestamp={val} />
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Ticketing</h1>
                    <p>Case management and incident tracking</p>
                </div>
                <button className={styles.createBtn}>
                    <Plus size={18} />
                    New Ticket
                </button>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Ticket size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockTickets.filter(t => t.status === 'open').length}</span>
                        <span className={styles.statLabel}>Open</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <Clock size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockTickets.filter(t => t.status === 'in_progress').length}</span>
                        <span className={styles.statLabel}>In Progress</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockTickets.filter(t => t.status === 'resolved').length}</span>
                        <span className={styles.statLabel}>Resolved</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ffd700' }} />
                    <div>
                        <span className={styles.statValue}>{mockTickets.filter(t => t.priority === 'critical').length}</span>
                        <span className={styles.statLabel}>Critical</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <button
                    className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
                    onClick={() => setFilterStatus('all')}
                >
                    All
                </button>
                <button
                    className={`${styles.filterBtn} ${filterStatus === 'open' ? styles.active : ''}`}
                    onClick={() => setFilterStatus('open')}
                >
                    Open
                </button>
                <button
                    className={`${styles.filterBtn} ${filterStatus === 'in_progress' ? styles.active : ''}`}
                    onClick={() => setFilterStatus('in_progress')}
                >
                    In Progress
                </button>
                <button
                    className={`${styles.filterBtn} ${filterStatus === 'resolved' ? styles.active : ''}`}
                    onClick={() => setFilterStatus('resolved')}
                >
                    Resolved
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={filteredTickets}
                    columns={columns}
                    onRowClick={setSelectedTicket}
                />
            </div>

            {/* Ticket Detail Modal */}
            <Modal
                isOpen={!!selectedTicket}
                onClose={() => setSelectedTicket(null)}
                title={selectedTicket?.id || 'Ticket Details'}
                size="lg"
            >
                {selectedTicket && (
                    <div className={styles.ticketDetail}>
                        <div className={styles.ticketHeader}>
                            <SeverityBadge severity={selectedTicket.priority} />
                            <span
                                className={styles.statusBadge}
                                style={{ color: statusColors[selectedTicket.status], borderColor: statusColors[selectedTicket.status] }}
                            >
                                {statusLabels[selectedTicket.status]}
                            </span>
                        </div>

                        <h3 className={styles.detailTitle}>{selectedTicket.title}</h3>

                        <div className={styles.detailMeta}>
                            <div className={styles.metaItem}>
                                <User size={16} />
                                <span>Assigned to: <strong>{selectedTicket.assignee}</strong></span>
                            </div>
                            <div className={styles.metaItem}>
                                <Calendar size={16} />
                                <span>Created: <TimeAgo timestamp={selectedTicket.created} /></span>
                            </div>
                            <div className={styles.metaItem}>
                                <Clock size={16} />
                                <span>SLA: <strong>{selectedTicket.sla}</strong> (Remaining: {selectedTicket.slaRemaining})</span>
                            </div>
                        </div>

                        <div className={styles.descriptionSection}>
                            <h4>Description</h4>
                            <p>{selectedTicket.description}</p>
                        </div>

                        <div className={styles.activitySection}>
                            <div className={styles.activityItem}>
                                <MessageSquare size={16} />
                                <span>{selectedTicket.comments} comments</span>
                            </div>
                            <div className={styles.activityItem}>
                                <Paperclip size={16} />
                                <span>{selectedTicket.attachments} attachments</span>
                            </div>
                        </div>

                        <div className={styles.ticketActions}>
                            {selectedTicket.status === 'open' && (
                                <button className={styles.primaryBtn}>Start Working</button>
                            )}
                            {selectedTicket.status === 'in_progress' && (
                                <button className={styles.primaryBtn}>Mark Resolved</button>
                            )}
                            <button className={styles.secondaryBtn}>Add Comment</button>
                            <button className={styles.secondaryBtn}>Attach File</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
