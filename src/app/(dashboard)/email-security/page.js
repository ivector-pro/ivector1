'use client';

/**
 * Email Security Page
 * Email threat analysis and header investigation
 */

import { useState } from 'react';
import {
    Mail,
    AlertTriangle,
    Shield,
    Search,
    Eye,
    FileText,
    Link2,
    Clock,
    User,
    Server,
    ChevronDown,
    CheckCircle,
    XCircle
} from 'lucide-react';
import { DataTable, SeverityBadge, Modal, TimeAgo, JsonViewer } from '@/components/shared';
import styles from './email.module.css';

const mockEmails = [
    {
        id: 1,
        timestamp: '2024-02-08T14:20:00Z',
        subject: 'Urgent: Invoice Q4_2024.pdf',
        from: 'accounting@evil-domain.xyz',
        to: 'cfo@company.com',
        verdict: 'malicious',
        threats: ['Phishing', 'Malware Attachment'],
        attachments: ['Invoice_Q4_2024.pdf.exe'],
        links: 2
    },
    {
        id: 2,
        timestamp: '2024-02-08T14:15:00Z',
        subject: 'Password Reset Required',
        from: 'security@microsoft-verify.net',
        to: 'admin@company.com',
        verdict: 'phishing',
        threats: ['Credential Harvesting'],
        attachments: [],
        links: 3
    },
    {
        id: 3,
        timestamp: '2024-02-08T14:10:00Z',
        subject: 'Meeting Notes - Project Update',
        from: 'jsmith@company.com',
        to: 'team@company.com',
        verdict: 'clean',
        threats: [],
        attachments: ['notes.docx'],
        links: 0
    },
    {
        id: 4,
        timestamp: '2024-02-08T14:05:00Z',
        subject: 'Your Package Delivery Update',
        from: 'tracking@fedex-delivery.xyz',
        to: 'employee@company.com',
        verdict: 'suspicious',
        threats: ['Suspicious Link'],
        attachments: [],
        links: 1
    },
];

const mockHeaders = `Received: from mail-evil.xyz (45.33.32.156) by mx.company.com
        with ESMTPS id abc123; Thu, 8 Feb 2024 14:20:00 -0500
Received-SPF: fail (evil-domain.xyz: domain does not designate 45.33.32.156 as permitted sender)
Authentication-Results: mx.company.com; dkim=fail; spf=fail; dmarc=fail
From: "Accounting Department" <accounting@evil-domain.xyz>
Reply-To: attacker@gmail.com
To: cfo@company.com
Subject: Urgent: Invoice Q4_2024.pdf
Date: Thu, 8 Feb 2024 14:20:00 -0500
X-Mailer: Microsoft Outlook Express 6.00
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="----=_NextPart_000"`;

const verdictColors = {
    malicious: '#ff3366',
    phishing: '#ff8c00',
    suspicious: '#ffd700',
    clean: '#00ff88',
};

