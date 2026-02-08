'use client';

/**
 * ToolsShowcase Component
 * Display all 15+ SOC tools with interactive cards
 */

import {
    Monitor,
    Shield,
    Flame,
    AlertTriangle,
    Workflow,
    Globe,
    Mail,
    Network,
    Box,
    Ticket,
    Terminal,
    Users,
    Lock,
    Bug,
    Cloud
} from 'lucide-react';
import styles from './ToolsShowcase.module.css';

const tools = [
    { id: 'siem', name: 'SIEM', icon: Monitor, description: 'Log analysis & correlation', color: '#00d4ff' },
    { id: 'edr', name: 'EDR', icon: Shield, description: 'Endpoint detection & response', color: '#ff3366' },
    { id: 'firewall', name: 'Firewall', icon: Flame, description: 'Network traffic control', color: '#ff8c00' },
    { id: 'ids', name: 'IDS/IPS', icon: AlertTriangle, description: 'Intrusion detection', color: '#ffd700' },
    { id: 'soar', name: 'SOAR', icon: Workflow, description: 'Automated response', color: '#00ff88' },
    { id: 'threat-intel', name: 'Threat Intel', icon: Globe, description: 'IOC lookups & feeds', color: '#8b5cf6' },
    { id: 'email', name: 'Email Security', icon: Mail, description: 'Phishing analysis', color: '#00d4ff' },
    { id: 'network', name: 'Network', icon: Network, description: 'Topology & traffic', color: '#ff3366' },
    { id: 'sandbox', name: 'Sandbox', icon: Box, description: 'Malware analysis', color: '#ff8c00' },
    { id: 'ticketing', name: 'Ticketing', icon: Ticket, description: 'Incident tracking', color: '#ffd700' },
    { id: 'terminal', name: 'Terminal', icon: Terminal, description: 'Remote forensics', color: '#00ff88' },
    { id: 'identity', name: 'IAM/AD', icon: Users, description: 'Identity management', color: '#8b5cf6' },
    { id: 'dlp', name: 'DLP', icon: Lock, description: 'Data loss prevention', color: '#00d4ff' },
    { id: 'vuln', name: 'Vuln Scanner', icon: Bug, description: 'Vulnerability assessment', color: '#ff3366' },
    { id: 'cloud', name: 'Cloud Security', icon: Cloud, description: 'CSPM & cloud logs', color: '#ff8c00' },
];

export default function ToolsShowcase() {
    return (
        <section id="tools" className={styles.section}>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <span className={styles.label}>SOC Arsenal</span>
                    <h2 className={styles.title}>
                        15+ Security Tools at Your Fingertips
                    </h2>
                    <p className={styles.subtitle}>
                        Every tool a real SOC analyst uses, fully simulated with AI-generated realistic data
                    </p>
                </div>

                {/* Tools Grid */}
                <div className={styles.toolsGrid}>
                    {tools.map((tool, index) => (
                        <div
                            key={tool.id}
                            className={styles.toolCard}
                            style={{ '--delay': `${index * 0.05}s`, '--tool-color': tool.color }}
                        >
                            <div className={styles.toolIcon}>
                                <tool.icon size={24} />
                            </div>
                            <div className={styles.toolInfo}>
                                <span className={styles.toolName}>{tool.name}</span>
                                <span className={styles.toolDesc}>{tool.description}</span>
                            </div>
                            <div className={styles.toolGlow} />
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className={styles.bottomCta}>
                    <p>All tools work together seamlessly in realistic incident scenarios</p>
                </div>
            </div>
        </section>
    );
}
