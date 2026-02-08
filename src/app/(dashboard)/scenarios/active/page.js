'use client';

/**
 * Active Scenario Page
 * Main investigation interface for active scenarios
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Clock,
    AlertTriangle,
    CheckCircle,
    XCircle,
    ChevronRight,
    FileText,
    Send,
    Target,
    Shield,
    Activity,
    Loader2
} from 'lucide-react';
import { useScenarioStore } from '@/stores';
import { Tabs, JsonViewer, SeverityBadge } from '@/components/shared';
import styles from './active.module.css';

export default function ActiveScenarioPage() {
    const router = useRouter();
    const {
        currentScenario,
        userActions,
        addUserAction,
        investigationNotes,
        setInvestigationNotes,
        submitInvestigation,
        isEvaluating,
        startTime,
        error
    } = useScenarioStore();

    const [activeTab, setActiveTab] = useState('alert');
    const [elapsedTime, setElapsedTime] = useState(0);
    const [triageDecision, setTriageDecision] = useState(null);
    const [severityAssessment, setSeverityAssessment] = useState(null);
    const [responseActions, setResponseActions] = useState([]);

    // Timer
    useEffect(() => {
        if (!startTime) return;

        const interval = setInterval(() => {
            setElapsedTime(Math.floor((Date.now() - new Date(startTime)) / 1000));
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime]);

    // Redirect if no scenario
    useEffect(() => {
        if (!currentScenario) {
            router.push('/scenarios');
        }
    }, [currentScenario, router]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleToolAction = (toolName, action) => {
        addUserAction({
            tool: toolName,
            action,
            timestamp: new Date().toISOString(),
        });
    };

    const handleSubmit = async () => {
        if (!triageDecision) {
            alert('Please select a triage decision');
            return;
        }

        try {
            await submitInvestigation({
                triageDecision,
                severityAssessment,
                responseActions,
            });
            router.push('/scenarios/evaluation');
        } catch (err) {
            console.error('Submit failed:', err);
        }
    };

    if (!currentScenario) {
        return (
            <div className={styles.loading}>
                <Loader2 size={32} className={styles.spinner} />
                <p>Loading scenario...</p>
            </div>
        );
    }

    const tabs = [
        { id: 'alert', label: 'Alert Details', icon: AlertTriangle },
        { id: 'evidence', label: 'Evidence', icon: FileText },
        { id: 'notes', label: 'Investigation Notes', icon: Activity },
    ];

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerInfo}>
                    <SeverityBadge severity={currentScenario.severity || 'high'} showPulse />
                    <h1>{currentScenario.alert_title || currentScenario.title || 'Active Investigation'}</h1>
                </div>
                <div className={styles.headerMeta}>
                    <div className={styles.timer}>
                        <Clock size={16} />
                        <span>{formatTime(elapsedTime)}</span>
                    </div>
                    <span className={styles.mitre}>
                        <Target size={14} />
                        {currentScenario.mitre_technique || 'T1486'}
                    </span>
                </div>
            </header>

            {/* Main Content */}
            <div className={styles.content}>
                {/* Left Panel - Investigation */}
                <div className={styles.leftPanel}>
                    <Tabs
                        tabs={tabs}
                        activeTab={activeTab}
                        onChange={setActiveTab}
                    />

                    <div className={styles.tabContent}>
                        {activeTab === 'alert' && (
                            <div className={styles.alertDetails}>
                                <div className={styles.section}>
                                    <h3>Alert Summary</h3>
                                    <p>{currentScenario.alert_description || currentScenario.description}</p>
                                </div>

                                <div className={styles.section}>
                                    <h3>Initial Indicators</h3>
                                    <ul className={styles.indicators}>
                                        {(currentScenario.indicators || []).map((indicator, i) => (
                                            <li key={i}>{indicator}</li>
                                        ))}
                                        {!currentScenario.indicators && (
                                            <>
                                                <li>Suspicious process execution detected</li>
                                                <li>Unusual network traffic pattern</li>
                                                <li>File encryption activity observed</li>
                                            </>
                                        )}
                                    </ul>
                                </div>

                                {currentScenario.affected_systems && (
                                    <div className={styles.section}>
                                        <h3>Affected Systems</h3>
                                        <div className={styles.systems}>
                                            {currentScenario.affected_systems.map((sys, i) => (
                                                <span key={i} className={styles.systemTag}>{sys}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'evidence' && (
                            <div className={styles.evidence}>
                                <JsonViewer
                                    data={currentScenario.evidence || currentScenario}
                                    title="Scenario Evidence"
                                />
                            </div>
                        )}

                        {activeTab === 'notes' && (
                            <div className={styles.notesSection}>
                                <textarea
                                    placeholder="Record your investigation findings, observations, and analysis here..."
                                    value={investigationNotes}
                                    onChange={(e) => setInvestigationNotes(e.target.value)}
                                    className={styles.notesInput}
                                />
                                <p className={styles.notesHint}>
                                    Your notes will be evaluated by AI for completeness and accuracy
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className={styles.quickActions}>
                        <h3>SOC Tools</h3>
                        <div className={styles.toolButtons}>
                            <button onClick={() => { handleToolAction('SIEM', 'opened'); router.push('/siem'); }}>
                                SIEM
                            </button>
                            <button onClick={() => { handleToolAction('EDR', 'opened'); router.push('/edr'); }}>
                                EDR
                            </button>
                            <button onClick={() => { handleToolAction('Threat Intel', 'opened'); router.push('/threat-intel'); }}>
                                Threat Intel
                            </button>
                            <button onClick={() => { handleToolAction('Network', 'opened'); router.push('/network'); }}>
                                Network
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Triage */}
                <div className={styles.rightPanel}>
                    <div className={styles.triageSection}>
                        <h3>Triage Decision</h3>
                        <div className={styles.triageOptions}>
                            <button
                                className={`${styles.triageBtn} ${styles.tp} ${triageDecision === 'true_positive' ? styles.selected : ''}`}
                                onClick={() => setTriageDecision('true_positive')}
                            >
                                <CheckCircle size={20} />
                                <span>True Positive</span>
                                <small>Confirmed threat, requires action</small>
                            </button>
                            <button
                                className={`${styles.triageBtn} ${styles.fp} ${triageDecision === 'false_positive' ? styles.selected : ''}`}
                                onClick={() => setTriageDecision('false_positive')}
                            >
                                <XCircle size={20} />
                                <span>False Positive</span>
                                <small>Benign activity, no action needed</small>
                            </button>
                        </div>
                    </div>

                    {triageDecision === 'true_positive' && (
                        <div className={styles.severitySection}>
                            <h3>Severity Assessment</h3>
                            <div className={styles.severityOptions}>
                                {['critical', 'high', 'medium', 'low'].map(sev => (
                                    <button
                                        key={sev}
                                        className={`${styles.severityBtn} ${styles[sev]} ${severityAssessment === sev ? styles.selected : ''}`}
                                        onClick={() => setSeverityAssessment(sev)}
                                    >
                                        {sev}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        className={styles.submitBtn}
                        onClick={handleSubmit}
                        disabled={isEvaluating || !triageDecision}
                    >
                        {isEvaluating ? (
                            <>
                                <Loader2 size={20} className={styles.spinner} />
                                Evaluating...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                Submit Investigation
                                <ChevronRight size={18} />
                            </>
                        )}
                    </button>

                    {error && (
                        <div className={styles.error}>
                            <AlertTriangle size={16} />
                            {error}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
