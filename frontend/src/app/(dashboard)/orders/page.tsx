'use client';

import { useState } from 'react';
import { gql } from '@apollo/client';
import { useQuery, useMutation } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { useAuthStore } from '../../../lib/auth-store';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { ChevronDown, Package, Clock, CheckCircle2, XCircle, UtensilsCrossed } from 'lucide-react';

// ✅ ADDED
import { formatCurrency } from '../../../lib/format-currency';

const GET_ORDERS = gql`
  query GetOrders {
    orders {
      id
      restaurant {
        id
        name
      }
      total
      status
      createdAt
      items {
        id
        quantity
        priceAtPurchase
        menuItem {
          id
          name
        }
      }
    }
  }
`;

const CHECKOUT_ORDER = gql`
  mutation CheckoutOrder($orderId: String!, $paymentMethodId: String!) {
    checkoutOrder(orderId: $orderId, paymentMethodId: $paymentMethodId) {
      id
      status
    }
  }
`;

const CANCEL_ORDER = gql`
  mutation CancelOrder($orderId: String!) {
    cancelOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

type OrderStatus = 'CREATED' | 'PAID' | 'CANCELLED';

interface OrderItem {
  id: string;
  quantity: number;
  priceAtPurchase: number;
  menuItem: {
    id: string;
    name: string;
  };
}

interface Order {
  id: string;
  restaurant: {
    id: string;
    name: string;
  };
  total: number;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}

const statusConfig = {
  CREATED: { color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.15)', icon: Clock },
  PAID: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', icon: CheckCircle2 },
  CANCELLED: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', icon: XCircle },
};

export default function OrdersPage() {
  const { user } = useAuthStore();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const { data, loading, error, refetch } = useQuery<{ orders: Order[] }>(GET_ORDERS, {
    fetchPolicy: 'network-only'
  });

  const [checkoutOrder, { loading: checkingOut }] = useMutation(CHECKOUT_ORDER, {
    onCompleted: () => {
      toast.success('Order checked out successfully!');
      refetch();
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to checkout order.');
    }
  });

  const [cancelOrder, { loading: cancelling }] = useMutation(CANCEL_ORDER, {
    onCompleted: () => {
      toast.success('Order cancelled successfully.');
      refetch();
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to cancel order.');
    }
  });

  const isManagerPlus = user?.role === 'MANAGER' || user?.role === 'ADMIN';

  const handleCheckout = (orderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    checkoutOrder({ variables: { orderId, paymentMethodId: 'mock-payment-method-id' } });
  };

  const handleCancel = (orderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    cancelOrder({ variables: { orderId } });
  };

  const toggleExpand = (orderId: string, e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    setExpandedOrderId(prev => prev === orderId ? null : orderId);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div className="skeleton" style={{ width: '40%', height: '28px' }}></div>
                <div className="skeleton" style={{ width: '100px', height: '28px', borderRadius: '100px' }}></div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <h3 style={{ color: '#ef4444', marginBottom: '8px' }}>Failed to load orders</h3>
          <p className="text-muted">{error.message}</p>
        </div>
      );
    }

    if (!data?.orders || data.orders.length === 0) {
      return (
        <motion.div className="glass-panel" style={{ padding: '80px 20px', textAlign: 'center' }}>
          <Package size={48} />
          <h2>No Orders Yet</h2>
        </motion.div>
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {data.orders.map((order, i) => {
          const isExpanded = expandedOrderId === order.id;
          const statusDetails = statusConfig[order.status];
          const StatusIcon = statusDetails.icon;

          const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);

          return (
            <motion.div key={order.id} className="glass-panel" onClick={(e) => toggleExpand(order.id, e)}>
              
              {/* HEADER */}
              <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between' }}>
                
                <div>
                  <h3>{order.restaurant?.name}</h3>
                  <div>{totalItems} items</div>
                </div>

                {/* ✅ FIXED TOTAL */}
                <div style={{ fontWeight: 'bold' }}>
                  {formatCurrency(order.total, user?.country)}
                </div>
              </div>

              {/* EXPAND */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div>
                    {order.items.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{item.menuItem.name}</span>

                        {/* ✅ FIXED ITEM PRICE */}
                        <span>
                          {formatCurrency(item.priceAtPurchase * item.quantity, user?.country)}
                        </span>
                      </div>
                    ))}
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
    <ProtectedRoute allowedRoles={['ADMIN', 'MANAGER', 'MEMBER']}>
      <div>
        <h1>Order History</h1>
        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}