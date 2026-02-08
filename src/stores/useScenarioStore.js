/**
 * Scenario Store
 * Manages scenario generation and state with Zustand
 */

import { create } from 'zustand';
import api from '@/lib/api';

const useScenarioStore = create((set, get) => ({
    // State
    currentScenario: null,
    scenarios: [],
    isGenerating: false,
    isLoading: false,
    error: null,

    // Investigation state
    userActions: [],
    investigationNotes: '',
    startTime: null,
    endTime: null,

    // Evaluation state
    evaluation: null,
    isEvaluating: false,

    // Actions
    generateScenario: async (options = {}) => {
        set({ isGenerating: true, error: null });
        try {
            const scenario = await api.post('/api/generate-scenario', {
                difficulty: options.difficulty || 'medium',
                attack_type: options.attackType,
                experience_level: options.experienceLevel || 'intermediate',
            });

            set({
                currentScenario: scenario,
                isGenerating: false,
                userActions: [],
                investigationNotes: '',
                startTime: new Date().toISOString(),
                endTime: null,
                evaluation: null,
            });

            return scenario;
        } catch (error) {
            set({ error: error.message, isGenerating: false });
            throw error;
        }
    },

    generateAlertQueue: async (options = {}) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/api/generate-queue', {
                count: options.count || 5,
                difficulty: options.difficulty || 'mixed',
            });

            set({
                scenarios: response.alerts || [],
                isLoading: false,
            });

            return response;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    setCurrentScenario: (scenario) => {
        set({
            currentScenario: scenario,
            userActions: [],
            investigationNotes: '',
            startTime: new Date().toISOString(),
            endTime: null,
            evaluation: null,
        });
    },

    addUserAction: (action) => {
        set(state => ({
            userActions: [
                ...state.userActions,
                {
                    ...action,
                    timestamp: new Date().toISOString(),
                }
            ]
        }));
    },

    setInvestigationNotes: (notes) => set({ investigationNotes: notes }),

    submitInvestigation: async (submission) => {
        set({ isEvaluating: true, error: null, endTime: new Date().toISOString() });
        try {
            const state = get();

            const payload = {
                scenario_id: state.currentScenario?.id,
                scenario: state.currentScenario,
                user_actions: state.userActions,
                triage_decision: submission.triageDecision,
                severity_assessment: submission.severityAssessment,
                investigation_notes: state.investigationNotes,
                response_actions: submission.responseActions,
                time_spent: state.startTime
                    ? Math.floor((new Date() - new Date(state.startTime)) / 1000)
                    : 0,
            };

            const evaluation = await api.post('/api/evaluate', payload);

            set({
                evaluation,
                isEvaluating: false,
            });

            return evaluation;
        } catch (error) {
            set({ error: error.message, isEvaluating: false });
            throw error;
        }
    },

    getCoachingNotes: async () => {
        const state = get();
        if (!state.evaluation) return null;

        try {
            const coaching = await api.post('/api/coaching', {
                scenario: state.currentScenario,
                evaluation: state.evaluation,
                user_actions: state.userActions,
            });
            return coaching;
        } catch (error) {
            console.error('Failed to get coaching notes:', error);
            return null;
        }
    },

    getIdealResponse: async () => {
        const state = get();
        if (!state.currentScenario) return null;

        try {
            const ideal = await api.post('/api/ideal-response', {
                scenario: state.currentScenario,
            });
            return ideal;
        } catch (error) {
            console.error('Failed to get ideal response:', error);
            return null;
        }
    },

    resetScenario: () => set({
        currentScenario: null,
        userActions: [],
        investigationNotes: '',
        startTime: null,
        endTime: null,
        evaluation: null,
        error: null,
    }),

    clearError: () => set({ error: null }),
}));

export default useScenarioStore;
