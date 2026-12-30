"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { CartItem } from "@/context/CartContext";

export interface SavedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
}

interface OrdersContextValue {
  orders: SavedOrder[];
  addOrder: (order: SavedOrder) => void;
}

const STORAGE_KEY = "lowkey_orders_v1";
const ORDERS_EVENT = "lowkey-orders-change";
const EMPTY_SNAPSHOT = "[]";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ORDERS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ORDERS_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function writeStorage(orders: SavedOrder[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    window.dispatchEvent(new Event(ORDERS_EVENT));
  } catch {
    // Ignore storage errors
  }
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const orders = useMemo<SavedOrder[]>(() => {
    try {
      const parsed = JSON.parse(raw) as SavedOrder[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [raw]);

  const addOrder = useCallback((order: SavedOrder) => {
    const current = JSON.parse(getSnapshot()) as SavedOrder[];
    writeStorage([order, ...current]);
  }, []);

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) {
    throw new Error("useOrders must be used within an OrdersProvider");
  }
  return ctx;
}
