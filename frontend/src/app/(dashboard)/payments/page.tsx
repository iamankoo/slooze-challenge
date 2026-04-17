'use client';

import { useState } from 'react';
import { gql } from '@apollo/client';
import { useQuery, useMutation } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { CreditCard, Plus, Trash2, Edit2, AlertCircle, CheckCircle2, ShieldCheck, User } from 'lucide-react';
import { useAuthStore } from '../../../lib/auth-store';

const GET_PAYMENT_METHODS = gql`
  query GetPaymentMethods {
    paymentMethods {
      id
      brand
      cardLast4
      cardHolderName
      expiryMonth
      expiryYear
    }
  }
`;

const CREATE_PAYMENT_METHOD = gql`
  mutation CreatePaymentMethod(
    $brand: String!
    $cardHolderName: String!
    $cardLast4: String!
    $expiryMonth: Int!
    $expiryYear: Int!
    $userId: String!
  ) {
    createPaymentMethod(
      brand: $brand
      cardHolderName: $cardHolderName
      cardLast4: $cardLast4
      expiryMonth: $expiryMonth
      expiryYear: $expiryYear
      userId: $userId
    ) {
      id
    }
  }
`;

const UPDATE_PAYMENT_METHOD = gql`
  mutation UpdatePaymentMethod(
    $id: String!
    $cardHolderName: String
    $expiryMonth: Int
    $expiryYear: Int
  ) {
    updatePaymentMethod(
      id: $id
      cardHolderName: $cardHolderName
      expiryMonth: $expiryMonth
      expiryYear: $expiryYear
    ) {
      id
    }
  }
`;

const DELETE_PAYMENT_METHOD = gql`
  mutation DeletePaymentMethod($id: String!) {
    deletePaymentMethod(id: $id) {
      id
    }
  }
`;

interface PaymentMethod {
  id: string;
  brand: string;
  cardLast4: string;
  cardHolderName: string;
  expiryMonth: number;
  expiryYear: number;
}

