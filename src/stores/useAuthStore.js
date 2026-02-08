/**
 * Auth Store
 * Manages user authentication state with Zustand
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/lib/api';

const useAuthStore = create(
    persist(
        (set, get) => ({
            // State
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            // Actions
            setUser: (user) => set({ user, isAuthenticated: !!user }),

            login: async (email, password) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.post('/auth/login', { email, password });
                    api.setToken(response.token);
                    set({
                        user: response.user,
                        isAuthenticated: true,
                        isLoading: false
                    });
                    return response;
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                    throw error;
                }
            },

            register: async (userData) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.post('/auth/register', userData);
                    api.setToken(response.token);
                    set({
                        user: response.user,
                        isAuthenticated: true,
                        isLoading: false
                    });
                    return response;
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                    throw error;
                }
            },

            logout: () => {
                api.logout();
                set({ user: null, isAuthenticated: false, error: null });
            },

            fetchProfile: async () => {
                set({ isLoading: true });
                try {
                    const user = await api.get('/auth/me');
                    set({ user, isAuthenticated: true, isLoading: false });
                    return user;
                } catch (error) {
                    set({ user: null, isAuthenticated: false, isLoading: false });
                    throw error;
                }
            },

            updateProfile: async (updates) => {
                set({ isLoading: true, error: null });
                try {
                    const user = await api.put('/auth/profile', updates);
                    set({ user, isLoading: false });
                    return user;
                } catch (error) {
                    set({ error: error.message, isLoading: false });
                    throw error;
                }
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'ivector-auth',
            partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
        }
    )
);

export default useAuthStore;
