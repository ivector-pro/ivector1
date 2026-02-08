'use client';

/**
 * SOC Layout Component
 * Main layout wrapper for all dashboard pages
 */

import { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import styles from './SOCLayout.module.css';

export default function SOCLayout({ children }) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className={`${styles.layout} ${sidebarCollapsed ? styles.collapsed : ''}`}>
            <Sidebar
                isCollapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            <TopBar onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
