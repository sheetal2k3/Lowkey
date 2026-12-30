"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

export interface AuthUser {
  name: string;
  email?: string;
  phone?: string;
  provider: "google" | "phone";
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInWithGoogle: () => void;
  createPhoneAccount: (name: string, phone: string) => void;
  signOut: () => void;
}

const STORAGE_KEY = "lowkey_auth_v1";
const AUTH_EVENT = "lowkey-auth-change";

function subscribeToAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getAuthSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "null";
  } catch {
    return "null";
  }
}

function getServerAuthSnapshot(): string {
  return "null";
}

function writeAuthStorage(nextUser: AuthUser | null) {
  try {
    if (nextUser) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    window.dispatchEvent(new Event(AUTH_EVENT));
  } catch {
    // Ignore storage errors
  }
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const rawUser = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const user = useMemo<AuthUser | null>(() => {
    try {
      const parsed = JSON.parse(rawUser) as AuthUser | null;
      return parsed && typeof parsed.name === "string" ? parsed : null;
    } catch {
      return null;
    }
  }, [rawUser]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const signInWithGoogle = useCallback(() => {
    writeAuthStorage({
      name: "Aanya Mehta",
      email: "aanya.mehta@gmail.com",
      provider: "google",
    });
    setIsAuthModalOpen(false);
  }, []);

  const createPhoneAccount = useCallback((name: string, phone: string) => {
    writeAuthStorage({
      name: name.trim(),
      phone: phone.trim(),
      provider: "phone",
    });
    setIsAuthModalOpen(false);
  }, []);

  const signOut = useCallback(() => {
    writeAuthStorage(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        signInWithGoogle,
        createPhoneAccount,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
