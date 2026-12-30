"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  promoCode: string | null;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  discountAmount: number;
  discountedSubtotal: number;
}

const STORAGE_KEY = "lowkey_cart_v1";
const PROMO_KEY = "lowkey_promo_v1";
const CART_EVENT = "lowkey-cart-change";
const PROMO_EVENT = "lowkey-promo-change";
const EMPTY_SNAPSHOT = "[]";

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function subscribeToPromo(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PROMO_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROMO_EVENT, callback);
  };
}

function getCartSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getPromoSnapshot(): string {
  try {
    return window.localStorage.getItem(PROMO_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerCartSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function getServerPromoSnapshot(): string {
  return "";
}

function writeCartStorage(nextItems: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function writePromoStorage(code: string | null) {
  try {
    if (code) {
      window.localStorage.setItem(PROMO_KEY, code);
    } else {
      window.localStorage.removeItem(PROMO_KEY);
    }
    window.dispatchEvent(new Event(PROMO_EVENT));
  } catch {
    // Ignore storage errors
  }
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const rawPromo = useSyncExternalStore(
    subscribeToPromo,
    getPromoSnapshot,
    getServerPromoSnapshot
  );

  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(rawCart) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawCart]);

  const promoCode = rawPromo || null;
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const safeQty = Math.max(1, quantity);
    const current = JSON.parse(getCartSnapshot()) as CartItem[];
    const existing = current.find((item) => item.product.id === product.id);
    const next = existing
      ? current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        )
      : [...current, { product, quantity: safeQty }];
    writeCartStorage(next);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const current = JSON.parse(getCartSnapshot()) as CartItem[];
    writeCartStorage(current.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = JSON.parse(getCartSnapshot()) as CartItem[];
    const next =
      quantity <= 0
        ? current.filter((item) => item.product.id !== productId)
        : current.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          );
    writeCartStorage(next);
  }, []);

  const clearCart = useCallback(() => {
    writeCartStorage([]);
    writePromoStorage(null);
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "LOWKEY10") {
      writePromoStorage("LOWKEY10");
      return { ok: true, message: "10% off applied (LOWKEY10)" };
    }
    return { ok: false, message: "Invalid code. Try LOWKEY10 for 10% off." };
  }, []);

  const removePromoCode = useCallback(() => {
    writePromoStorage(null);
  }, []);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount =
    promoCode === "LOWKEY10" ? Math.round(cartTotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, cartTotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        promoCode,
        applyPromoCode,
        removePromoCode,
        discountAmount,
        discountedSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
