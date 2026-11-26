import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  colorName: string;
  colorHex: string;
  accentHex?: string;
  garmentType: Product['garmentType'];
  quantity: number;
}

export interface MockOrder {
  id: string;
  date: string;
  total: number;
  itemsCount: number;
  paymentMethod: 'cod' | 'card';
  status: string;
}

export interface FlyingItem {
  id: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  colorHex: string;
  name: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: MockOrder[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  flyingItems: FlyingItem[];
  cartIconRef: React.RefObject<HTMLButtonElement | null>;
  cartCount: number;
  cartSubtotal: number;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    options?: {
      size?: string;
      colorIndex?: number;
      quantity?: number;
      openDrawer?: boolean;
      sourceElement?: HTMLElement | null;
    }
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordOrder: (order: MockOrder) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'lumiere_cart_v1';
const WISHLIST_STORAGE_KEY = 'lumiere_wishlist_v1';
const ORDERS_STORAGE_KEY = 'lumiere_orders_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['prod-1'];
    } catch {
      return ['prod-1'];
    }
  });

  const [orders, setOrders] = useState<MockOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAccountOpen, setAccountOpen] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);

  const cartIconRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const triggerFlyToCart = (
    sourceElement: HTMLElement | null | undefined,
    colorHex: string,
    name: string
  ) => {
    if (!sourceElement || !cartIconRef.current) return;
    const srcRect = sourceElement.getBoundingClientRect();
    const dstRect = cartIconRef.current.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setFlyingItems((prev) => [
      ...prev,
      {
        id,
        fromX: srcRect.left + srcRect.width / 2,
        fromY: srcRect.top + srcRect.height / 2,
        toX: dstRect.left + dstRect.width / 2,
        toY: dstRect.top + dstRect.height / 2,
        colorHex,
        name,
      },
    ]);
    window.setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
    }, 780);
  };

  const addToCart: StoreContextValue['addToCart'] = (product, options) => {
    const size = options?.size || product.sizes[Math.min(1, product.sizes.length - 1)] || 'M';
    const swatch = product.swatches[options?.colorIndex ?? 0] || product.swatches[0];
    const quantity = options?.quantity ?? 1;
    const itemId = `${product.id}__${size}__${swatch.name}`;

    if (options?.sourceElement) {
      triggerFlyToCart(options.sourceElement, swatch.hex, product.name);
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          size,
          colorName: swatch.name,
          colorHex: swatch.hex,
          accentHex: swatch.accentHex,
          garmentType: product.garmentType,
          quantity,
        },
      ];
    });

    if (options?.openDrawer !== false) {
      window.setTimeout(() => setCartOpen(true), options?.sourceElement ? 350 : 0);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const recordOrder = (order: MockOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        isCartOpen,
        isSearchOpen,
        isAccountOpen,
        flyingItems,
        cartIconRef,
        cartCount,
        cartSubtotal,
        setCartOpen,
        setSearchOpen,
        setAccountOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        recordOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
