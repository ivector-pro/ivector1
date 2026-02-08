/**
 * Alerts Store
 * Manages alerts, logs, and SOC tool data with Zustand
 */

import { create } from 'zustand';
import api from '@/lib/api';

const useAlertsStore = create((set, get) => ({
    // State
    alerts: [],
    siemLogs: [],
    edrEvents: [],
    firewallLogs: [],
    selectedAlert: null,
    filters: {
        severity: [],
        status: [],
        timeRange: '24h',
        search: '',
    },
    isLoading: false,
    error: null,

    // Pagination
    page: 1,
    pageSize: 20,
    totalCount: 0,

    // Actions
    setAlerts: (alerts) => set({ alerts }),

    setSelectedAlert: (alert) => set({ selectedAlert: alert }),

    fetchAlerts: async (params = {}) => {
        set({ isLoading: true, error: null });
        try {
            const state = get();
            const response = await api.get('/api/alerts', {
                page: params.page || state.page,
                page_size: params.pageSize || state.pageSize,
                severity: state.filters.severity.join(','),
                status: state.filters.status.join(','),
                time_range: state.filters.timeRange,
                search: state.filters.search,
            });

            set({
                alerts: response.alerts || response,
                totalCount: response.total || response.length,
                isLoading: false,
            });

            return response;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    fetchSIEMLogs: async (params = {}) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.get('/api/siem/logs', params);
            set({
                siemLogs: response.logs || response,
                totalCount: response.total || response.length,
                isLoading: false,
            });
            return response;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    fetchEDREvents: async (params = {}) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.get('/api/edr/events', params);
            set({
                edrEvents: response.events || response,
                isLoading: false,
            });
            return response;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    fetchFirewallLogs: async (params = {}) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.get('/api/firewall/logs', params);
            set({
                firewallLogs: response.logs || response,
                isLoading: false,
            });
            return response;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    setFilters: (filters) => set(state => ({
        filters: { ...state.filters, ...filters },
        page: 1, // Reset to first page when filters change
    })),

    setPage: (page) => set({ page }),

    setPageSize: (pageSize) => set({ pageSize, page: 1 }),

    updateAlertStatus: async (alertId, status) => {
        try {
            await api.put(`/api/alerts/${alertId}`, { status });
            set(state => ({
                alerts: state.alerts.map(a =>
                    a.id === alertId ? { ...a, status } : a
                ),
            }));
        } catch (error) {
            set({ error: error.message });
            throw error;
        }
    },

    clearError: () => set({ error: null }),

    reset: () => set({
        alerts: [],
        siemLogs: [],
        edrEvents: [],
        firewallLogs: [],
        selectedAlert: null,
        filters: {
            severity: [],
            status: [],
            timeRange: '24h',
            search: '',
        },
        page: 1,
        error: null,
    }),
}));

export default useAlertsStore;
