'use client';

/**
 * Help Page
 * Documentation and support resources
 */

import {
    HelpCircle,
    Book,
    MessageCircle,
    ExternalLink,
    Mail,
    Github,
    FileText,
    Video,
    Shield
} from 'lucide-react';
import styles from './help.module.css';

const resources = [
    {
        category: 'Getting Started',
        items: [
            { title: 'Quick Start Guide', desc: 'Learn the basics in 5 minutes', icon: Book, link: '#' },
            { title: 'Video Tutorials', desc: 'Watch step-by-step walkthroughs', icon: Video, link: '#' },
            { title: 'Scenarios Overview', desc: 'Understanding incident scenarios', icon: Shield, link: '#' },
        ]
    },
    {
        category: 'SOC Tools',
        items: [
            { title: 'SIEM Documentation', desc: 'Log analysis and correlation', icon: FileText, link: '#' },
            { title: 'EDR Guide', desc: 'Endpoint detection and response', icon: FileText, link: '#' },
            { title: 'SOAR Playbooks', desc: 'Automation and orchestration', icon: FileText, link: '#' },
        ]
    },
    {
        category: 'Support',
        items: [
            { title: 'Report an Issue', desc: 'Found a bug? Let us know', icon: MessageCircle, link: '#' },
            { title: 'Feature Request', desc: 'Suggest new features', icon: Mail, link: '#' },
            { title: 'GitHub Repository', desc: 'View source code', icon: Github, link: '#' },
        ]
    },
];

const faqs = [
    {
        question: 'How do I start a training scenario?',
        answer: 'Navigate to the Scenarios page from the sidebar, select a scenario type and difficulty, then click "Generate Scenario" to begin your investigation.'
    },
    {
        question: 'How is my score calculated?',
        answer: 'Your score is based on investigation accuracy, time taken, proper use of SOC tools, and the quality of your triage decisions. The AI evaluator provides detailed feedback.'
    },
    {
        question: 'Can I use this with my own backend?',
        answer: 'Yes! Go to Settings > API Config and enter your Colab ngrok URL. The frontend will proxy all requests through your custom backend.'
    },
    {
        question: 'What is the difference between SIEM and EDR?',
        answer: 'SIEM (Security Information and Event Management) aggregates and analyzes logs from multiple sources. EDR (Endpoint Detection and Response) focuses on endpoint-level threat detection and response.'
    },
];

export default function HelpPage() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Help Center</h1>
                    <p>Documentation, tutorials, and support resources</p>
                </div>
            </header>

            {/* Search */}
            <div className={styles.searchSection}>
                <div className={styles.searchBox}>
                    <HelpCircle size={20} />
                    <input type="text" placeholder="Search help articles..." />
                </div>
            </div>

            {/* Resources Grid */}
            <div className={styles.resourcesGrid}>
                {resources.map((section) => (
                    <div key={section.category} className={styles.resourceSection}>
                        <h2>{section.category}</h2>
                        <div className={styles.resourceList}>
                            {section.items.map((item) => (
                                <a key={item.title} href={item.link} className={styles.resourceCard}>
                                    <div className={styles.resourceIcon}>
                                        <item.icon size={20} />
                                    </div>
                                    <div className={styles.resourceContent}>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
                                    </div>
                                    <ExternalLink size={16} className={styles.externalIcon} />
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* FAQs */}
            <div className={styles.faqSection}>
                <h2>Frequently Asked Questions</h2>
                <div className={styles.faqList}>
                    {faqs.map((faq, i) => (
                        <details key={i} className={styles.faqItem}>
                            <summary>{faq.question}</summary>
                            <p>{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>

            {/* Contact */}
            <div className={styles.contactSection}>
                <div className={styles.contactCard}>
                    <MessageCircle size={32} />
                    <h3>Still need help?</h3>
                    <p>Our support team is here to assist you</p>
                    <button className={styles.contactBtn}>Contact Support</button>
                </div>
            </div>
        </div>
    );
}
