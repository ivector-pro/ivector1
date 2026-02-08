'use client';

/**
 * Evaluation Page
 * Display AI evaluation results and coaching
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Award,
    CheckCircle,
    XCircle,
    AlertTriangle,
    ChevronRight,
    BookOpen,
    Target,
    Clock,
    TrendingUp,
    Repeat,
    Home,
    Loader2
} from 'lucide-react';
import { useScenarioStore } from '@/stores';
import styles from './evaluation.module.css';

const gradeColors = {
    'A+': '#00ff88',
    'A': '#00ff88',
    'A-': '#00ff88',
    'B+': '#00d4ff',
    'B': '#00d4ff',
    'B-': '#00d4ff',
    'C+': '#ffd700',
    'C': '#ffd700',
    'C-': '#ffd700',
    'D': '#ff8c00',
    'F': '#ff3366',
};

export default function EvaluationPage() {
    const router = useRouter();
    const { evaluation, currentScenario, getCoachingNotes, getIdealResponse, resetScenario } = useScenarioStore();
    const [coaching, setCoaching] = useState(null);
    const [idealResponse, setIdealResponse] = useState(null);
    const [activeSection, setActiveSection] = useState('score');
    const [isLoadingCoaching, setIsLoadingCoaching] = useState(false);
    const [isLoadingIdeal, setIsLoadingIdeal] = useState(false);

    useEffect(() => {
        if (!evaluation) {
            router.push('/scenarios');
        }
    }, [evaluation, router]);

    const loadCoaching = async () => {
        if (coaching) return;
        setIsLoadingCoaching(true);
        const result = await getCoachingNotes();
        setCoaching(result);
        setIsLoadingCoaching(false);
    };

    const loadIdeal = async () => {
        if (idealResponse) return;
        setIsLoadingIdeal(true);
        const result = await getIdealResponse();
        setIdealResponse(result);
        setIsLoadingIdeal(false);
    };

    const handleTryAgain = () => {
        resetScenario();
        router.push('/scenarios/generate');
    };

    if (!evaluation) {
        return null;
    }

    const overallScore = evaluation.overall_score || evaluation.score || 75;
    const grade = evaluation.grade || 'B';

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.scenarioInfo}>
                    <h1>{currentScenario?.title || 'Scenario Complete'}</h1>
                    <span className={styles.mitre}>
                        <Target size={14} />
                        {currentScenario?.mitre_technique || 'T1486'}
                    </span>
                </div>
            </header>

            {/* Score Section */}
            <div className={styles.scoreSection}>
                <div className={styles.scoreCard}>
                    <div className={styles.scoreRing}>
                        <svg viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" className={styles.ringBg} />
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                className={styles.ringProgress}
                                style={{
                                    strokeDasharray: `${overallScore * 2.83} 283`,
                                    stroke: gradeColors[grade] || '#00d4ff'
                                }}
                            />
                        </svg>
                        <div className={styles.scoreValue}>
                            <span className={styles.score}>{overallScore}</span>
                            <span className={styles.scoreLabel}>Score</span>
                        </div>
                    </div>
                    <div
                        className={styles.gradeBadge}
                        style={{ color: gradeColors[grade], borderColor: gradeColors[grade] }}
                    >
                        {grade}
                    </div>
                </div>

                <div className={styles.breakdown}>
                    {(evaluation.breakdown || [
                        { label: 'Detection', score: 85 },
                        { label: 'Investigation', score: 70 },
                        { label: 'Response', score: 80 },
                        { label: 'Documentation', score: 65 },
                    ]).map((item, i) => (
                        <div key={i} className={styles.breakdownItem}>
                            <div className={styles.breakdownLabel}>
                                <span>{item.label}</span>
                                <span>{item.score}%</span>
                            </div>
                            <div className={styles.breakdownBar}>
                                <div
                                    className={styles.breakdownFill}
                                    style={{ width: `${item.score}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeSection === 'score' ? styles.active : ''}`}
                    onClick={() => setActiveSection('score')}
                >
                    <Award size={18} />
                    Evaluation
                </button>
                <button
                    className={`${styles.tab} ${activeSection === 'coaching' ? styles.active : ''}`}
                    onClick={() => { setActiveSection('coaching'); loadCoaching(); }}
                >
                    <BookOpen size={18} />
                    Coaching Notes
                </button>
                <button
                    className={`${styles.tab} ${activeSection === 'ideal' ? styles.active : ''}`}
                    onClick={() => { setActiveSection('ideal'); loadIdeal(); }}
                >
                    <Target size={18} />
                    Ideal Response
                </button>
            </div>

            {/* Content */}
            <div className={styles.content}>
                {activeSection === 'score' && (
                    <div className={styles.evalContent}>
                        <h3>What You Did Well</h3>
                        <ul className={styles.feedbackList}>
                            {(evaluation.strengths || ['Quick initial triage', 'Good use of SIEM for log analysis']).map((item, i) => (
                                <li key={i} className={styles.positive}>
                                    <CheckCircle size={16} />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <h3>Areas for Improvement</h3>
                        <ul className={styles.feedbackList}>
                            {(evaluation.improvements || ['Could have checked EDR for process details', 'Missing lateral movement analysis']).map((item, i) => (
                                <li key={i} className={styles.negative}>
                                    <AlertTriangle size={16} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {activeSection === 'coaching' && (
                    <div className={styles.coachingContent}>
                        {isLoadingCoaching ? (
                            <div className={styles.loadingState}>
                                <Loader2 size={24} className={styles.spinner} />
                                <p>Loading coaching notes...</p>
                            </div>
                        ) : coaching ? (
                            <div className={styles.coachingText}>
                                {coaching.notes || coaching.content || 'Coaching notes will appear here...'}
                            </div>
                        ) : (
                            <div className={styles.loadingState}>
                                <BookOpen size={32} />
                                <p>Click to load personalized coaching notes</p>
                            </div>
                        )}
                    </div>
                )}

                {activeSection === 'ideal' && (
                    <div className={styles.idealContent}>
                        {isLoadingIdeal ? (
                            <div className={styles.loadingState}>
                                <Loader2 size={24} className={styles.spinner} />
                                <p>Loading ideal response...</p>
                            </div>
                        ) : idealResponse ? (
                            <div className={styles.idealText}>
                                {idealResponse.steps || idealResponse.content || 'Ideal response walkthrough will appear here...'}
                            </div>
                        ) : (
                            <div className={styles.loadingState}>
                                <Target size={32} />
                                <p>Click to see the ideal investigation steps</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className={styles.actions}>
                <button className={styles.secondaryBtn} onClick={handleTryAgain}>
                    <Repeat size={18} />
                    Try Another Scenario
                </button>
                <Link href="/command-center" className={styles.primaryBtn}>
                    <Home size={18} />
                    Back to Dashboard
                    <ChevronRight size={18} />
                </Link>
            </div>
        </div>
    );
}
