'use client';

/**
 * Scenarios Page
 * Browse and start training scenarios
 */

import { useState } from 'react';
import Link from 'next/link';
import {
    Play,
    Target,
    Clock,
    Award,
    Filter,
    Search,
    ChevronRight,
    Zap,
    Shield,
    Bug,
    Mail,
    AlertTriangle
} from 'lucide-react';
import styles from './scenarios.module.css';

const scenarioTypes = [
    { id: 'all', label: 'All Scenarios', icon: Target },
    { id: 'ransomware', label: 'Ransomware', icon: Shield },
    { id: 'phishing', label: 'Phishing', icon: Mail },
    { id: 'malware', label: 'Malware', icon: Bug },
    { id: 'apt', label: 'APT', icon: AlertTriangle },
];

const difficultyLevels = [
    { id: 'beginner', label: 'Beginner', color: '#00ff88' },
    { id: 'intermediate', label: 'Intermediate', color: '#ffd700' },
    { id: 'advanced', label: 'Advanced', color: '#ff8c00' },
    { id: 'expert', label: 'Expert', color: '#ff3366' },
];

const mockScenarios = [
    {
        id: 1,
        title: 'Ransomware Attack Investigation',
        description: 'Investigate a potential ransomware infection across multiple endpoints. Analyze EDR data and take containment actions.',
        type: 'ransomware',
        difficulty: 'intermediate',
        duration: '30-45 min',
        mitreTactics: ['Initial Access', 'Execution', 'Impact'],
        completions: 1250,
        avgScore: 78,
    },
    {
        id: 2,
        title: 'Phishing Campaign Analysis',
        description: 'Analyze a suspicious email campaign targeting executives. Investigate email headers and identify malicious indicators.',
        type: 'phishing',
        difficulty: 'beginner',
        duration: '15-25 min',
        mitreTactics: ['Initial Access', 'Collection'],
        completions: 2100,
        avgScore: 85,
    },
    {
        id: 3,
        title: 'Advanced Persistent Threat',
        description: 'Hunt for indicators of a sophisticated threat actor in your network. Correlate data across multiple security tools.',
        type: 'apt',
        difficulty: 'expert',
        duration: '60-90 min',
        mitreTactics: ['Reconnaissance', 'Persistence', 'Lateral Movement', 'Exfiltration'],
        completions: 456,
        avgScore: 62,
    },
    {
        id: 4,
        title: 'Malware Outbreak Response',
        description: 'Respond to an active malware outbreak. Contain affected systems and identify patient zero.',
        type: 'malware',
        difficulty: 'advanced',
        duration: '45-60 min',
        mitreTactics: ['Execution', 'Defense Evasion', 'Command and Control'],
        completions: 890,
        avgScore: 71,
    },
];

export default function ScenariosPage() {
    const [selectedType, setSelectedType] = useState('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredScenarios = mockScenarios.filter(scenario => {
        if (selectedType !== 'all' && scenario.type !== selectedType) return false;
        if (selectedDifficulty && scenario.difficulty !== selectedDifficulty) return false;
        if (searchQuery && !scenario.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const getDifficultyColor = (difficulty) => {
        return difficultyLevels.find(d => d.id === difficulty)?.color || '#6b7280';
    };

    return (
        <div className={styles.page}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Training Scenarios</h1>
                    <p>Choose a scenario to practice your SOC skills</p>
                </div>
                <Link href="/scenarios/generate" className={styles.generateBtn}>
                    <Zap size={18} />
                    Generate Custom Scenario
                </Link>
            </header>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search scenarios..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className={styles.typeFilter}>
                    {scenarioTypes.map(type => (
                        <button
                            key={type.id}
                            className={`${styles.typeBtn} ${selectedType === type.id ? styles.active : ''}`}
                            onClick={() => setSelectedType(type.id)}
                        >
                            <type.icon size={16} />
                            {type.label}
                        </button>
                    ))}
                </div>

                <div className={styles.difficultyFilter}>
                    <Filter size={16} />
                    {difficultyLevels.map(level => (
                        <button
                            key={level.id}
                            className={`${styles.difficultyBtn} ${selectedDifficulty === level.id ? styles.active : ''}`}
                            style={{ '--diff-color': level.color }}
                            onClick={() => setSelectedDifficulty(selectedDifficulty === level.id ? null : level.id)}
                        >
                            {level.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Scenarios Grid */}
            <div className={styles.scenariosGrid}>
                {filteredScenarios.map(scenario => (
                    <Link
                        key={scenario.id}
                        href={`/scenarios/${scenario.id}`}
                        className={styles.scenarioCard}
                    >
                        <div className={styles.cardHeader}>
                            <span
                                className={styles.difficultyBadge}
                                style={{ color: getDifficultyColor(scenario.difficulty), borderColor: getDifficultyColor(scenario.difficulty) }}
                            >
                                {scenario.difficulty}
                            </span>
                            <span className={styles.duration}>
                                <Clock size={14} />
                                {scenario.duration}
                            </span>
                        </div>

                        <h3 className={styles.cardTitle}>{scenario.title}</h3>
                        <p className={styles.cardDescription}>{scenario.description}</p>

                        <div className={styles.mitreTactics}>
                            {scenario.mitreTactics.slice(0, 3).map((tactic, i) => (
                                <span key={i} className={styles.mitreTag}>{tactic}</span>
                            ))}
                            {scenario.mitreTactics.length > 3 && (
                                <span className={styles.moreTag}>+{scenario.mitreTactics.length - 3}</span>
                            )}
                        </div>

                        <div className={styles.cardFooter}>
                            <div className={styles.stats}>
                                <span>
                                    <Award size={14} />
                                    {scenario.avgScore}% avg
                                </span>
                                <span>{scenario.completions.toLocaleString()} completed</span>
                            </div>
                            <span className={styles.startBtn}>
                                Start
                                <ChevronRight size={16} />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredScenarios.length === 0 && (
                <div className={styles.emptyState}>
                    <Target size={48} />
                    <h3>No scenarios found</h3>
                    <p>Try adjusting your filters or search query</p>
                </div>
            )}
        </div>
    );
}
