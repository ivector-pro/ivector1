'use client';

/**
 * Command Center (Dashboard) Page
 * Main SOC analyst dashboard with key metrics and recent activity
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    AlertTriangle,
    Shield,
    Activity,
    Target,
    TrendingUp,
    Clock,
    ChevronRight,
    Zap,
    Monitor,
    Play
} from 'lucide-react';
import styles from './command-center.module.css';

// Mock data - will be connected to stores and API
const mockStats = [
    { label: 'Active Alerts', value: 12, change: '+3', icon: AlertTriangle, color: '#ff3366' },
    { label: 'Threats Contained', value: 47, change: '+8', icon: Shield, color: '#00ff88' },
    { label: 'Avg Response Time', value: '4.2m', change: '-0.5m', icon: Clock, color: '#00d4ff' },
    { label: 'Score Today', value: '92%', change: '+5%', icon: TrendingUp, color: '#8b5cf6' },
];

const mockRecentAlerts = [
    { id: 1, title: 'Ransomware Detected on WS-NYC-042', severity: 'critical', time: '2 min ago', mitre: 'T1486' },
    { id: 2, title: 'Suspicious PowerShell Execution', severity: 'high', time: '5 min ago', mitre: 'T1059.001' },
    { id: 3, title: 'Multiple Failed Login Attempts', severity: 'medium', time: '12 min ago', mitre: 'T1110' },
    { id: 4, title: 'Unusual DNS Query Patterns', severity: 'low', time: '24 min ago', mitre: 'T1071.004' },
];

const mockQuickActions = [
    { label: 'Start New Scenario', icon: Play, href: '/scenarios', color: '#00d4ff' },
    { label: 'View SIEM Logs', icon: Monitor, href: '/siem', color: '#8b5cf6' },
    { label: 'Check Threat Intel', icon: Target, href: '/threat-intel', color: '#00ff88' },
    { label: 'Run SOAR Playbook', icon: Zap, href: '/soar', color: '#ff8c00' },
];

export default function CommandCenterPage() {
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good morning');
        else if (hour < 18) setGreeting('Good afternoon');
        else setGreeting('Good evening');
    }, []);

    const getSeverityClass = (severity) => {
        const classes = {
            critical: styles.critical,
            high: styles.high,
            medium: styles.medium,
            low: styles.low,
        };
        return classes[severity] || '';
    };

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>{greeting}, Analyst</h1>
                    <p>Here's your SOC overview for today</p>
                </div>
                <Link href="/scenarios" className={styles.startBtn}>
                    <Play size={18} />
                    Start Training
                </Link>
            </header>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                {mockStats.map((stat, index) => (
                    <div key={index} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ color: stat.color, background: `${stat.color}15` }}>
                            <stat.icon size={20} />
                        </div>
                        <div className={styles.statInfo}>
                            <span className={styles.statValue}>{stat.value}</span>
                            <span className={styles.statLabel}>{stat.label}</span>
                        </div>
                        <span className={styles.statChange} style={{ color: stat.change.startsWith('-') ? '#00ff88' : '#ff3366' }}>
                            {stat.change}
                        </span>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className={styles.contentGrid}>
                {/* Recent Alerts */}
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>
                            <AlertTriangle size={18} />
                            Recent Alerts
                        </h2>
                        <Link href="/siem" className={styles.viewAll}>
                            View All
                            <ChevronRight size={16} />
                        </Link>
                    </div>
                    <div className={styles.alertList}>
                        {mockRecentAlerts.map(alert => (
                            <div key={alert.id} className={styles.alertItem}>
                                <span className={`${styles.severityDot} ${getSeverityClass(alert.severity)}`} />
                                <div className={styles.alertInfo}>
                                    <span className={styles.alertTitle}>{alert.title}</span>
                                    <div className={styles.alertMeta}>
                                        <span className={styles.alertTime}>{alert.time}</span>
                                        <span className={styles.mitreTag}>{alert.mitre}</span>
                                    </div>
                                </div>
                                <ChevronRight size={16} className={styles.alertArrow} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Quick Actions */}
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>
                            <Zap size={18} />
                            Quick Actions
                        </h2>
                    </div>
                    <div className={styles.quickActions}>
                        {mockQuickActions.map((action, index) => (
                            <Link key={index} href={action.href} className={styles.actionCard}>
                                <div className={styles.actionIcon} style={{ color: action.color, background: `${action.color}15` }}>
                                    <action.icon size={20} />
                                </div>
                                <span>{action.label}</span>
                                <ChevronRight size={16} />
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Activity Feed */}
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>
                            <Activity size={18} />
                            Your Activity
                        </h2>
                    </div>
                    <div className={styles.activityFeed}>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot} />
                            <div className={styles.activityContent}>
                                <p>Completed <strong>"Phishing Campaign Investigation"</strong> scenario</p>
                                <span>Score: 95% • 2 hours ago</span>
                            </div>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot} />
                            <div className={styles.activityContent}>
                                <p>Started training on <strong>EDR Analysis</strong></p>
                                <span>3 hours ago</span>
                            </div>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot} />
                            <div className={styles.activityContent}>
                                <p>Earned badge: <strong>SIEM Expert</strong></p>
                                <span>Yesterday</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
