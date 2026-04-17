'use client';

import { useState, useMemo } from 'react';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldAlert, ChevronDown, User, Globe, Tag, Filter, Activity } from 'lucide-react';

const GET_AUDIT_LOGS = gql`
  query GetAuditLogs {
    auditLogs {
      id
      action
      metadata
      createdAt
      user {
        id
        name
        email
        role
        country
      }
    }
  }
`;

interface AuditLog {
  id: string;
  action: string;
  metadata: Record<string, any> | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    country: string;
  } | null;
}

const roleColors: Record<string, { bg: string, text: string }> = {
  ADMIN: { bg: 'rgba(239, 68, 68, 0.1)', text: '#ef4444' }, // Red
  MANAGER: { bg: 'rgba(99, 102, 241, 0.1)', text: '#6366f1' }, // Indigo
  MEMBER: { bg: 'rgba(16, 185, 129, 0.1)', text: '#10b981' }, // Emerald
};

const countryColors: Record<string, { bg: string, text: string }> = {
  USA: { bg: 'rgba(56, 189, 248, 0.1)', text: '#38bdf8' }, // Sky
  INDIA: { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b' }, // Amber
};

export default function AuditLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const { data, loading, error } = useQuery<{ auditLogs: AuditLog[] }>(GET_AUDIT_LOGS, {
    fetchPolicy: 'network-only' // Always get freshest logs
  });

  const filteredLogs = useMemo(() => {
    if (!data?.auditLogs) return [];
    return data.auditLogs.filter(log => {
      const matchSearch = log.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.user?.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.action.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRole = roleFilter ? log.user?.role === roleFilter : true;
      const matchCountry = countryFilter ? log.user?.country === countryFilter : true;
      const matchAction = actionFilter ? log.action === actionFilter : true;
      return matchSearch && matchRole && matchCountry && matchAction;
    });
  }, [data, searchTerm, roleFilter, countryFilter, actionFilter]);

  // Derived unique options for filters
  const uniqueActions = useMemo(() => {
    if (!data?.auditLogs) return [];
    return Array.from(new Set(data.auditLogs.map(l => l.action))).sort();
  }, [data]);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // prevent accordion toggle if clicking a specific nested interactive element if added later
    if (target.closest('button.prevent-toggle')) return;
    setExpandedLogId(prev => prev === id ? null : id);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="glass-panel" style={{ padding: '24px' }}>
              <div className="skeleton" style={{ width: '100%', height: '20px', marginBottom: '16px' }}></div>
              <div className="skeleton" style={{ width: '60%', height: '16px' }}></div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <ShieldAlert size={48} className="text-muted" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ color: '#ef4444', marginBottom: '8px' }}>Failed to load Audit Logs</h3>
          <p className="text-muted">{error.message}</p>
        </div>
      );
    }

    if (!data?.auditLogs || data.auditLogs.length === 0) {
      return (
        <div className="glass-panel" style={{ padding: '80px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
           <Activity size={48} className="text-muted" style={{ marginBottom: '16px' }} />
           <h3 className="text-muted" style={{ fontSize: '1.25rem' }}>No System Activity Detected</h3>
        </div>
      );
    }

    if (filteredLogs.length === 0) {
      return (
        <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center' }}>
           <h3 className="text-muted" style={{ fontSize: '1.25rem' }}>No logs match your filters</h3>
        </div>
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredLogs.map((log) => {
          const isExpanded = expandedLogId === log.id;
          const uRole = log.user?.role || 'UNKNOWN';
          const uCountry = log.user?.country || 'UNKNOWN';
          
          const roleStyle = roleColors[uRole] || { bg: 'rgba(255,255,255,0.1)', text: '#fff' };
          const countryStyle = countryColors[uCountry] || { bg: 'rgba(255,255,255,0.1)', text: '#fff' };

          return (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel"
              style={{ overflow: 'hidden', cursor: 'pointer', padding: 0 }}
              onClick={(e) => toggleExpand(log.id, e)}
              whileHover={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
            >
              <div style={{ padding: '20px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
                
                {/* Actor Info */}
                <div style={{ flex: '1 1 250px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={20} className="text-muted" />
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{log.user?.name || 'System Account'}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{log.user?.email || 'N/A'}</span>
                  </div>
                </div>

                {/* Identity Badges */}
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: roleStyle.bg, color: roleStyle.text, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600 }}>
                    <ShieldAlert size={12} /> {uRole}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: countryStyle.bg, color: countryStyle.text, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600 }}>
                    <Globe size={12} /> {uCountry}
                  </div>
                </div>

                {/* Event Type & Time */}
                <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '4px' }}>
                    <Tag size={14} className="text-muted" /> {log.action}
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {new Date(log.createdAt).toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>

                {/* Expansion Indicator */}
                <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                  <ChevronDown size={20} className="text-muted" />
                </motion.div>
              </div>

              {/* Collapsed JSON Preview Drawer */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div style={{ padding: '24px', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--border-color)' }}>
                      <h4 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Event Metadata Payload</h4>
                      <div style={{ 
                        background: 'rgba(0,0,0,0.5)', 
                        padding: '16px', 
                        borderRadius: '8px', 
                        border: '1px solid rgba(255,255,255,0.05)',
                        fontFamily: 'monospace',
                        fontSize: '0.85rem',
                        color: '#a5b4fc',
                        overflowX: 'auto'
                      }}>
                        {log.metadata ? (
                          <pre style={{ margin: 0 }}>{JSON.stringify(log.metadata, null, 2)}</pre>
                        ) : (
                          <span style={{ color: 'var(--text-secondary)' }}>No additional metadata provided for this event.</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div style={{ paddingBottom: '40px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Audit Logs</h1>
          <p className="text-muted">Enterprise observability and immutable system activity records.</p>
        </div>

        {/* Global Filter Bar */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 300px', background: 'rgba(0,0,0,0.2)', padding: '0 16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search by actor name, email, or action..." 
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

            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)', padding: '0 12px' }}>
              <Filter size={14} className="text-muted" style={{ marginRight: '8px' }} />
              <select value={actionFilter} onChange={(e) => setActionFilter(e.target.value)} style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', padding: '10px 0', outline: 'none', cursor: 'pointer' }}>
                <option value="" style={{ background: '#121214' }}>All Actions</option>
                {uniqueActions.map(action => (
                  <option key={action} value={action} style={{ background: '#121214' }}>{action}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}
