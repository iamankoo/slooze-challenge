'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { ProtectedRoute } from '../../../../components/ProtectedRoute';
import { useCartStore } from '../../../../lib/cart-store';
import {
  ArrowLeft,
  ShoppingCart,
  Info,
  AlertCircle,
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { toast } from 'sonner';

// ✅ ADDED
import { formatCurrency } from '../../../../lib/format-currency';
import { useAuthStore } from '../../../../lib/auth-store';

const GET_RESTAURANT = gql`
  query GetRestaurant($id: String!) {
    restaurant(id: $id) {
      id
      name
      description
      imageUrl
      country
      menuItems {
        id
        name
        description
        imageUrl
        price
        isAvailable
      }
    }
  }
`;

interface MenuItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  isAvailable: boolean;
}

interface Restaurant {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  country: string;
  menuItems: MenuItem[];
}

interface GetRestaurantResponse {
  restaurant: Restaurant;
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

export default function RestaurantDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  // ✅ ADDED
  const { user } = useAuthStore();

  const { data, loading, error } =
    useQuery<GetRestaurantResponse>(GET_RESTAURANT, {
      variables: { id },
      skip: !id,
    });

  const addItemToCart = useCartStore(
    (state) => state.addItem
  );

  const handleAddToCart = (
    item: MenuItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    if (!item.isAvailable) {
      toast.error(
        'This item is currently unavailable.'
      );
      return;
    }

    addItemToCart(id, {
      menuItemId: item.id,
      name: item.name,
      price: item.price,
    });

    toast.success(`${item.name} added to cart`);
  };

  const renderContent = () => {
    if (loading || !id) {
      return (
        <div>
          <div
            className="glass-panel"
            style={{
              padding: '30px',
              display: 'flex',
              gap: '24px',
              marginBottom: '40px',
              alignItems: 'center',
            }}
          >
            <div
              className="skeleton"
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '12px',
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                className="skeleton"
                style={{
                  width: '40%',
                  height: '36px',
                  marginBottom: '12px',
                }}
              />
              <div
                className="skeleton"
                style={{
                  width: '80%',
                  height: '20px',
                  marginBottom: '8px',
                }}
              />
              <div
                className="skeleton"
                style={{
                  width: '60%',
                  height: '20px',
                }}
              />
            </div>
          </div>
        </div>
      );
    }

    if (error || !data?.restaurant) {
      return (
        <div
          className="glass-panel"
          style={{ padding: '40px', textAlign: 'center' }}
        >
          <AlertCircle
            size={48}
            className="text-muted"
            style={{ margin: '0 auto 16px' }}
          />
          <h3
            style={{
              color: '#ef4444',
              marginBottom: '8px',
            }}
          >
            Failed to load restaurant details
          </h3>
          <p className="text-muted">
            {error?.message || 'Restaurant not found'}
          </p>
          <button
            className="btn btn-secondary"
            style={{ marginTop: '24px' }}
            onClick={() =>
              router.push('/restaurants')
            }
          >
            Back to Restaurants
          </button>
        </div>
      );
    }

    const restaurant = data.restaurant;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* header unchanged */}

        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
          Menu
        </h2>

        {!restaurant.menuItems ||
        restaurant.menuItems.length === 0 ? (
          <div className="glass-panel" style={{ padding: '60px', textAlign: 'center' }}>
            <Info size={48} className="text-muted" style={{ marginBottom: '16px' }} />
            <h3>No menu items found</h3>
            <p className="text-muted">
              This restaurant hasn't added any dishes yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {restaurant.menuItems.map((item: MenuItem, i: number) => (
              <motion.div
                key={item.id}
                className="restaurant-card"
                custom={i}
                initial="hidden"
                animate="visible"
                variants={itemVariants}
              >
                {/* image unchanged */}

                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3>{item.name}</h3>

                    {/* ✅ ONLY CHANGE HERE */}
                    <div
                      style={{
                        background: 'rgba(99, 102, 241, 0.1)',
                        color: '#a5b4fc',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontWeight: 600,
                      }}
                    >
                      {formatCurrency(item.price, user?.country)}
                    </div>
                  </div>

                  <p className="text-muted">{item.description}</p>

                  <button
                    className={`btn ${
                      item.isAvailable ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={(e) => handleAddToCart(item, e)}
                    disabled={!item.isAvailable}
                  >
                    <ShoppingCart size={16} />
                    {item.isAvailable ? 'Add to Cart' : 'Unavailable'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN', 'MANAGER', 'MEMBER']}>
      <div style={{ paddingBottom: '40px' }}>
        <button
          className="btn btn-secondary"
          style={{ marginBottom: '24px' }}
          onClick={() => router.push('/restaurants')}
        >
          <ArrowLeft size={16} /> Back to Restaurants
        </button>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}