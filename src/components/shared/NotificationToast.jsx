'use client';

/**
 * NotificationToast Component
 * Toast notifications with auto-dismiss and stacking
 */

import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import styles from './NotificationToast.module.css';

// Context for toast management
const ToastContext = createContext(null);

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((toast) => {
        const id = Date.now() + Math.random();
        const newToast = {
            id,
            duration: 5000,
            ...toast,
        };

        setToasts(prev => [...prev, newToast]);

        if (newToast.duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, newToast.duration);
        }

        return id;
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const toast = {
        show: addToast,
        success: (message, options = {}) => addToast({ message, type: 'success', ...options }),
        error: (message, options = {}) => addToast({ message, type: 'error', ...options }),
        warning: (message, options = {}) => addToast({ message, type: 'warning', ...options }),
        info: (message, options = {}) => addToast({ message, type: 'info', ...options }),
        dismiss: removeToast,
        dismissAll: () => setToasts([]),
    };

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <ToastContainer toasts={toasts} onDismiss={removeToast} />
        </ToastContext.Provider>
    );
}

function ToastContainer({ toasts, onDismiss }) {
    return (
        <div className={styles.container}>
            {toasts.map(toast => (
                <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
            ))}
        </div>
    );
}

const ICONS = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
};

function Toast({ toast, onDismiss }) {
    const Icon = ICONS[toast.type] || Info;

    return (
        <div className={`${styles.toast} ${styles[toast.type]}`}>
            <Icon className={styles.icon} size={18} />
            <span className={styles.message}>{toast.message}</span>
            <button
                className={styles.dismissButton}
                onClick={() => onDismiss(toast.id)}
            >
                <X size={16} />
            </button>
        </div>
    );
}

export default NotificationToast;

function NotificationToast() {
    return null; // Container is rendered by provider
}
