'use client';

import { useState, useMemo } from 'react';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { motion } from 'framer-motion';
import { Search, Filter, Users, ShieldAlert, Globe, Activity, Mail } from 'lucide-react';

const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      role
      country
      createdAt
    }
  }
`;

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  country: string;
  createdAt: string;
}

const roleColors: Record<string, { bg: string, text: string }> = {
  ADMIN: { bg: 'rgba(239, 68, 68, 0.15)', text: '#ef4444' },
  MANAGER: { bg: 'rgba(99, 102, 241, 0.15)', text: '#6366f1' },
  MEMBER: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10b981' },
};

const countryColors: Record<string, { bg: string, text: string }> = {
  USA: { bg: 'rgba(56, 189, 248, 0.15)', text: '#38bdf8' },
  INDIA: { bg: 'rgba(245, 158, 11, 0.15)', text: '#f59e0b' },
};

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');

  const { data, loading, error } = useQuery<{ users: UserItem[] }>(GET_USERS, {
    fetchPolicy: 'network-only' // Ensure fresh operational data
  });

  const filteredUsers = useMemo(() => {
    if (!data?.users) return [];
    return data.users.filter(user => {
      const matchSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRole = roleFilter ? user.role === roleFilter : true;
      const matchCountry = countryFilter ? user.country === countryFilter : true;
      return matchSearch && matchRole && matchCountry;
    });
  }, [data, searchTerm, roleFilter, countryFilter]);

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between' }}>
              <div className="skeleton" style={{ width: '30%', height: '24px' }}></div>
              <div className="skeleton" style={{ width: '40%', height: '24px' }}></div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <Activity size={48} className="text-muted" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ color: '#ef4444', marginBottom: '8px' }}>Failed to load directory</h3>
          <p className="text-muted">{error.message}</p>
        </div>
      );
    }

    if (!data?.users || data.users.length === 0) {
      return (
        <div className="glass-panel" style={{ padding: '80px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
           <Users size={48} className="text-muted" style={{ marginBottom: '16px' }} />
           <h3 className="text-muted" style={{ fontSize: '1.25rem' }}>No users found</h3>
        </div>
      );
    }

    if (filteredUsers.length === 0) {
      return (
        <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center' }}>
           <h3 className="text-muted" style={{ fontSize: '1.25rem' }}>No users match your criteria</h3>
        </div>
      );
    }

    return (
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Identity</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Role</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Region</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, i) => {
                const rStyle = roleColors[user.role] || { bg: 'rgba(255,255,255,0.1)', text: '#fff' };
                const cStyle = countryColors[user.country] || { bg: 'rgba(255,255,255,0.1)', text: '#fff' };

                return (
                  <motion.tr 
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                  >
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontWeight: 'bold', fontSize: '1rem', color: 'var(--text-primary)' }}>{user.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.name}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            <Mail size={12} /> {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: rStyle.bg, color: rStyle.text, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                        <ShieldAlert size={12} /> {user.role}
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: cStyle.bg, color: cStyle.text, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                        <Globe size={12} /> {user.country}
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div style={{ paddingBottom: '40px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>User Operations</h1>
          <p className="text-muted">Global directory for identity and access monitoring.</p>
        </div>

        {/* Global Filter Bar */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 300px', background: 'rgba(0,0,0,0.2)', padding: '0 16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search users by name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', outline: 'none', padding: '12px 0' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)', padding: '0 12px' }}>
              <Filter size={14} className="text-muted" style={{ marginRight: '8px' }} />
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', padding: '10px 0', outline: 'none', cursor: 'pointer' }}>
                <option value="" style={{ background: '#121214' }}>All Roles</option>
                <option value="ADMIN" style={{ background: '#121214' }}>Admin</option>
                <option value="MANAGER" style={{ background: '#121214' }}>Manager</option>
                <option value="MEMBER" style={{ background: '#121214' }}>Member</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)', padding: '0 12px' }}>
              <Filter size={14} className="text-muted" style={{ marginRight: '8px' }} />
              <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', padding: '10px 0', outline: 'none', cursor: 'pointer' }}>
                <option value="" style={{ background: '#121214' }}>All Regions</option>
                <option value="USA" style={{ background: '#121214' }}>USA</option>
                <option value="INDIA" style={{ background: '#121214' }}>India</option>
              </select>
            </div>
          </div>
        </div>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}