export default function EmailSecurityPage() {
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('overview');

    const filteredEmails = mockEmails.filter(email =>
        email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.from.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const columns = [
        {
            key: 'timestamp',
            header: 'Time',
            width: '100px',
            render: (val) => <TimeAgo timestamp={val} />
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
            key: 'from',
            header: 'From',
            width: '200px',
            render: (val) => <span className={styles.emailAddr}>{val}</span>
        },
        { key: 'subject', header: 'Subject', render: (val) => <span className={styles.subject}>{val}</span> },
        {
            key: 'threats',
            header: 'Threats',
            width: '180px',
            render: (val) => val.length > 0 ? (
                <div className={styles.threatTags}>
                    {val.slice(0, 2).map((t, i) => (
                        <span key={i} className={styles.threatTag}>{t}</span>
                    ))}
                </div>
            ) : <span className={styles.noThreats}>None</span>
        },
        {
            key: 'attachments',
            header: 'Files',
            width: '60px',
            render: (val) => val.length > 0 ? (
                <span className={styles.attachmentCount}><FileText size={14} />{val.length}</span>
            ) : '-'
        },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Email Security</h1>
                    <p>Email threat analysis and investigation</p>
                </div>
            </header>

            {/* Stats */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <Mail size={24} style={{ color: '#00d4ff' }} />
                    <div>
                        <span className={styles.statValue}>{mockEmails.length}</span>
                        <span className={styles.statLabel}>Emails Analyzed</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <XCircle size={24} style={{ color: '#ff3366' }} />
                    <div>
                        <span className={styles.statValue}>{mockEmails.filter(e => e.verdict === 'malicious').length}</span>
                        <span className={styles.statLabel}>Malicious</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <AlertTriangle size={24} style={{ color: '#ff8c00' }} />
                    <div>
                        <span className={styles.statValue}>{mockEmails.filter(e => e.verdict === 'phishing').length}</span>
                        <span className={styles.statLabel}>Phishing</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <CheckCircle size={24} style={{ color: '#00ff88' }} />
                    <div>
                        <span className={styles.statValue}>{mockEmails.filter(e => e.verdict === 'clean').length}</span>
                        <span className={styles.statLabel}>Clean</span>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className={styles.searchBar}>
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search emails by subject or sender..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className={styles.tableContainer}>
                <DataTable
                    data={filteredEmails}
                    columns={columns}
                    onRowClick={setSelectedEmail}
                />
            </div>

            {/* Email Detail Modal */}
            <Modal
                isOpen={!!selectedEmail}
                onClose={() => setSelectedEmail(null)}
                title="Email Analysis"
                size="xl"
            >
                {selectedEmail && (
                    <div className={styles.emailDetail}>
                        {/* Tabs */}
                        <div className={styles.detailTabs}>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'overview' ? styles.active : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                Overview
                            </button>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'headers' ? styles.active : ''}`}
                                onClick={() => setActiveTab('headers')}
                            >
                                Headers
                            </button>
                            <button
                                className={`${styles.detailTab} ${activeTab === 'analysis' ? styles.active : ''}`}
                                onClick={() => setActiveTab('analysis')}
                            >
                                Analysis
                            </button>
                        </div>

                        {activeTab === 'overview' && (
                            <div className={styles.overviewTab}>
                                <div className={styles.verdictHeader}>
                                    <span
                                        className={styles.verdictLarge}
                                        style={{ color: verdictColors[selectedEmail.verdict], borderColor: verdictColors[selectedEmail.verdict] }}
                                    >
                                        {selectedEmail.verdict === 'malicious' && <XCircle size={20} />}
                                        {selectedEmail.verdict === 'clean' && <CheckCircle size={20} />}
                                        {selectedEmail.verdict === 'phishing' && <AlertTriangle size={20} />}
                                        {selectedEmail.verdict}
                                    </span>
                                </div>

                                <div className={styles.emailMeta}>
                                    <div className={styles.metaItem}>
                                        <User size={16} />
                                        <span className={styles.metaLabel}>From:</span>
                                        <span className={styles.metaValue}>{selectedEmail.from}</span>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <Mail size={16} />
                                        <span className={styles.metaLabel}>To:</span>
                                        <span className={styles.metaValue}>{selectedEmail.to}</span>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <FileText size={16} />
                                        <span className={styles.metaLabel}>Subject:</span>
                                        <span className={styles.metaValue}>{selectedEmail.subject}</span>
                                    </div>
                                </div>

                                {selectedEmail.threats.length > 0 && (
                                    <div className={styles.threatsSection}>
                                        <h4>Detected Threats</h4>
                                        <div className={styles.threatList}>
                                            {selectedEmail.threats.map((threat, i) => (
                                                <div key={i} className={styles.threatItem}>
                                                    <AlertTriangle size={14} />
                                                    {threat}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {selectedEmail.attachments.length > 0 && (
                                    <div className={styles.attachmentsSection}>
                                        <h4>Attachments</h4>
                                        {selectedEmail.attachments.map((att, i) => (
                                            <div key={i} className={styles.attachmentItem}>
                                                <FileText size={14} />
                                                <span>{att}</span>
                                                {att.includes('.exe') && <span className={styles.dangerTag}>Executable</span>}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'headers' && (
                            <div className={styles.headersTab}>
                                <div className={styles.headerIndicators}>
                                    <div className={styles.indicator + ' ' + styles.fail}>
                                        <XCircle size={14} />
                                        SPF: FAIL
                                    </div>
                                    <div className={styles.indicator + ' ' + styles.fail}>
                                        <XCircle size={14} />
                                        DKIM: FAIL
                                    </div>
                                    <div className={styles.indicator + ' ' + styles.fail}>
                                        <XCircle size={14} />
                                        DMARC: FAIL
                                    </div>
                                </div>
                                <pre className={styles.headerBlock}>{mockHeaders}</pre>
                            </div>
                        )}

                        {activeTab === 'analysis' && (
                            <div className={styles.analysisTab}>
                                <JsonViewer data={selectedEmail} />
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