export default function PaymentsPage() {
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [brand, setBrand] = useState('Visa');
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');

  const { data, loading, error, refetch } = useQuery<{ paymentMethods: PaymentMethod[] }>(GET_PAYMENT_METHODS, {
    fetchPolicy: 'network-only'
  });

  const [createMethod, { loading: creating }] = useMutation(CREATE_PAYMENT_METHOD, {
    onCompleted: () => {
      toast.success('Payment method added successfully');
      closeModal();
      refetch();
    },
    onError: (err) => toast.error(err.message)
  });

  const [updateMethod, { loading: updating }] = useMutation(UPDATE_PAYMENT_METHOD, {
    onCompleted: () => {
      toast.success('Payment method updated successfully');
      closeModal();
      refetch();
    },
    onError: (err) => toast.error(err.message)
  });

  const [deleteMethod, { loading: deleting }] = useMutation(DELETE_PAYMENT_METHOD, {
    onCompleted: () => {
      toast.success('Payment method removed');
      setDeleteConfirmId(null);
      refetch();
    },
    onError: (err) => toast.error(err.message)
  });

  // Validations
  const isFormValid = () => {
    if (!cardHolderName.trim()) return false;
    
    // Create Mode Validation
    if (!editingCardId) {
      if (!/^\d{4}$/.test(cardLast4)) return false;
      const month = parseInt(expiryMonth);
      if (isNaN(month) || month < 1 || month > 12) return false;
      const year = parseInt(expiryYear);
      if (isNaN(year) || year < new Date().getFullYear()) return false;
    } 
    // Edit Mode Validation
    else {
      if (expiryMonth) {
        const month = parseInt(expiryMonth);
        if (isNaN(month) || month < 1 || month > 12) return false;
      }
      if (expiryYear) {
        const year = parseInt(expiryYear);
        if (isNaN(year) || year < new Date().getFullYear()) return false;
      }
    }
    return true;
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCardId(null);
    setBrand('Visa');
    setCardHolderName('');
    setCardLast4('');
    setExpiryMonth('');
    setExpiryYear('');
  };

  const openEditModal = (method: PaymentMethod) => {
    setEditingCardId(method.id);
    setBrand(method.brand);
    setCardHolderName(method.cardHolderName);
    setCardLast4(method.cardLast4);
    setExpiryMonth(method.expiryMonth.toString());
    setExpiryYear(method.expiryYear.toString());
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) {
      toast.error('Please check your card details for validity.');
      return;
    }

    if (editingCardId) {
      updateMethod({ variables: { 
        id: editingCardId, 
        cardHolderName, 
        expiryMonth: parseInt(expiryMonth), 
        expiryYear: parseInt(expiryYear) 
      }});
    } else {
      createMethod({ variables: { 
        brand, 
        cardHolderName, 
        cardLast4, 
        expiryMonth: parseInt(expiryMonth), 
        expiryYear: parseInt(expiryYear),
        userId: user?.id || 'admin-system-id'
      }});
    }
  };

  const getBrandColors = (b: string) => {
    switch(b.toLowerCase()) {
      case 'mastercard': return { bg: '#eb001b', color: '#fff' };
      case 'amex': return { bg: '#002663', color: '#fff' };
      default: return { bg: '#1a1f71', color: '#fff' }; // Visa default
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-panel" style={{ padding: '24px', height: '180px' }}>
              <div className="skeleton" style={{ width: '100%', height: '100%', borderRadius: '12px' }}></div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <AlertCircle size={48} className="text-muted" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ color: '#ef4444', marginBottom: '8px' }}>Unable to fetch wallet</h3>
          <p className="text-muted">{error.message}</p>
        </div>
      );
    }

    if (!data?.paymentMethods || data.paymentMethods.length === 0) {
      return (
        <div className="glass-panel" style={{ padding: '80px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
           <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
             <CreditCard size={40} style={{ color: 'var(--accent-primary)' }} />
           </div>
           <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>No Payment Methods</h3>
           <p className="text-muted" style={{ maxWidth: '400px', marginBottom: '24px' }}>
             Add a credit or debit card to enable swift checkout billing across the platform.
           </p>
           <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
             <Plus size={18} /> Add New Card
           </button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.paymentMethods.map((method, i) => {
          const brandTheme = getBrandColors(method.brand);

          return (
            <motion.div 
              key={method.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-panel"
              style={{ position: 'relative', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', minHeight: '180px' }}
            >
              {/* Branding Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'auto' }}>
                <div style={{ background: brandTheme.bg, color: brandTheme.color, padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {method.brand}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => openEditModal(method)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }} title="Edit Card">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => setDeleteConfirmId(method.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Remove Card">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Card Number Mask */}
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
                <span className="text-muted">••••</span>
                <span className="text-muted">••••</span>
                <span className="text-muted">••••</span>
                <span>{method.cardLast4}</span>
              </div>

              {/* Footer Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '1px' }}>Cardholder</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{method.cardHolderName}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '1px' }}>Expires</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                    {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear.toString().slice(-2)}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div style={{ paddingBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Payment Wallets</h1>
            <p className="text-muted">Securely manage stored credentials and billing instruments.</p>
          </div>
          {data?.paymentMethods && data.paymentMethods.length > 0 && (
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} /> Add Payment Method
            </button>
          )}
        </div>

        {renderContent()}

        {/* Create/Edit Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                onClick={closeModal}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="glass-panel"
                style={{ position: 'relative', width: '100%', maxWidth: '500px', padding: '32px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                  <ShieldCheck size={28} className="text-muted" />
                  <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{editingCardId ? 'Edit Payment Method' : 'Add Payment Method'}</h2>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  
                  {!editingCardId && (
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Brand Network</label>
                      <select 
                        value={brand} onChange={(e) => setBrand(e.target.value)}
                        style={{ width: '100%', background: 'transparent', color: '#fff', border: 'none', outline: 'none', fontSize: '1rem', cursor: 'pointer' }}
                      >
                        <option value="Visa" style={{ background: '#121214' }}>Visa</option>
                        <option value="MasterCard" style={{ background: '#121214' }}>MasterCard</option>
                        <option value="Amex" style={{ background: '#121214' }}>American Express</option>
                      </select>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <User size={18} className="text-muted" />
                    <input 
                      type="text" placeholder="Cardholder Name" required value={cardHolderName} onChange={e => setCardHolderName(e.target.value)}
                      style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '1rem' }}
                    />
                  </div>

                  {!editingCardId && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <CreditCard size={18} className="text-muted" />
                      <input 
                        type="text" placeholder="Last 4 Digits (e.g. 4242)" required maxLength={4} pattern="\d{4}" value={cardLast4} onChange={e => setCardLast4(e.target.value)}
                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '1rem', letterSpacing: '1px' }}
                      />
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Exp Month</label>
                      <input 
                        type="number" placeholder="MM" required min={1} max={12} value={expiryMonth} onChange={e => setExpiryMonth(e.target.value)}
                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '1rem' }}
                      />
                    </div>
                    <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Exp Year</label>
                      <input 
                        type="number" placeholder="YYYY" required min={new Date().getFullYear()} value={expiryYear} onChange={e => setExpiryYear(e.target.value)}
                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '1rem' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                    <button type="button" className="btn btn-secondary" onClick={closeModal} style={{ flex: 1 }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={creating || updating || !isFormValid()} style={{ flex: 1 }}>
                      {editingCardId ? (updating ? 'Saving...' : 'Save Changes') : (creating ? 'Adding...' : 'Add Card')}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteConfirmId && (
            <div style={{ position: 'fixed', inset: 0, zIndex: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                onClick={() => setDeleteConfirmId(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel"
                style={{ position: 'relative', width: '100%', maxWidth: '400px', padding: '32px', textAlign: 'center' }}
              >
                <AlertCircle size={48} style={{ color: '#ef4444', margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Remove Payment Method?</h3>
                <p className="text-muted" style={{ marginBottom: '24px' }}>This action cannot be undone and may disrupt active subscriptions.</p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-secondary" onClick={() => setDeleteConfirmId(null)} style={{ flex: 1 }}>Cancel</button>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => deleteMethod({ variables: { id: deleteConfirmId } })} 
                    disabled={deleting}
                    style={{ flex: 1, background: '#ef4444', borderColor: '#ef4444', color: '#fff' }}
                  >
                    {deleting ? 'Removing...' : 'Yes, Remove'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </ProtectedRoute>
  );
}
