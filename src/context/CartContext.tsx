import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { CartItem, Product } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, size?: string, flavor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  checkout: (customerEmail: string) => Promise<{ url: string | null }>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL || '';

// Generate or get session ID for cart persistence
const getSessionId = () => {
  let sessionId = localStorage.getItem('beefit_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('beefit_session_id', sessionId);
  }
  return sessionId;
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(getSessionId);

  // Load cart from server on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const response = await fetch(`${API_URL}/api/cart`, {
          headers: { 'x-session-id': sessionId },
        });
        if (response.ok) {
          const data = await response.json();
          if (data.items) {
            setItems(data.items);
          }
        }
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    };
    loadCart();
  }, [sessionId]);

  // Persist cart to server
  const persistCart = useCallback(async (cartItems: CartItem[]) => {
    try {
      await fetch(`${API_URL}/api/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-session-id': sessionId,
        },
        body: JSON.stringify({ items: cartItems }),
      });
    } catch (error) {
      console.error('Failed to persist cart:', error);
    }
  }, [sessionId]);

  const addToCart = useCallback((product: Product, quantity = 1, size?: string, flavor?: string) => {
    setItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === product.id && item.size === size && item.flavor === flavor
      );
      
      let newItems;
      if (existingItem) {
        newItems = prev.map((item) =>
          item.id === product.id && item.size === size && item.flavor === flavor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...prev, { ...product, quantity, size, flavor }];
      }
      
      persistCart(newItems);
      return newItems;
    });
    setIsCartOpen(true);
  }, [persistCart]);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => {
      const newItems = prev.filter((item) => item.id !== productId);
      persistCart(newItems);
      return newItems;
    });
  }, [persistCart]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) => {
      const newItems = prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
      persistCart(newItems);
      return newItems;
    });
  }, [removeFromCart, persistCart]);

  const clearCart = useCallback(() => {
    setItems([]);
    persistCart([]);
  }, [persistCart]);

  const checkout = useCallback(async (customerEmail: string): Promise<{ url: string | null }> => {
    if (items.length === 0) {
      return { url: null };
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-session-id': sessionId,
        },
        body: JSON.stringify({
          items,
          customerEmail,
        }),
      });

      if (!response.ok) {
        throw new Error('Checkout failed');
      }

      const data = await response.json();
      return { url: data.url };
    } catch (error) {
      console.error('Checkout error:', error);
      return { url: null };
    } finally {
      setIsLoading(false);
    }
  }, [items, sessionId]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        checkout,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
