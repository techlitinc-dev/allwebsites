import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct, type Product } from '@/data/products';
import { routeToUrl, urlToRoute } from '@/lib/routing';

export type Route =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'founder' }
  | { name: 'ventures' }
  | { name: 'venture'; slug: string }
  | { name: 'products'; tab?: string }
  | { name: 'shop'; category?: string }
  | { name: 'product'; slug: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'order-confirmation'; orderId: string }
  | { name: 'courses' }
  | { name: 'course'; slug: string }
  | { name: 'mentorship' }
  | { name: 'blog' }
  | { name: 'post'; slug: string }
  | { name: 'testimonials' }
  | { name: 'gallery' }
  | { name: 'contact'; tab?: string }
  | { name: 'careers' }
  | { name: 'privacy' }
  | { name: 'terms' };

export interface CartItem { productId: string; qty: number }
export interface CartLine extends CartItem { product: Product }

interface StoreCtx {
  route: Route;
  navigate: (r: Route) => void;
  cart: CartItem[];
  cartLines: CartLine[];
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  lastAdded: number; // timestamp to trigger cart badge bounce
}

const Store = createContext<StoreCtx | null>(null);

const load = <T,>(key: string, fallback: T): T => {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<Route>(() => urlToRoute(window.location.hash) ?? { name: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() => load('dd-cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => load('dd-wishlist', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(0);

  useEffect(() => { localStorage.setItem('dd-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('dd-wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const navigate = useCallback((r: Route) => {
    const url = routeToUrl(r);
    if (window.location.hash !== url) window.location.hash = url;
    setRoute(r);
    setCartOpen(false);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = urlToRoute(window.location.hash);
      if (next) setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const addToCart = useCallback((productId: string, qty = 1) => {
    setCart((c) => {
      const found = c.find((i) => i.productId === productId);
      if (found) return c.map((i) => (i.productId === productId ? { ...i, qty: i.qty + qty } : i));
      return [...c, { productId, qty }];
    });
    setLastAdded(Date.now());
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((c) => (qty <= 0 ? c.filter((i) => i.productId !== productId) : c.map((i) => (i.productId === productId ? { ...i, qty } : i))));
  }, []);

  const removeFromCart = useCallback((productId: string) => setCart((c) => c.filter((i) => i.productId !== productId)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((w) => (w.includes(productId) ? w.filter((x) => x !== productId) : [...w, productId]));
  }, []);

  const cartLines = useMemo<CartLine[]>(
    () => cart.map((i) => ({ ...i, product: getProduct(i.productId)! })).filter((i) => i.product),
    [cart]
  );
  const cartCount = cartLines.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartLines.reduce((s, i) => s + i.qty * i.product.price, 0);

  const value = useMemo(
    () => ({ route, navigate, cart, cartLines, cartCount, cartTotal, addToCart, setQty, removeFromCart, clearCart, cartOpen, setCartOpen, wishlist, toggleWishlist, lastAdded }),
    [route, navigate, cart, cartLines, cartCount, cartTotal, addToCart, setQty, removeFromCart, clearCart, cartOpen, wishlist, toggleWishlist, lastAdded]
  );
  return <Store.Provider value={value}>{children}</Store.Provider>;
}

export function useStore() {
  const ctx = useContext(Store);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
