'use client';

import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { motion, Variants } from 'framer-motion';
import { Store, MapPin } from 'lucide-react';

const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id
      name
      description
      imageUrl
      country
    }
  }
`;

interface Restaurant {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  country: string;
}

interface GetRestaurantsResponse {
  restaurants: Restaurant[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
};

export default function RestaurantsPage() {
  const router = useRouter();

  const { data, loading, error } =
    useQuery<GetRestaurantsResponse>(
      GET_RESTAURANTS,
      {
        fetchPolicy: 'network-only',
      }
    );

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="restaurant-card"
            >
              <div
                className="skeleton"
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  borderRadius: '8px',
                }}
              />
              <div
                className="skeleton"
                style={{
                  width: '60%',
                  height: '24px',
                  marginTop: '16px',
                }}
              />
              <div
                className="skeleton"
                style={{
                  width: '80%',
                  height: '16px',
                  marginTop: '8px',
                }}
              />
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div
          className="glass-panel"
          style={{
            padding: '40px',
            textAlign: 'center',
          }}
        >
          <Store
            size={48}
            className="text-muted"
            style={{ marginBottom: '16px' }}
          />
          <h3
            style={{
              color: '#ef4444',
              marginBottom: '8px',
            }}
          >
            Failed to load restaurants
          </h3>
          <p className="text-muted">
            {error.message}
          </p>
        </div>
      );
    }

    if (
      !data?.restaurants ||
      data.restaurants.length === 0
    ) {
      return (
        <div
          className="glass-panel"
          style={{
            padding: '60px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Store
            size={48}
            className="text-muted"
            style={{ marginBottom: '16px' }}
          />
          <h3>No restaurants found</h3>
          <p className="text-muted">
            No restaurants are available in your
            region.
          </p>
        </div>
      );
    }

    return (
      <motion.div
        className="grid grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {data.restaurants.map(
          (restaurant: Restaurant) => (
            <motion.div
              key={restaurant.id}
              variants={cardVariants}
              className="restaurant-card"
              whileHover={{
                y: -6,
                scale: 1.015,
                transition: {
                  duration: 0.2,
                  ease: 'easeOut',
                },
              }}
              onClick={() =>
                router.push(
                  `/restaurants/${restaurant.id}`
                )
              }
              style={{ cursor: 'pointer' }}
            >
              <div className="restaurant-card-img-wrap">
                <img
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  className="restaurant-card-img"
                />
              </div>

              <div style={{ padding: '20px' }}>
                <h3
                  style={{
                    marginBottom: '8px',
                    fontSize: '1.15rem',
                  }}
                >
                  {restaurant.name}
                </h3>

                <p
                  className="text-muted"
                  style={{
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    marginBottom: '16px',
                  }}
                >
                  {restaurant.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <MapPin size={14} />
                  <span className="badge badge-country">
                    {restaurant.country}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        )}
      </motion.div>
    );
  };

  return (
    <ProtectedRoute
      allowedRoles={[
        'ADMIN',
        'MANAGER',
        'MEMBER',
      ]}
    >
      <div style={{ paddingBottom: '40px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1
            style={{
              fontSize: '2.5rem',
              marginBottom: '8px',
            }}
          >
            Restaurants
          </h1>
          <p className="text-muted">
            Browse restaurants available in your
            region.
          </p>
        </div>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}