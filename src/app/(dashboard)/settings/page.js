'use client';

/**
 * Settings Page
 * User preferences and application settings
 */

import { useState } from 'react';
import {
    Settings as SettingsIcon,
    User,
    Bell,
    Shield,
    Palette,
    Globe,
    Key,
    Monitor,
    Moon,
    Sun,
    Save,
    LogOut
} from 'lucide-react';
import { useAuthStore } from '@/stores';
import styles from './settings.module.css';

export default function SettingsPage() {
    const { user, logout } = useAuthStore();
    const [activeSection, setActiveSection] = useState('profile');
    const [settings, setSettings] = useState({
        // Profile
        displayName: user?.username || 'SOC Analyst',
        email: user?.email || 'analyst@company.com',
        experience: 'intermediate',

        // Notifications
        emailAlerts: true,
        browserNotifs: true,
        scenarioReminders: true,
        weeklyDigest: false,

        // Appearance
        theme: 'dark',
        compactMode: false,
        animationsEnabled: true,

        // Security
        mfaEnabled: false,
        sessionTimeout: '30',

        // Backend
        colabUrl: '',
    });

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = () => {
        // Save settings to backend
        alert('Settings saved!');
    };

    const sections = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'backend', label: 'API Config', icon: Globe },
    ];

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Settings</h1>
                    <p>Manage your preferences and account</p>
                </div>
            </header>

            <div className={styles.settingsContainer}>
                {/* Sidebar */}
                <nav className={styles.sidebar}>
                    {sections.map(section => (
                        <button
                            key={section.id}
                            className={`${styles.navItem} ${activeSection === section.id ? styles.active : ''}`}
                            onClick={() => setActiveSection(section.id)}
                        >
                            <section.icon size={18} />
                            {section.label}
                        </button>
                    ))}
                    <button className={styles.logoutBtn} onClick={logout}>
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </nav>

                {/* Content */}
                <div className={styles.content}>
                    {/* Profile Section */}
                    {activeSection === 'profile' && (
                        <div className={styles.section}>
                            <h2>Profile Settings</h2>
                            <p className={styles.sectionDesc}>Manage your public profile information</p>

                            <div className={styles.formGroup}>
                                <label>Display Name</label>
                                <input
                                    type="text"
                                    value={settings.displayName}
                                    onChange={(e) => handleChange('displayName', e.target.value)}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    value={settings.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Experience Level</label>
                                <select
                                    value={settings.experience}
                                    onChange={(e) => handleChange('experience', e.target.value)}
                                >
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                    <option value="expert">Expert</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Notifications Section */}
                    {activeSection === 'notifications' && (
                        <div className={styles.section}>
                            <h2>Notification Preferences</h2>
                            <p className={styles.sectionDesc}>Control how you receive updates</p>

                            <div className={styles.toggleGroup}>
                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Email Alerts</span>
                                        <span className={styles.toggleDesc}>Receive critical security alerts via email</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.emailAlerts ? styles.active : ''}`}
                                        onClick={() => handleChange('emailAlerts', !settings.emailAlerts)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>

                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Browser Notifications</span>
                                        <span className={styles.toggleDesc}>Show desktop notifications</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.browserNotifs ? styles.active : ''}`}
                                        onClick={() => handleChange('browserNotifs', !settings.browserNotifs)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>

                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Scenario Reminders</span>
                                        <span className={styles.toggleDesc}>Remind me to practice regularly</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.scenarioReminders ? styles.active : ''}`}
                                        onClick={() => handleChange('scenarioReminders', !settings.scenarioReminders)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>

                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Weekly Digest</span>
                                        <span className={styles.toggleDesc}>Summary of your weekly progress</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.weeklyDigest ? styles.active : ''}`}
                                        onClick={() => handleChange('weeklyDigest', !settings.weeklyDigest)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Appearance Section */}
                    {activeSection === 'appearance' && (
                        <div className={styles.section}>
                            <h2>Appearance</h2>
                            <p className={styles.sectionDesc}>Customize the look and feel</p>

                            <div className={styles.themeSelector}>
                                <label>Theme</label>
                                <div className={styles.themeOptions}>
                                    <button
                                        className={`${styles.themeBtn} ${settings.theme === 'dark' ? styles.active : ''}`}
                                        onClick={() => handleChange('theme', 'dark')}
                                    >
                                        <Moon size={20} />
                                        Dark
                                    </button>
                                    <button
                                        className={`${styles.themeBtn} ${settings.theme === 'light' ? styles.active : ''}`}
                                        onClick={() => handleChange('theme', 'light')}
                                    >
                                        <Sun size={20} />
                                        Light
                                    </button>
                                    <button
                                        className={`${styles.themeBtn} ${settings.theme === 'system' ? styles.active : ''}`}
                                        onClick={() => handleChange('theme', 'system')}
                                    >
                                        <Monitor size={20} />
                                        System
                                    </button>
                                </div>
                            </div>

                            <div className={styles.toggleGroup}>
                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Compact Mode</span>
                                        <span className={styles.toggleDesc}>Reduce spacing for more content</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.compactMode ? styles.active : ''}`}
                                        onClick={() => handleChange('compactMode', !settings.compactMode)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>

                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Animations</span>
                                        <span className={styles.toggleDesc}>Enable UI animations</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.animationsEnabled ? styles.active : ''}`}
                                        onClick={() => handleChange('animationsEnabled', !settings.animationsEnabled)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Security Section */}
                    {activeSection === 'security' && (
                        <div className={styles.section}>
                            <h2>Security</h2>
                            <p className={styles.sectionDesc}>Protect your account</p>

                            <div className={styles.toggleGroup}>
                                <div className={styles.toggleItem}>
                                    <div>
                                        <span className={styles.toggleLabel}>Two-Factor Authentication</span>
                                        <span className={styles.toggleDesc}>Add an extra layer of security</span>
                                    </div>
                                    <button
                                        className={`${styles.toggle} ${settings.mfaEnabled ? styles.active : ''}`}
                                        onClick={() => handleChange('mfaEnabled', !settings.mfaEnabled)}
                                    >
                                        <span className={styles.toggleKnob} />
                                    </button>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label>Session Timeout (minutes)</label>
                                <select
                                    value={settings.sessionTimeout}
                                    onChange={(e) => handleChange('sessionTimeout', e.target.value)}
                                >
                                    <option value="15">15 minutes</option>
                                    <option value="30">30 minutes</option>
                                    <option value="60">1 hour</option>
                                    <option value="120">2 hours</option>
                                </select>
                            </div>

                            <button className={styles.dangerBtn}>
                                <Key size={16} />
                                Change Password
                            </button>
                        </div>
                    )}

                    {/* Backend Section */}
                    {activeSection === 'backend' && (
                        <div className={styles.section}>
                            <h2>API Configuration</h2>
                            <p className={styles.sectionDesc}>Configure your backend connection</p>

                            <div className={styles.formGroup}>
                                <label>API Base URL</label>
                                <input
                                    type="url"
                                    placeholder="https://your-ngrok-url.ngrok.io"
                                    value={settings.colabUrl}
                                    onChange={(e) => handleChange('colabUrl', e.target.value)}
                                />
                                <span className={styles.hint}>Enter your Google Colab ngrok URL</span>
                            </div>

                            <button className={styles.testBtn}>Test Connection</button>
                        </div>
                    )}

                    {/* Save Button */}
                    <div className={styles.actions}>
                        <button className={styles.saveBtn} onClick={handleSave}>
                            <Save size={18} />
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
