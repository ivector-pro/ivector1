'use client';

/**
 * HeroSection Component
 * Stunning animated hero with cyber elements
 */

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
    Play,
    Shield,
    Target,
    Zap,
    ChevronRight,
    Monitor,
    Lock,
    Activity
} from 'lucide-react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
    const canvasRef = useRef(null);

    // Animated grid background
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;
        let particles = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createParticle = () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2,
        });

        const init = () => {
            resize();
            particles = Array.from({ length: 50 }, createParticle);
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            ctx.strokeStyle = 'rgba(0, 212, 255, 0.03)';
            ctx.lineWidth = 1;
            const gridSize = 60;

            for (let x = 0; x < canvas.width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }

            for (let y = 0; y < canvas.height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }

            // Draw and update particles
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            });

            animationId = requestAnimationFrame(animate);
        };

        init();
        animate();
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <section className={styles.hero}>
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* Gradient Overlay */}
            <div className={styles.gradientOverlay} />

            {/* Scan Line Effect */}
            <div className={styles.scanLine} />

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Badge */}
                    <div className={styles.badge}>
                        <Zap size={14} />
                        <span>AI-Powered SOC Training Platform</span>
                    </div>

                    {/* Headline */}
                    <h1 className={styles.headline}>
                        Train Like a <span className={styles.highlight}>Real SOC Analyst</span>
                        <br />
                        with AI-Driven Simulations
                    </h1>

                    {/* Subheadline */}
                    <p className={styles.subheadline}>
                        I-VECTOR is an intelligent virtual environment for cybersecurity training.
                        Master incident response, threat hunting, and security operations with
                        realistic scenarios powered by Gemini AI.
                    </p>

                    {/* CTA Buttons */}
                    <div className={styles.ctaGroup}>
                        <Link href="/register" className={styles.btnPrimary}>
                            Start Training Free
                            <ChevronRight size={18} />
                        </Link>
                        <Link href="#demo" className={styles.btnSecondary}>
                            <Play size={18} />
                            Watch Demo
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>15+</span>
                            <span className={styles.statLabel}>SOC Tools</span>
                        </div>
                        <div className={styles.statDivider} />
                        <div className={styles.stat}>
                            <span className={styles.statValue}>50+</span>
                            <span className={styles.statLabel}>Scenarios</span>
                        </div>
                        <div className={styles.statDivider} />
                        <div className={styles.stat}>
                            <span className={styles.statValue}>MITRE</span>
                            <span className={styles.statLabel}>ATT&CK Mapped</span>
                        </div>
                    </div>
                </div>

                {/* Hero Visual */}
                <div className={styles.visual}>
                    <div className={styles.dashboardPreview}>
                        {/* Mock SOC Dashboard */}
                        <div className={styles.dashboardHeader}>
                            <div className={styles.dashboardDots}>
                                <span></span><span></span><span></span>
                            </div>
                            <span className={styles.dashboardTitle}>SOC Command Center</span>
                        </div>
                        <div className={styles.dashboardContent}>
                            {/* Alert Cards */}
                            <div className={styles.alertCard} style={{ '--delay': '0s' }}>
                                <div className={styles.alertIcon} style={{ background: 'rgba(255, 51, 102, 0.2)', color: '#ff3366' }}>
                                    <Shield size={16} />
                                </div>
                                <div className={styles.alertInfo}>
                                    <span className={styles.alertTitle}>Critical: Ransomware Detected</span>
                                    <span className={styles.alertTime}>2 minutes ago</span>
                                </div>
                            </div>
                            <div className={styles.alertCard} style={{ '--delay': '0.2s' }}>
                                <div className={styles.alertIcon} style={{ background: 'rgba(255, 140, 0, 0.2)', color: '#ff8c00' }}>
                                    <Target size={16} />
                                </div>
                                <div className={styles.alertInfo}>
                                    <span className={styles.alertTitle}>Suspicious PowerShell Activity</span>
                                    <span className={styles.alertTime}>5 minutes ago</span>
                                </div>
                            </div>
                            <div className={styles.alertCard} style={{ '--delay': '0.4s' }}>
                                <div className={styles.alertIcon} style={{ background: 'rgba(0, 212, 255, 0.2)', color: '#00d4ff' }}>
                                    <Activity size={16} />
                                </div>
                                <div className={styles.alertInfo}>
                                    <span className={styles.alertTitle}>Unusual Network Traffic</span>
                                    <span className={styles.alertTime}>12 minutes ago</span>
                                </div>
                            </div>

                            {/* Mini Stats */}
                            <div className={styles.miniStats}>
                                <div className={styles.miniStat}>
                                    <Monitor size={14} />
                                    <span>247 Endpoints</span>
                                </div>
                                <div className={styles.miniStat}>
                                    <Lock size={14} />
                                    <span>12 Active Threats</span>
                                </div>
                            </div>
                        </div>

                        {/* Glow Effect */}
                        <div className={styles.dashboardGlow} />
                    </div>

                    {/* Floating Elements */}
                    <div className={styles.floatingBadge} style={{ '--delay': '0s', top: '10%', right: '-5%' }}>
                        <Shield size={20} />
                        <span>EDR</span>
                    </div>
                    <div className={styles.floatingBadge} style={{ '--delay': '0.3s', bottom: '20%', left: '-10%' }}>
                        <Monitor size={20} />
                        <span>SIEM</span>
                    </div>
                    <div className={styles.floatingBadge} style={{ '--delay': '0.6s', top: '30%', left: '-15%' }}>
                        <Target size={20} />
                        <span>SOAR</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
