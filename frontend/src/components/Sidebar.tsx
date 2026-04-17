'use client';

import Link from 'next/link';
import { useAuthStore } from '../lib/auth-store';
import { useUiStore } from '../lib/ui-store';
import { LogOut, ShoppingBag, LayoutDashboard, FileText, CreditCard, Users, Store, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const { user, logout } = useAuthStore();
  const { isSidebarOpen, closeSidebar } = useUiStore();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const navItems = [
    { label: 'Restaurants', icon: Store, href: '/restaurants', roles: ['ADMIN', 'MANAGER', 'MEMBER'] },
    { label: 'Orders', icon: ShoppingBag, href: '/orders', roles: ['ADMIN', 'MANAGER', 'MEMBER'] },
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', roles: ['ADMIN', 'MANAGER'] },
    { label: 'Payments', icon: CreditCard, href: '/payments', roles: ['ADMIN'] },
    { label: 'Users', icon: Users, href: '/users', roles: ['ADMIN'] },
    { label: 'Audit Logs', icon: FileText, href: '/audit-logs', roles: ['ADMIN'] },
  ];

  return (
    <>
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h1 className="text-gradient" style={{ fontSize: '1.5rem', margin: 0 }}>
              Slooze.
            </h1>
            <button className="mobile-only btn btn-secondary" style={{ padding: '6px' }} onClick={closeSidebar}>
              <X size={20} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {navItems.filter(i => i.roles.includes(user?.role || '')).map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }} onClick={closeSidebar}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                    borderRadius: '12px',
                    color: isActive ? '#fff' : 'var(--text-secondary)',
                    background: isActive ? 'var(--accent-primary)' : 'transparent',
                    transition: 'all 0.2s',
                    boxShadow: isActive ? '0 4px 14px 0 var(--accent-glow)' : 'none'
                  }}>
                    <Icon size={20} />
                    <span style={{ fontWeight: 500 }}>{item.label}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
        
        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
          <div style={{ paddingBottom: '16px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>{user?.name}</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {user?.role && <span className="badge badge-role">{user.role}</span>}
              {user?.country && <span className="badge badge-country">{user.country}</span>}
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary w-full" style={{ justifyContent: 'flex-start' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
      {isSidebarOpen && (
        <div className="sidebar-overlay mobile-only" onClick={closeSidebar} />
      )}
    </>
  );
}
