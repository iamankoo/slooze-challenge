'use client';

import { useRouter } from 'next/navigation';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { useCartStore } from '../../../lib/cart-store';
import { formatCurrency } from '../../../lib/format-currency';
import { useAuthStore } from '../../../lib/auth-store';

import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Utensils,
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { toast } from 'sonner';

const CREATE_ORDER = gql`
  mutation CreateOrder($restaurantId: String!, $items: [OrderItemInput!]!) {
    createOrder(restaurantId: $restaurantId, items: $items) {
      id
      total
      status
    }
  }
`;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 120,
      damping: 18,
    },
  },
};

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuthStore();

  const {
    items,
    restaurantId,
    addItem,
    decreaseQuantity,
    removeItem,
    clearCart,
    getTotal,
  } = useCartStore();

  const [createOrder, { loading }] = useMutation(CREATE_ORDER, {
    onCompleted: () => {
      toast.success('Order created successfully!');
      clearCart();
      router.push('/orders');
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to place order. Please try again.');
    },
  });

  const handleCheckout = () => {
    if (!restaurantId || items.length === 0) return;

    createOrder({
      variables: {
        restaurantId,
        items: items.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
        })),
      },
    });
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = getTotal();

  const renderContent = () => {
    if (items.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel"
          style={{
            padding: '80px 20px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px',
            }}
          >
            <ShoppingCart size={48} style={{ color: 'var(--accent-primary)' }} />
          </div>

          <h2 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>
            Your Cart is Empty
          </h2>

          <p className="text-muted" style={{ maxWidth: '400px', marginBottom: '32px' }}>
            Looks like you haven't added anything to your cart yet.
          </p>

          <button
            className="btn btn-primary"
            onClick={() => router.push('/restaurants')}
          >
            Start Browsing <ArrowRight size={16} />
          </button>
        </motion.div>
      );
    }

    return (
      <div
        style={{
          display: 'flex',
          gap: '32px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}
      >
        {/* CART ITEMS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{
            flex: '1 1 600px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {items.map((item) => (
            <motion.div
              key={item.menuItemId}
              variants={itemVariants}
              className="glass-panel"
              style={{
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Utensils size={24} />
              </div>

              <div style={{ flex: '1 1 200px' }}>
                <h3>{item.name}</h3>
                <div style={{ color: 'var(--accent-primary)' }}>
                  {formatCurrency(item.price, user?.country)}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button onClick={() => decreaseQuantity(item.menuItemId)}>
                  <Minus size={16} />
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    addItem(restaurantId as string, {
                      menuItemId: item.menuItemId,
                      name: item.name,
                      price: item.price,
                    })
                  }
                >
                  <Plus size={16} />
                </button>
              </div>

              <div>
                {formatCurrency(item.price * item.quantity, user?.country)}
              </div>

              <button onClick={() => removeItem(item.menuItemId)}>
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* ORDER SUMMARY */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel"
          style={{ flex: '1 1 300px', padding: '32px' }}
        >
          <h3>Order Summary</h3>

          <div>Total Items: {totalItems}</div>

          <div>
            Total: {formatCurrency(totalPrice, user?.country)}
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '24px' }}
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Confirming...' : 'Place Order'}
          </button>
        </motion.div>
      </div>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['MEMBER']}>
      <div style={{ paddingBottom: '40px' }}>
        <button className="btn btn-secondary" onClick={() => router.back()}>
          <ArrowLeft size={16} /> Continue Shopping
        </button>

        <div style={{ marginBottom: '32px' }}>
          <h1>Your Cart</h1>
          <p className="text-muted">
            Review your items before placing the order.
          </p>
        </div>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}