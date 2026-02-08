'use client';

/**
 * CTASection Component
 * Final call-to-action before footer
 */

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTASection.module.css';

export default function CTASection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.card}>
                    {/* Background Elements */}
                    <div className={styles.glowLeft} />
                    <div className={styles.glowRight} />
                    <div className={styles.gridOverlay} />

                    {/* Content */}
                    <div className={styles.content}>
                        <div className={styles.badge}>
                            <Sparkles size={14} />
                            <span>Start Training Today</span>
                        </div>

                        <h2 className={styles.title}>
                            Ready to Level Up Your
                            <span className={styles.highlight}> SOC Skills?</span>
                        </h2>

                        <p className={styles.subtitle}>
                            Join thousands of security professionals training with I-VECTOR.
                            No credit card required. Start your first scenario in minutes.
                        </p>

                        <div className={styles.ctaButtons}>
                            <Link href="/register" className={styles.btnPrimary}>
                                Create Free Account
                                <ArrowRight size={18} />
                            </Link>
                            <Link href="/login" className={styles.btnSecondary}>
                                Sign In
                            </Link>
                        </div>

                        <p className={styles.disclaimer}>
                            Free forever • No credit card • Instant access
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
