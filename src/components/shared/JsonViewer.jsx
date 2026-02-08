'use client';

/**
 * JsonViewer Component
 * Display JSON with syntax highlighting and copy functionality
 */

import { useState } from 'react';
import { Copy, Check, ChevronRight, ChevronDown } from 'lucide-react';
import styles from './JsonViewer.module.css';

export default function JsonViewer({
    data,
    initialExpanded = true,
    maxHeight = '400px',
}) {
    const [copied, setCopied] = useState(false);
    const [expanded, setExpanded] = useState(initialExpanded);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const formatJson = (obj, indent = 0) => {
        if (obj === null) return <span className={styles.null}>null</span>;
        if (obj === undefined) return <span className={styles.undefined}>undefined</span>;
        if (typeof obj === 'boolean') return <span className={styles.boolean}>{String(obj)}</span>;
        if (typeof obj === 'number') return <span className={styles.number}>{obj}</span>;
        if (typeof obj === 'string') return <span className={styles.string}>"{obj}"</span>;

        if (Array.isArray(obj)) {
            if (obj.length === 0) return <span className={styles.bracket}>[]</span>;
            return (
                <>
                    <span className={styles.bracket}>[</span>
                    <div style={{ marginLeft: 16 }}>
                        {obj.map((item, i) => (
                            <div key={i}>
                                {formatJson(item, indent + 1)}
                                {i < obj.length - 1 && ','}
                            </div>
                        ))}
                    </div>
                    <span className={styles.bracket}>]</span>
                </>
            );
        }

        if (typeof obj === 'object') {
            const entries = Object.entries(obj);
            if (entries.length === 0) return <span className={styles.bracket}>{'{}'}</span>;
            return (
                <>
                    <span className={styles.bracket}>{'{'}</span>
                    <div style={{ marginLeft: 16 }}>
                        {entries.map(([key, value], i) => (
                            <div key={key}>
                                <span className={styles.key}>"{key}"</span>
                                <span className={styles.colon}>: </span>
                                {formatJson(value, indent + 1)}
                                {i < entries.length - 1 && ','}
                            </div>
                        ))}
                    </div>
                    <span className={styles.bracket}>{'}'}</span>
                </>
            );
        }

        return String(obj);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button
                    className={styles.expandButton}
                    onClick={() => setExpanded(!expanded)}
                >
                    {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <span>JSON</span>
                </button>
                <button className={styles.copyButton} onClick={handleCopy}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
            </div>

            {expanded && (
                <pre className={styles.content} style={{ maxHeight }}>
                    <code>{formatJson(data)}</code>
                </pre>
            )}
        </div>
    );
}
