'use client';

/**
 * StatusIndicator Component
 * Shows online/offline/warning status with colored dot
 */

import styles from './StatusIndicator.module.css';

const STATUS_CONFIG = {
    online: { color: '#00ff88', label: 'Online' },
    offline: { color: '#6b7280', label: 'Offline' },
    warning: { color: '#ffd700', label: 'Warning' },
    critical: { color: '#ff3366', label: 'Critical' },
    contained: { color: '#8b5cf6', label: 'Contained' },
    pending: { color: '#ff8c00', label: 'Pending' },
    unknown: { color: '#6b7280', label: 'Unknown' },
};

export default function StatusIndicator({
    status,
    showLabel = true,
    size = 'md',
    animated = true,
}) {
    const normalizedStatus = status?.toLowerCase() || 'unknown';
    const config = STATUS_CONFIG[normalizedStatus] || STATUS_CONFIG.unknown;

    const isActive = normalizedStatus === 'online' || normalizedStatus === 'critical';

    return (
        <span className={`${styles.indicator} ${styles[size]}`}>
            <span
                className={`${styles.dot} ${animated && isActive ? styles.animated : ''}`}
                style={{
                    backgroundColor: config.color,
                    boxShadow: animated && isActive ? `0 0 8px ${config.color}` : 'none',
                }}
            />
            {showLabel && (
                <span className={styles.label} style={{ color: config.color }}>
                    {config.label}
                </span>
            )}
        </span>
    );
}
