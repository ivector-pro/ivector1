'use client';

/**
 * Footer Component
 * Site footer with links and branding
 */

import Link from 'next/link';
import { Shield, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        product: [
            { label: 'Features', href: '#features' },
            { label: 'SOC Tools', href: '#tools' },
            { label: 'Scenarios', href: '/scenarios' },
            { label: 'Training', href: '/training' },
        ],
        resources: [
            { label: 'Documentation', href: '/docs' },
            { label: 'MITRE ATT&CK', href: 'https://attack.mitre.org/' },
            { label: 'API Reference', href: '/api-docs' },
            { label: 'Blog', href: '/blog' },
        ],
        company: [
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
            { label: 'Privacy', href: '/privacy' },
            { label: 'Terms', href: '/terms' },
        ],
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Top Section */}
                <div className={styles.top}>
                    {/* Brand */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <Shield size={24} />
                            </div>
                            <span className={styles.logoText}>
                                <span className={styles.logoI}>I</span>
                                <span className={styles.logoDash}>-</span>
                                <span className={styles.logoVector}>VECTOR</span>
                            </span>
                        </Link>
                        <p className={styles.tagline}>
                            Intelligent Virtual Environment for Cyberthreat Training and Operational Response
                        </p>

                        {/* Social Links */}
                        <div className={styles.social}>
                            <a href="https://github.com" target="_blank" rel="noopener" className={styles.socialLink}>
                                <Github size={18} />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener" className={styles.socialLink}>
                                <Twitter size={18} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener" className={styles.socialLink}>
                                <Linkedin size={18} />
                            </a>
                            <a href="mailto:contact@ivector.io" className={styles.socialLink}>
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className={styles.links}>
                        <div className={styles.linkColumn}>
                            <h4>Product</h4>
                            <ul>
                                {footerLinks.product.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.linkColumn}>
                            <h4>Resources</h4>
                            <ul>
                                {footerLinks.resources.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined}>
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.linkColumn}>
                            <h4>Company</h4>
                            <ul>
                                {footerLinks.company.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className={styles.bottom}>
                    <p>© {currentYear} I-VECTOR. All rights reserved.</p>
                    <p className={styles.builtWith}>
                        Built with <span className={styles.heart}>❤</span> for cybersecurity professionals
                    </p>
                </div>
            </div>
        </footer>
    );
}
