/**
 * Command Center Layout
 * Wraps all SOC dashboard pages with the SOC layout
 */

import { SOCLayout } from '@/components/soc';
import { AuthGuard } from '@/components/auth';

export default function CommandCenterLayout({ children }) {
    return (
        <AuthGuard>
            <SOCLayout>
                {children}
            </SOCLayout>
        </AuthGuard>
    );
}
