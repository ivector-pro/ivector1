'use client';

/**
 * SeverityBadge Component
 * Displays color-coded severity level with optional animation
 */

import styles from './SeverityBadge.module.css';
import { SEVERITY_COLORS } from '@/lib/constants';

export default function SeverityBadge({
    severity,
    size = 'md',
    animated = false,
    showLabel = true,
}) {
    const normalizedSeverity = severity?.toLowerCase() || 'info';
    const color = SEVERITY_COLORS[normalizedSeverity] || SEVERITY_COLORS.info;

    const label = {
        critical: 'Critical',
        high: 'High',
        medium: 'Medium',
        low: 'Low',
        info: 'Info',
    }[normalizedSeverity] || severity;

    return (
        <span
            className={`${styles.badge} ${styles[size]} ${animated && normalizedSeverity === 'critical' ? styles.animated : ''}`}
            style={{
                '--badge-color': color,
                backgroundColor: `${color}20`,
                color: color,
                borderColor: `${color}40`,
            }}
        >
            <span className={styles.dot} style={{ backgroundColor: color }}></span>
            {showLabel && <span className={styles.label}>{label}</span>}
        </span>
    );
}
