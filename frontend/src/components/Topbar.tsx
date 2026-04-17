'use client';

import Link from 'next/link';
import { ShoppingCart, Menu } from 'lucide-react';
import { useCartStore } from '../lib/cart-store';
import { useUiStore } from '../lib/ui-store';
import { useEffect, useState } from 'react';
import { formatCurrency } from '../lib/format-currency';
import { useAuthStore } from '../lib/auth-store';

export function Topbar() {
  const { items, getTotal } = useCartStore();
  const { toggleSidebar } = useUiStore();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: '24px',
        marginBottom: '24px',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <button
          className="mobile-only btn btn-secondary"
          style={{ padding: '8px' }}
          onClick={toggleSidebar}
        >
          <Menu size={20} />
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <Link
          href="/cart"
          style={{ textDecoration: 'none' }}
        >
          <button
            className="btn btn-primary"
            style={{ position: 'relative' }}
          >
            <ShoppingCart size={18} />

            {/* ✅ FIXED: Currency formatting */}
            <span suppressHydrationWarning>
              {mounted
                ? formatCurrency(getTotal(), user?.country)
                : formatCurrency(0, user?.country)}
            </span>

            {/* Badge */}
            {mounted && totalItems > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: '#ef4444',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  padding: '2px 6px',
                  minWidth: '20px',
                  textAlign: 'center',
                  borderRadius: '10px',
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </Link>
      </div>
    </header>
  );
}