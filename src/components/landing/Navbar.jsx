'use client';

/**
 * Navbar Component
 * Premium glassmorphism navigation with animated logo
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Shield, ChevronRight } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#features', label: 'Features' },
        { href: '#tools', label: 'SOC Tools' },
        { href: '#training', label: 'Training' },
        { href: '#about', label: 'About' },
    ];

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <div className={styles.logoIcon}>
                        <Shield size={28} />
                        <div className={styles.logoGlow}></div>
                    </div>
                    <span className={styles.logoText}>
                        <span className={styles.logoI}>I</span>
                        <span className={styles.logoDash}>-</span>
                        <span className={styles.logoVector}>VECTOR</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className={styles.navLink}>
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div className={styles.ctaButtons}>
                    <Link href="/login" className={styles.btnSecondary}>
                        Sign In
                    </Link>
                    <Link href="/register" className={styles.btnPrimary}>
                        Get Started
                        <ChevronRight size={16} />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className={styles.mobileMenu}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={styles.mobileLink}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className={styles.mobileButtons}>
                        <Link href="/login" className={styles.btnSecondary}>
                            Sign In
                        </Link>
                        <Link href="/register" className={styles.btnPrimary}>
                            Get Started
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
