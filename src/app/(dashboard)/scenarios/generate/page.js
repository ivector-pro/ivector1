'use client';

/**
 * Generate Scenario Page
 * AI-powered custom scenario generation
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Zap,
    Shield,
    Target,
    AlertTriangle,
    ChevronRight,
    Loader2,
    Sparkles,
    Bug,
    Mail,
    Cloud,
    Network
} from 'lucide-react';
import { useScenarioStore } from '@/stores';
import styles from './generate.module.css';

const attackTypes = [
    { id: 'ransomware', label: 'Ransomware', icon: Shield, description: 'Encryption-based extortion attacks' },
    { id: 'phishing', label: 'Phishing', icon: Mail, description: 'Social engineering via email' },
    { id: 'malware', label: 'Malware', icon: Bug, description: 'Trojan, worm, or virus infections' },
    { id: 'apt', label: 'APT', icon: Target, description: 'Advanced persistent threats' },
    { id: 'insider', label: 'Insider Threat', icon: AlertTriangle, description: 'Malicious or negligent insiders' },
    { id: 'cloud', label: 'Cloud Attack', icon: Cloud, description: 'Cloud infrastructure compromise' },
    { id: 'network', label: 'Network Attack', icon: Network, description: 'DDoS, MitM, or network intrusion' },
    { id: 'random', label: 'Surprise Me', icon: Sparkles, description: 'Random attack type' },
];

const difficultyLevels = [
    { id: 'beginner', label: 'Beginner', description: 'Clear indicators, guided investigation', color: '#00ff88' },
    { id: 'intermediate', label: 'Intermediate', description: 'Some complexity, moderate guidance', color: '#ffd700' },
    { id: 'advanced', label: 'Advanced', description: 'Subtle indicators, minimal hints', color: '#ff8c00' },
    { id: 'expert', label: 'Expert', description: 'Realistic scenario, no guidance', color: '#ff3366' },
];

export default function GenerateScenarioPage() {
    const router = useRouter();
    const { generateScenario, isGenerating, error } = useScenarioStore();

    const [selectedAttackType, setSelectedAttackType] = useState('random');
    const [selectedDifficulty, setSelectedDifficulty] = useState('intermediate');

    const handleGenerate = async () => {
        try {
            await generateScenario({
                attackType: selectedAttackType === 'random' ? null : selectedAttackType,
                difficulty: selectedDifficulty,
            });
            router.push('/scenarios/active');
        } catch (err) {
            console.error('Failed to generate scenario:', err);
        }
    };

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerIcon}>
                    <Zap size={32} />
                </div>
                <h1>Generate Custom Scenario</h1>
                <p>Our AI will create a unique, realistic scenario based on your preferences</p>
            </header>

            {/* Attack Type Selection */}
            <section className={styles.section}>
                <h2>Select Attack Type</h2>
                <div className={styles.optionsGrid}>
                    {attackTypes.map(type => (
                        <button
                            key={type.id}
                            className={`${styles.optionCard} ${selectedAttackType === type.id ? styles.selected : ''}`}
                            onClick={() => setSelectedAttackType(type.id)}
                        >
                            <div className={styles.optionIcon}>
                                <type.icon size={24} />
                            </div>
                            <div className={styles.optionInfo}>
                                <span className={styles.optionLabel}>{type.label}</span>
                                <span className={styles.optionDesc}>{type.description}</span>
                            </div>
                            {selectedAttackType === type.id && (
                                <div className={styles.checkmark}>✓</div>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            {/* Difficulty Selection */}
            <section className={styles.section}>
                <h2>Select Difficulty</h2>
                <div className={styles.difficultyGrid}>
                    {difficultyLevels.map(level => (
                        <button
                            key={level.id}
                            className={`${styles.difficultyCard} ${selectedDifficulty === level.id ? styles.selected : ''}`}
                            onClick={() => setSelectedDifficulty(level.id)}
                            style={{ '--level-color': level.color }}
                        >
                            <span className={styles.difficultyLabel}>{level.label}</span>
                            <span className={styles.difficultyDesc}>{level.description}</span>
                            <div className={styles.difficultyBar}>
                                <div
                                    className={styles.difficultyFill}
                                    style={{ width: `${(difficultyLevels.findIndex(l => l.id === level.id) + 1) * 25}%` }}
                                />
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* Error Message */}
            {error && (
                <div className={styles.error}>
                    <AlertTriangle size={18} />
                    <span>{error}</span>
                </div>
            )}

            {/* Generate Button */}
            <div className={styles.actions}>
                <button
                    className={styles.generateBtn}
                    onClick={handleGenerate}
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 size={20} className={styles.spinner} />
                            Generating Scenario...
                        </>
                    ) : (
                        <>
                            <Sparkles size={20} />
                            Generate Scenario
                            <ChevronRight size={18} />
                        </>
                    )}
                </button>

                {isGenerating && (
                    <p className={styles.generatingHint}>
                        This may take 10-30 seconds as our AI crafts a unique scenario...
                    </p>
                )}
            </div>
        </div>
    );
}
