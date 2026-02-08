'use client';

/**
 * Tabs Component
 * Tab navigation with animated indicator
 */

import { useState } from 'react';
import styles from './Tabs.module.css';

export default function Tabs({
    tabs = [],
    activeTab,
    onChange,
    variant = 'default',
    fullWidth = false,
}) {
    const [localActive, setLocalActive] = useState(tabs[0]?.id || '');

    const currentActive = activeTab ?? localActive;

    const handleTabClick = (tabId) => {
        setLocalActive(tabId);
        onChange?.(tabId);
    };

    return (
        <div className={`${styles.container} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`${styles.tab} ${currentActive === tab.id ? styles.active : ''}`}
                    onClick={() => handleTabClick(tab.id)}
                    disabled={tab.disabled}
                >
                    {tab.icon && <span className={styles.icon}>{tab.icon}</span>}
                    <span className={styles.label}>{tab.label}</span>
                    {tab.badge && <span className={styles.badge}>{tab.badge}</span>}
                </button>
            ))}
        </div>
    );
}
