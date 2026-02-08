'use client';

/**
 * TopBar Component
 * Top navigation with alerts, search, and user menu
 */

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Search,
    Bell,
    User,
    Settings,
    LogOut,
    ChevronDown,
    AlertTriangle,
    Shield,
    Activity,
    Menu
} from 'lucide-react';
import api from '@/lib/api';
import styles from './TopBar.module.css';

export default function TopBar({ onMenuToggle }) {
    const router = useRouter();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const userMenuRef = useRef(null);
    const notifRef = useRef(null);

    // Mock data - will be replaced with real data from stores
    const mockAlerts = [
        { id: 1, type: 'critical', title: 'Ransomware Detected', time: '2m ago', icon: Shield },
        { id: 2, type: 'high', title: 'Suspicious Login Attempt', time: '5m ago', icon: AlertTriangle },
        { id: 3, type: 'medium', title: 'Unusual Network Traffic', time: '12m ago', icon: Activity },
    ];

    const mockUser = {
        name: 'John Smith',
        email: 'john@company.com',
        role: 'SOC Analyst',
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setShowUserMenu(false);
            }
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        api.logout();
        router.push('/login');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // TODO: Implement global search
            console.log('Searching:', searchQuery);
        }
    };

    return (
        <header className={styles.topbar}>
            {/* Mobile Menu Toggle */}
            <button className={styles.menuToggle} onClick={onMenuToggle}>
                <Menu size={24} />
            </button>

            {/* Search */}
            <form className={styles.searchForm} onSubmit={handleSearch}>
                <Search size={18} className={styles.searchIcon} />
                <input
                    type="text"
                    placeholder="Search alerts, logs, IOCs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                />
                <span className={styles.searchHint}>⌘K</span>
            </form>

            {/* Right Section */}
            <div className={styles.rightSection}>
                {/* Alert Ticker */}
                <div className={styles.alertTicker}>
                    <span className={styles.tickerDot} />
                    <span className={styles.tickerText}>3 Active Alerts</span>
                </div>

                {/* Notifications */}
                <div className={styles.dropdownWrapper} ref={notifRef}>
                    <button
                        className={styles.iconButton}
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <Bell size={20} />
                        <span className={styles.badge}>3</span>
                    </button>

                    {showNotifications && (
                        <div className={styles.dropdown}>
                            <div className={styles.dropdownHeader}>
                                <span>Notifications</span>
                                <Link href="/notifications">View all</Link>
                            </div>
                            <div className={styles.dropdownList}>
                                {mockAlerts.map(alert => (
                                    <div key={alert.id} className={`${styles.notifItem} ${styles[alert.type]}`}>
                                        <div className={styles.notifIcon}>
                                            <alert.icon size={16} />
                                        </div>
                                        <div className={styles.notifContent}>
                                            <span className={styles.notifTitle}>{alert.title}</span>
                                            <span className={styles.notifTime}>{alert.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* User Menu */}
                <div className={styles.dropdownWrapper} ref={userMenuRef}>
                    <button
                        className={styles.userButton}
                        onClick={() => setShowUserMenu(!showUserMenu)}
                    >
                        <div className={styles.avatar}>
                            <User size={18} />
                        </div>
                        <div className={styles.userInfo}>
                            <span className={styles.userName}>{mockUser.name}</span>
                            <span className={styles.userRole}>{mockUser.role}</span>
                        </div>
                        <ChevronDown size={16} className={styles.chevron} />
                    </button>

                    {showUserMenu && (
                        <div className={styles.dropdown}>
                            <div className={styles.userHeader}>
                                <div className={styles.avatar}>
                                    <User size={20} />
                                </div>
                                <div>
                                    <span className={styles.userName}>{mockUser.name}</span>
                                    <span className={styles.userEmail}>{mockUser.email}</span>
                                </div>
                            </div>
                            <div className={styles.dropdownDivider} />
                            <Link href="/settings" className={styles.dropdownItem}>
                                <Settings size={16} />
                                <span>Settings</span>
                            </Link>
                            <button className={styles.dropdownItem} onClick={handleLogout}>
                                <LogOut size={16} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
