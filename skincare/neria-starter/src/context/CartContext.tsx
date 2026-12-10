import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number; selectedOptions?: Record<string, string> } }
  | { type: 'REMOVE_ITEM'; payload: { lineId: string } }
  | { type: 'UPDATE_QTY'; payload: { lineId: string; quantity: number } }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; payload: CartItem[] };

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number, selectedOptions?: Record<string, string>) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'neria_skin_cart_v1';
const MAX_QTY = 10;

function buildLineId(productId: string, selectedOptions?: Record<string, string>): string {
  if (!selectedOptions || Object.keys(selectedOptions).length === 0) return productId;
  const opts = Object.keys(selectedOptions)
    .sort()
    .map((k) => `${k}:${selectedOptions[k]}`)
    .join('|');
  return `${productId}__${opts}`;
}

function clampQty(n: number): number {
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(MAX_QTY, Math.floor(n)));
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE': {
      return { items: action.payload };
    }
    case 'ADD_ITEM': {
      const { product, quantity, selectedOptions } = action.payload;
      if (!product.inStock) return state;
      const lineId = buildLineId(product.id, selectedOptions);
      const existing = state.items.find((i) => i.lineId === lineId);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.lineId === lineId
              ? { ...i, quantity: clampQty(i.quantity + quantity) }
              : i
          ),
        };
      }
      const effectiveSize =
        selectedOptions && selectedOptions['Size'] ? selectedOptions['Size'] : product.size;
      const newItem: CartItem = {
        lineId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: effectiveSize,
        quantity: clampQty(quantity),
        selectedOptions,
      };
      return { items: [...state.items, newItem] };
    }
    case 'REMOVE_ITEM': {
      return { items: state.items.filter((i) => i.lineId !== action.payload.lineId) };
    }
    case 'UPDATE_QTY': {
      const { lineId, quantity } = action.payload;
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.lineId !== lineId) };
      }
      return {
        items: state.items.map((i) =>
          i.lineId === lineId ? { ...i, quantity: clampQty(quantity) } : i
        ),
      };
    }
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Basic validation/sanitisation
    return parsed
      .filter((x) => x && typeof x === 'object' && typeof x.productId === 'string' && typeof x.quantity === 'number')
      .map((x) => ({
        lineId: String(x.lineId || x.productId),
        productId: String(x.productId),
        slug: String(x.slug || ''),
        name: String(x.name || 'Product'),
        price: Number(x.price) || 0,
        image: String(x.image || ''),
        size: String(x.size || ''),
        quantity: clampQty(Number(x.quantity) || 1),
        selectedOptions:
          x.selectedOptions && typeof x.selectedOptions === 'object' ? x.selectedOptions : undefined,
      })) as CartItem[];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [hydrated, setHydrated] = React.useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const items = loadInitialCart();
    dispatch({ type: 'HYDRATE', payload: items });
    setHydrated(true);
  }, []);

  // Persist on change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // ignore storage errors
    }
  }, [state.items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return {
      items: state.items,
      itemCount,
      subtotal,
      addItem: (product, quantity = 1, selectedOptions) =>
        dispatch({ type: 'ADD_ITEM', payload: { product, quantity, selectedOptions } }),
      removeItem: (lineId) => dispatch({ type: 'REMOVE_ITEM', payload: { lineId } }),
      updateQuantity: (lineId, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { lineId, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      isInCart: (productId) => state.items.some((i) => i.productId === productId),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
