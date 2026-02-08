'use client';

import styles from './loading.module.css';

export default function Loading() {
    return (
        <div className={styles.loadingContainer}>
            <div className={styles.loaderWrapper}>
                {/* Animated Cyber Ring */}
                <div className={styles.cyberRing}>
                    <div className={styles.ringOuter}></div>
                    <div className={styles.ringMiddle}></div>
                    <div className={styles.ringInner}></div>
                </div>

                {/* Logo Text */}
                <div className={styles.logoText}>
                    <span className={styles.logoI}>I</span>
                    <span className={styles.logoDash}>-</span>
                    <span className={styles.logoVector}>VECTOR</span>
                </div>

                {/* Loading Text */}
                <div className={styles.loadingText}>
                    <span>Initializing Systems</span>
                    <span className={styles.dots}>
                        <span>.</span>
                        <span>.</span>
                        <span>.</span>
                    </span>
                </div>

                {/* Scan Line Effect */}
                <div className={styles.scanLine}></div>
            </div>
        </div>
    );
}
