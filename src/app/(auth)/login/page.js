'use client';

/**
 * Login Page
 * Cyber-themed authentication with animated background
 */

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, Shield, ChevronRight, AlertCircle } from 'lucide-react';
import api, { setToken } from '@/lib/api';
import styles from '../auth.module.css';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/login', {
                email: formData.email,
                password: formData.password,
            });

            setToken(response.token);
            router.push('/command-center');
        } catch (err) {
            setError(err.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.authPage}>
            {/* Background Effects */}
            <div className={styles.gridBg} />
            <div className={styles.glowOrb} style={{ top: '10%', left: '10%' }} />
            <div className={styles.glowOrb} style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)' }} />

            <div className={styles.authContainer}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <Shield className={styles.logoIcon} size={32} />
                    <span className={styles.logoText}>
                        <span className={styles.logoI}>I</span>
                        <span className={styles.logoDash}>-</span>
                        <span className={styles.logoVector}>VECTOR</span>
                    </span>
                </Link>

                {/* Card */}
                <div className={styles.authCard}>
                    <div className={styles.cardHeader}>
                        <h1>Welcome Back</h1>
                        <p>Sign in to access your SOC training dashboard</p>
                    </div>

                    {error && (
                        <div className={styles.errorAlert}>
                            <AlertCircle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="analyst@company.com"
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className={styles.togglePassword}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={styles.submitBtn}
                            disabled={loading}
                        >
                            {loading ? (
                                <span className={styles.spinner} />
                            ) : (
                                <>
                                    Sign In
                                    <ChevronRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className={styles.cardFooter}>
                        <p>
                            Don't have an account?{' '}
                            <Link href="/register">Create one</Link>
                        </p>
                    </div>
                </div>

                {/* Demo Notice */}
                <div className={styles.demoNotice}>
                    <p>Demo credentials: <code>demo@ivector.io</code> / <code>demo123</code></p>
                </div>
            </div>
        </div>
    );
}
