'use client';

/**
 * LoadingSpinner Component
 * Cyber-themed animated loading indicator
 */

import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({
    size = 'md',
    color = 'blue',
    fullScreen = false,
    message = '',
}) {
    const colorMap = {
        blue: '#00d4ff',
        green: '#00ff88',
        purple: '#8b5cf6',
        red: '#ff3366',
        white: '#ffffff',
    };

    const spinnerColor = colorMap[color] || colorMap.blue;

    const spinner = (
        <div className={`${styles.spinner} ${styles[size]}`}>
            <div
                className={styles.ring}
                style={{ borderTopColor: spinnerColor }}
            />
            <div
                className={styles.ringInner}
                style={{ borderTopColor: spinnerColor, opacity: 0.5 }}
            />
        </div>
    );

    if (fullScreen) {
        return (
            <div className={styles.fullScreen}>
                {spinner}
                {message && <p className={styles.message}>{message}</p>}
            </div>
        );
    }

    return (
        <span className={styles.inline}>
            {spinner}
            {message && <span className={styles.inlineMessage}>{message}</span>}
        </span>
    );
}
