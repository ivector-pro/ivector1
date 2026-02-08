'use client';

/**
 * Scenario Detail Page
 * Shows scenario details and allows starting the scenario
 */

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Play,
    ArrowLeft,
    Clock,
    Target,
    Award,
    Shield,
    AlertTriangle,
    CheckCircle,
    Users,
    BookOpen,
    Loader2
} from 'lucide-react';
import { useScenarioStore } from '@/stores';
import styles from './detail.module.css';

// Mock scenarios (same as list page - in production, fetch from API)
const mockScenarios = [
    {
        id: '1',
        title: 'Ransomware Attack Investigation',
        description: 'Investigate a potential ransomware infection across multiple endpoints. Analyze EDR data, correlate SIEM logs, and take containment actions to prevent further spread.',
        type: 'ransomware',
        difficulty: 'intermediate',
        duration: '30-45 min',
        mitreTactics: ['Initial Access', 'Execution', 'Impact'],
        mitreTechniques: ['T1566.001', 'T1059.001', 'T1486'],
        completions: 1250,
        avgScore: 78,
        objectives: [
            'Identify the initial infection vector',
            'Determine the scope of affected systems',
            'Collect and preserve critical evidence',
            'Execute containment procedures',
            'Document findings for incident report'
        ],
        tools: ['SIEM', 'EDR', 'Sandbox', 'Firewall', 'Ticketing'],
        briefing: 'At 09:45 UTC, the SOC received multiple alerts indicating potential ransomware activity. Several endpoints are showing suspicious file encryption patterns. Your task is to investigate, contain, and document the incident.',
    },
    {
        id: '2',
        title: 'Phishing Campaign Analysis',
        description: 'Analyze a suspicious email campaign targeting executives. Investigate email headers, identify malicious indicators, and assess the potential impact on the organization.',
        type: 'phishing',
        difficulty: 'beginner',
        duration: '15-25 min',
        mitreTactics: ['Initial Access', 'Collection'],
        mitreTechniques: ['T1566.001', 'T1114'],
        completions: 2100,
        avgScore: 85,
        objectives: [
            'Analyze email headers for suspicious indicators',
            'Identify the sender and infrastructure',
            'Determine if any users clicked malicious links',
            'Block malicious domains and IPs',
            'Create detection rules for similar attacks'
        ],
        tools: ['Email Gateway', 'Threat Intel', 'SIEM', 'Firewall'],
        briefing: 'Several executives have reported suspicious emails claiming to be from HR about a benefits update. The emails contain links to an external site. Analyze the campaign and determine the threat level.',
    },
    {
        id: '3',
        title: 'Advanced Persistent Threat',
        description: 'Hunt for indicators of a sophisticated threat actor in your network. Correlate data across multiple security tools to uncover the full scope of the compromise.',
        type: 'apt',
        difficulty: 'expert',
        duration: '60-90 min',
        mitreTactics: ['Reconnaissance', 'Persistence', 'Lateral Movement', 'Exfiltration'],
        mitreTechniques: ['T1595', 'T1053', 'T1021', 'T1048'],
        completions: 456,
        avgScore: 62,
        objectives: [
            'Identify initial compromise timeline',
            'Map lateral movement paths',
            'Discover persistence mechanisms',
            'Identify exfiltrated data',
            'Attribute to known threat actor if possible'
        ],
        tools: ['SIEM', 'EDR', 'Network Monitor', 'Threat Intel', 'Terminal'],
        briefing: 'Intelligence suggests a nation-state actor may have compromised your network months ago. Your mission is to hunt for indicators of compromise and map the full extent of the breach.',
    },
    {
        id: '4',
        title: 'Malware Outbreak Response',
        description: 'Respond to an active malware outbreak. Contain affected systems, identify patient zero, and coordinate the incident response effort.',
        type: 'malware',
        difficulty: 'advanced',
        duration: '45-60 min',
        mitreTactics: ['Execution', 'Defense Evasion', 'Command and Control'],
        mitreTechniques: ['T1059', 'T1027', 'T1071'],
        completions: 890,
        avgScore: 71,
        objectives: [
            'Identify and isolate infected systems',
            'Determine malware family and capabilities',
            'Find patient zero and infection vector',
            'Block C2 communications',
            'Coordinate remediation across teams'
        ],
        tools: ['EDR', 'SIEM', 'Sandbox', 'Firewall', 'Ticketing', 'SOAR'],
        briefing: 'Multiple endpoints are exhibiting signs of malware infection with active command and control traffic. The infection is spreading. You must act quickly to contain the outbreak.',
    },
];

const difficultyColors = {
    beginner: '#00ff88',
    intermediate: '#ffd700',
    advanced: '#ff8c00',
    expert: '#ff3366',
};

