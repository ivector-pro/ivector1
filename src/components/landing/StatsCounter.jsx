'use client';

/**
 * StatsCounter Component
 * Animated statistics with counting effect
 */

import { useEffect, useRef, useState } from 'react';
import styles from './StatsCounter.module.css';

const stats = [
    { value: 15, suffix: '+', label: 'SOC Tools', description: 'Fully simulated' },
    { value: 50, suffix: '+', label: 'Scenarios', description: 'AI-generated' },
    { value: 100, suffix: '%', label: 'Free', description: 'No hidden costs' },
    { value: 24, suffix: '/7', label: 'Access', description: 'Train anytime' },
];

function AnimatedNumber({ value, suffix, duration = 2000 }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function for smoother animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * value));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, value, duration]);

    return (
        <span ref={ref} className={styles.value}>
            {count}{suffix}
        </span>
    );
}

export default function StatsCounter() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.stat}>
                            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                            <span className={styles.label}>{stat.label}</span>
                            <span className={styles.description}>{stat.description}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
