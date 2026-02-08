'use client';

/**
 * Register Page
 * Account creation with experience level selection
 */

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Eye, EyeOff, Shield, ChevronRight, AlertCircle, Check } from 'lucide-react';
import api, { setToken } from '@/lib/api';
import { EXPERIENCE_LEVELS } from '@/lib/constants';
import styles from '../auth.module.css';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        experienceLevel: 'beginner',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const passwordRequirements = [
        { label: 'At least 8 characters', met: formData.password.length >= 8 },
        { label: 'Contains a number', met: /\d/.test(formData.password) },
        { label: 'Contains uppercase', met: /[A-Z]/.test(formData.password) },
    ];

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (!passwordRequirements.every(req => req.met)) {
            setError('Password does not meet requirements');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                experience_level: formData.experienceLevel,
            });

            setToken(response.token);
            router.push('/command-center');
        } catch (err) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.authPage}>
            {/* Background Effects */}
            <div className={styles.gridBg} />
            <div className={styles.glowOrb} style={{ top: '10%', right: '10%' }} />
            <div className={styles.glowOrb} style={{ bottom: '20%', left: '5%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)' }} />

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
                        <h1>Create Account</h1>
                        <p>Start your SOC training journey today</p>
                    </div>

                    {error && (
                        <div className={styles.errorAlert}>
                            <AlertCircle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Name */}
                        <div className={styles.inputGroup}>
                            <label htmlFor="name">Full Name</label>
                            <div className={styles.inputWrapper}>
                                <User size={18} className={styles.inputIcon} />
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Smith"
                                    required
                                    autoComplete="name"
                                />
                            </div>
                        </div>

                        {/* Email */}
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

                        {/* Password */}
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
                                    placeholder="Create a strong password"
                                    required
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    className={styles.togglePassword}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>

                            {/* Password Requirements */}
                            {formData.password && (
                                <div className={styles.passwordRequirements}>
                                    {passwordRequirements.map((req, i) => (
                                        <div key={i} className={`${styles.requirement} ${req.met ? styles.met : ''}`}>
                                            <Check size={12} />
                                            <span>{req.label}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className={styles.inputGroup}>
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    required
                                    autoComplete="new-password"
                                />
                            </div>
                        </div>

                        {/* Experience Level */}
                        <div className={styles.inputGroup}>
                            <label>Experience Level</label>
                            <div className={styles.experienceLevels}>
                                {EXPERIENCE_LEVELS.map((level) => (
                                    <label key={level.value} className={styles.levelOption}>
                                        <input
                                            type="radio"
                                            name="experienceLevel"
                                            value={level.value}
                                            checked={formData.experienceLevel === level.value}
                                            onChange={handleChange}
                                        />
                                        <div className={styles.levelCard}>
                                            <span>{level.label}</span>
                                            <span>{level.description}</span>
                                        </div>
                                    </label>
                                ))}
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
                                    Create Account
                                    <ChevronRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className={styles.cardFooter}>
                        <p>
                            Already have an account?{' '}
                            <Link href="/login">Sign in</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
