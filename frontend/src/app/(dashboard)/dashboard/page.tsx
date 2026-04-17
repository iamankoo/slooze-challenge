'use client';

import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { ProtectedRoute } from '../../../components/ProtectedRoute';
import { motion, Variants } from 'framer-motion';
import {
  Users,
  Store,
  ShoppingBag,
  CheckCircle,
  XCircle,
  DollarSign,
  Activity,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    dashboardStats {
      totalUsers
      totalRestaurants
      totalOrders
      paidOrders
      cancelledOrders
      totalRevenue
    }
  }
`;

interface Stats {
  totalUsers: number;
  totalRestaurants: number;
  totalOrders: number;
  paidOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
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
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 24,
    },
  },
};

export default function DashboardPage() {
  const { data, loading, error } = useQuery<{
    dashboardStats: Stats;
  }>(GET_DASHBOARD_STATS, {
    fetchPolicy: 'network-only',
  });

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="glass-panel"
              style={{ padding: '24px' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <div
                  className="skeleton"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                  }}
                />
                <div
                  className="skeleton"
                  style={{
                    width: '40%',
                    height: '20px',
                    borderRadius: '4px',
                  }}
                />
              </div>
              <div
                className="skeleton"
                style={{
                  width: '60%',
                  height: '36px',
                  marginBottom: '8px',
                  borderRadius: '6px',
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
          style={{ padding: '40px', textAlign: 'center' }}
        >
          <Activity
            size={48}
            className="text-muted"
            style={{ margin: '0 auto 16px' }}
          />
          <h3
            style={{
              color: '#ef4444',
              marginBottom: '8px',
              fontSize: '1.25rem',
            }}
          >
            Analytics Data Unavailable
          </h3>
          <p className="text-muted">{error.message}</p>
        </div>
      );
    }

    const stats = data?.dashboardStats;

    if (!stats) {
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
          <Activity
            size={48}
            className="text-muted"
            style={{ marginBottom: '16px' }}
          />
          <h3
            className="text-muted"
            style={{ fontSize: '1.25rem' }}
          >
            No dashboard data available
          </h3>
        </div>
      );
    }

    const cards = [
      {
        label: 'Total Revenue',
        value: `$${stats.totalRevenue.toFixed(2)}`,
        icon: DollarSign,
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.1)',
      },
      {
        label: 'Total Orders',
        value: stats.totalOrders,
        icon: ShoppingBag,
        color: '#6366f1',
        bg: 'rgba(99, 102, 241, 0.1)',
      },
      {
        label: 'Total Users',
        value: stats.totalUsers,
        icon: Users,
        color: '#8b5cf6',
        bg: 'rgba(139, 92, 246, 0.1)',
      },
      {
        label: 'Total Restaurants',
        value: stats.totalRestaurants,
        icon: Store,
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.1)',
      },
      {
        label: 'Paid Orders',
        value: stats.paidOrders,
        icon: CheckCircle,
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.1)',
      },
      {
        label: 'Cancelled Orders',
        value: stats.cancelledOrders,
        icon: XCircle,
        color: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.1)',
      },
    ];

    const pendingOrders = Math.max(
      0,
      stats.totalOrders -
        stats.paidOrders -
        stats.cancelledOrders
    );

    const chartData = [
      {
        name: 'Paid (Completed)',
        value: stats.paidOrders,
        color: '#10b981',
      },
      {
        name: 'Pending (Created)',
        value: pendingOrders,
        color: '#fbbf24',
      },
      {
        name: 'Cancelled',
        value: stats.cancelledOrders,
        color: '#ef4444',
      },
    ].filter((item) => item.value > 0);

    return (
      <>
        <motion.div
          className="grid grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {cards.map((card, i) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="glass-panel"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 14px 40px -10px ${card.bg.replace(
                    '0.1',
                    '0.4'
                  )}`,
                  borderColor: card.bg.replace('0.1', '0.5'),
                }}
                transition={{
                  duration: 0.2,
                  ease: 'easeOut',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '24px',
                  }}
                >
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      background: card.bg,
                      color: card.color,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <span
                    className="text-muted"
                    style={{
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {card.label}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                  }}
                >
                  {card.value}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {chartData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.5,
              type: 'spring',
            }}
            className="glass-panel"
            style={{ marginTop: '24px', padding: '32px' }}
          >
            <h3
              style={{
                marginBottom: '24px',
                fontSize: '1.25rem',
              }}
            >
              Orders Distribution by Status
            </h3>

            <div style={{ width: '100%', height: '350px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor:
                        'rgba(18, 18, 20, 0.9)',
                      borderColor:
                        'rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </>
    );
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div style={{ paddingBottom: '40px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1
            style={{
              fontSize: '2.5rem',
              marginBottom: '8px',
            }}
          >
            Platform Analytics
          </h1>
          <p className="text-muted">
            High-level metrics and health indicators for
            Admin supervision.
          </p>
        </div>

        {renderContent()}
      </div>
    </ProtectedRoute>
  );
}