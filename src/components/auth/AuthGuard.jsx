'use client';

/**
 * AuthGuard Component
 * Protects routes that require authentication
 */

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import api from '@/lib/api';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function AuthGuard({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            // Skip auth check for public routes
            const publicRoutes = ['/', '/login', '/register'];
            if (publicRoutes.includes(pathname)) {
                setIsLoading(false);
                setIsAuthenticated(true);
                return;
            }

            // Check if user has valid token
            if (!api.isAuthenticated()) {
                router.push('/login');
                return;
            }

            try {
                // Verify token with backend
                await api.get('/auth/me');
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Auth check failed:', error);
                api.logout();
                router.push('/login');
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [pathname, router]);

    if (isLoading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#0a0a0f',
            }}>
                <LoadingSpinner size="lg" message="Verifying access..." />
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return children;
}