export default function ScenarioDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { setCurrentScenario } = useScenarioStore();
    const [scenario, setScenario] = useState(null);
    const [loading, setLoading] = useState(true);
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Find scenario from mock data (in production, fetch from API)
        const found = mockScenarios.find(s => s.id === params.id);
        if (found) {
            setScenario(found);
        } else {
            setError('Scenario not found');
        }
        setLoading(false);
    }, [params.id]);

    const handleStartScenario = async () => {
        setStarting(true);
        try {
            // Set the scenario in the store before navigating
            setCurrentScenario({
                ...scenario,
                id: scenario.id,
                alert_title: scenario.title,
                alert_description: scenario.description,
                severity: scenario.difficulty === 'expert' ? 'critical' :
                    scenario.difficulty === 'advanced' ? 'high' :
                        scenario.difficulty === 'intermediate' ? 'medium' : 'low',
                mitre_technique: scenario.mitreTechniques?.[0] || 'T1486',
                indicators: [
                    'Suspicious process execution detected',
                    'Unusual network traffic pattern',
                    'Potential data exfiltration indicators'
                ],
                affected_systems: ['WORKSTATION-01', 'SERVER-DC01', 'FILE-SERVER-02'],
            });
            router.push('/scenarios/active');
        } catch (err) {
            setError('Failed to start scenario');
            setStarting(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <Loader2 size={32} className={styles.spinner} />
                <p>Loading scenario...</p>
            </div>
        );
    }

    if (error || !scenario) {
        return (
            <div className={styles.error}>
                <AlertTriangle size={48} />
                <h2>{error || 'Scenario not found'}</h2>
                <Link href="/scenarios" className={styles.backLink}>
                    <ArrowLeft size={18} />
                    Back to Scenarios
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            {/* Back Navigation */}
            <Link href="/scenarios" className={styles.backLink}>
                <ArrowLeft size={18} />
                Back to Scenarios
            </Link>

            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <span
                        className={styles.difficultyBadge}
                        style={{
                            color: difficultyColors[scenario.difficulty],
                            borderColor: difficultyColors[scenario.difficulty]
                        }}
                    >
                        {scenario.difficulty}
                    </span>
                    <span className={styles.typeBadge}>{scenario.type}</span>
                </div>
                <h1>{scenario.title}</h1>
                <p className={styles.description}>{scenario.description}</p>

                <div className={styles.meta}>
                    <span><Clock size={16} /> {scenario.duration}</span>
                    <span><Users size={16} /> {scenario.completions.toLocaleString()} completed</span>
                    <span><Award size={16} /> {scenario.avgScore}% avg score</span>
                </div>
            </header>

            {/* Content Grid */}
            <div className={styles.content}>
                {/* Briefing */}
                <section className={styles.section}>
                    <h2><BookOpen size={20} /> Mission Briefing</h2>
                    <div className={styles.briefing}>
                        <p>{scenario.briefing}</p>
                    </div>
                </section>

                {/* Objectives */}
                <section className={styles.section}>
                    <h2><Target size={20} /> Objectives</h2>
                    <ul className={styles.objectives}>
                        {scenario.objectives.map((obj, i) => (
                            <li key={i}>
                                <CheckCircle size={16} />
                                <span>{obj}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* MITRE ATT&CK */}
                <section className={styles.section}>
                    <h2><Shield size={20} /> MITRE ATT&CK Coverage</h2>
                    <div className={styles.mitre}>
                        <div className={styles.mitreGroup}>
                            <h4>Tactics</h4>
                            <div className={styles.tags}>
                                {scenario.mitreTactics.map((tactic, i) => (
                                    <span key={i} className={styles.tacticTag}>{tactic}</span>
                                ))}
                            </div>
                        </div>
                        <div className={styles.mitreGroup}>
                            <h4>Techniques</h4>
                            <div className={styles.tags}>
                                {scenario.mitreTechniques.map((tech, i) => (
                                    <span key={i} className={styles.techTag}>{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tools */}
                <section className={styles.section}>
                    <h2>🛠️ Tools Available</h2>
                    <div className={styles.tools}>
                        {scenario.tools.map((tool, i) => (
                            <span key={i} className={styles.toolTag}>{tool}</span>
                        ))}
                    </div>
                </section>
            </div>

            {/* Start Button */}
            <div className={styles.actions}>
                <button
                    className={styles.startBtn}
                    onClick={handleStartScenario}
                    disabled={starting}
                >
                    {starting ? (
                        <>
                            <Loader2 size={20} className={styles.spinner} />
                            Starting...
                        </>
                    ) : (
                        <>
                            <Play size={20} />
                            Start Scenario
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
