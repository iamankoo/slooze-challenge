import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  restaurantId: string | null;
  items: CartItem[];
  addItem: (restaurantId: string, item: Omit<CartItem, 'quantity'>) => void;
  decreaseQuantity: (menuItemId: string) => void;
  removeItem: (menuItemId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      items: [],
      addItem: (restaurantId, item) => {
        const state = get();
        // Reset cart if adding from a different restaurant
        if (state.restaurantId && state.restaurantId !== restaurantId) {
          set({ restaurantId, items: [{ ...item, quantity: 1 }] });
          return;
        }
        
        const existingItem = state.items.find(i => i.menuItemId === item.menuItemId);
        if (existingItem) {
          set({
            items: state.items.map(i =>
              i.menuItemId === item.menuItemId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({
            restaurantId,
            items: [...state.items, { ...item, quantity: 1 }],
          });
        }
      },
      decreaseQuantity: (menuItemId) => {
        const state = get();
        const existingItem = state.items.find(i => i.menuItemId === menuItemId);
        if (!existingItem) return;

        if (existingItem.quantity > 1) {
          set({
            items: state.items.map(i =>
              i.menuItemId === menuItemId
                ? { ...i, quantity: i.quantity - 1 }
                : i
            ),
          });
        } else {
          // Remove if it reaches 0
          const newItems = state.items.filter(i => i.menuItemId !== menuItemId);
          set({
            items: newItems,
            restaurantId: newItems.length === 0 ? null : state.restaurantId,
          });
        }
      },
      removeItem: (menuItemId) => {
        const state = get();
        const newItems = state.items.filter(i => i.menuItemId !== menuItemId);
        set({
          items: newItems,
          restaurantId: newItems.length === 0 ? null : state.restaurantId,
        });
      },
      clearCart: () => set({ restaurantId: null, items: [] }),
      getTotal: () => {
        const items = get().items;
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'slooze-cart',
    }
  )
);
