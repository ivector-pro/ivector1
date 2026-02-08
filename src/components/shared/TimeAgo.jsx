'use client';

/**
 * TimeAgo Component
 * Displays relative time with hover tooltip for exact time
 */

import { useState, useEffect } from 'react';
import { formatTimeAgo } from '@/lib/utils';
import styles from './TimeAgo.module.css';

export default function TimeAgo({
    date,
    live = true,
    updateInterval = 60000,
}) {
    const [relativeTime, setRelativeTime] = useState('');

    useEffect(() => {
        const update = () => {
            if (date) {
                setRelativeTime(formatTimeAgo(date));
            }
        };

        update();

        if (live) {
            const interval = setInterval(update, updateInterval);
            return () => clearInterval(interval);
        }
    }, [date, live, updateInterval]);

    if (!date) return null;

    const dateObj = new Date(date);
    const fullDate = dateObj.toLocaleString();

    return (
        <span className={styles.timeAgo} title={fullDate}>
            {relativeTime}
        </span>
    );
}
