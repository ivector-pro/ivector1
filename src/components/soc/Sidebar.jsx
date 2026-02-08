'use client';

/**
 * Sidebar Component
 * Main navigation for SOC dashboard
 */

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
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
    Cloud,
    GraduationCap,
    Trophy,
    ChevronLeft,
    ChevronRight,
    Settings,
    HelpCircle
} from 'lucide-react';
import styles from './Sidebar.module.css';

const mainNavItems = [
    { id: 'command-center', path: '/command-center', label: 'Command Center', icon: LayoutDashboard, category: 'main' },
];

const socToolItems = [
    { id: 'siem', path: '/siem', label: 'SIEM', icon: Monitor },
    { id: 'edr', path: '/edr', label: 'EDR', icon: Shield },
    { id: 'firewall', path: '/firewall', label: 'Firewall', icon: Flame },
    { id: 'ids', path: '/ids-ips', label: 'IDS/IPS', icon: AlertTriangle },
    { id: 'soar', path: '/soar', label: 'SOAR', icon: Workflow },
    { id: 'threat-intel', path: '/threat-intel', label: 'Threat Intel', icon: Globe },
    { id: 'email', path: '/email-security', label: 'Email Security', icon: Mail },
    { id: 'network', path: '/network', label: 'Network', icon: Network },
    { id: 'sandbox', path: '/sandbox', label: 'Sandbox', icon: Box },
    { id: 'ticketing', path: '/ticketing', label: 'Ticketing', icon: Ticket },
    { id: 'terminal', path: '/terminal', label: 'Terminal', icon: Terminal },
    { id: 'identity', path: '/iam', label: 'IAM/AD', icon: Users },
    { id: 'dlp', path: '/dlp', label: 'DLP', icon: Lock },
    { id: 'vuln', path: '/vulnerabilities', label: 'Vuln Scanner', icon: Bug },
    { id: 'cloud', path: '/cloud-security', label: 'Cloud Security', icon: Cloud },
];

const trainingItems = [
    { id: 'scenarios', path: '/scenarios', label: 'Scenarios', icon: GraduationCap },
    { id: 'leaderboard', path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];

export default function Sidebar({ isCollapsed, onToggle }) {
    const pathname = usePathname();

    const isActive = (path) => pathname === path || pathname.startsWith(path + '/');

    const NavItem = ({ item }) => (
        <Link
            href={item.path}
            className={`${styles.navItem} ${isActive(item.path) ? styles.active : ''}`}
            title={isCollapsed ? item.label : undefined}
        >
            <item.icon size={20} />
            {!isCollapsed && <span>{item.label}</span>}
            {isActive(item.path) && <div className={styles.activeIndicator} />}
        </Link>
    );

    return (
        <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
            {/* Logo */}
            <div className={styles.logoSection}>
                <Link href="/" className={styles.logo}>
                    <Shield size={28} className={styles.logoIcon} />
                    {!isCollapsed && (
                        <span className={styles.logoText}>
                            <span className={styles.logoI}>I</span>
                            <span className={styles.logoDash}>-</span>
                            <span className={styles.logoVector}>VECTOR</span>
                        </span>
                    )}
                </Link>
            </div>

            {/* Main Nav */}
            <nav className={styles.nav}>
                <div className={styles.navSection}>
                    {mainNavItems.map(item => (
                        <NavItem key={item.id} item={item} />
                    ))}
                </div>

                {/* SOC Tools */}
                <div className={styles.navSection}>
                    {!isCollapsed && <span className={styles.sectionLabel}>SOC Tools</span>}
                    <div className={styles.navItems}>
                        {socToolItems.map(item => (
                            <NavItem key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                {/* Training */}
                <div className={styles.navSection}>
                    {!isCollapsed && <span className={styles.sectionLabel}>Training</span>}
                    <div className={styles.navItems}>
                        {trainingItems.map(item => (
                            <NavItem key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            </nav>

            {/* Footer */}
            <div className={styles.sidebarFooter}>
                <Link
                    href="/settings"
                    className={`${styles.navItem} ${isActive('/settings') ? styles.active : ''}`}
                    title={isCollapsed ? 'Settings' : undefined}
                >
                    <Settings size={20} />
                    {!isCollapsed && <span>Settings</span>}
                </Link>
                <Link
                    href="/help"
                    className={`${styles.navItem} ${isActive('/help') ? styles.active : ''}`}
                    title={isCollapsed ? 'Help' : undefined}
                >
                    <HelpCircle size={20} />
                    {!isCollapsed && <span>Help</span>}
                </Link>

                {/* Collapse Toggle */}
                <button className={styles.collapseBtn} onClick={onToggle}>
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>
        </aside>
    );
}
