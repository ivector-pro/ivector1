'use client';

/**
 * SearchInput Component
 * Search input with debounced search and clear button
 */

import { useState, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import styles from './SearchInput.module.css';

export default function SearchInput({
    placeholder = 'Search...',
    value = '',
    onChange,
    onSearch,
    debounceMs = 300,
    autoFocus = false,
    fullWidth = false,
}) {
    const [localValue, setLocalValue] = useState(value);

    // Sync with external value
    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    // Debounced search
    useEffect(() => {
        if (!onSearch) return;

        const timer = setTimeout(() => {
            onSearch(localValue);
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [localValue, debounceMs, onSearch]);

    const handleChange = (e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);
        onChange?.(newValue);
    };

    const handleClear = () => {
        setLocalValue('');
        onChange?.('');
        onSearch?.('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            onSearch?.(localValue);
        }
        if (e.key === 'Escape') {
            handleClear();
        }
    };

    return (
        <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''}`}>
            <Search className={styles.icon} size={18} />
            <input
                type="text"
                className={styles.input}
                placeholder={placeholder}
                value={localValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                autoFocus={autoFocus}
            />
            {localValue && (
                <button
                    className={styles.clearButton}
                    onClick={handleClear}
                    aria-label="Clear search"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
}
