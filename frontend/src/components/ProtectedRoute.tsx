'use client';

import { useAuthStore } from '../lib/auth-store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const { user, token } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    if (!token || !user) {
      router.push('/login');
    } else if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.push('/restaurants');
    }
  }, [user, token, router, allowedRoles, mounted]);

  if (!mounted || !token || !user) {
    return <div className="flex items-center justify-center flex-col h-screen"><div className="skeleton" style={{width: 50, height: 50, borderRadius: '50%'}}></div></div>;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}
