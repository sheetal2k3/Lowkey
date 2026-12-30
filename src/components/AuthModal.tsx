"use client";

import React, { useState } from "react";
import { X, Phone, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export function AuthCardContent({
  title = "Sign in to LOWKEY",
  subtitle = "Create an account with your phone number or continue with Google.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { signInWithGoogle, createPhoneAccount } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    createPhoneAccount(name, phone);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold">
          Member Access
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-obsidian">
          {title}
        </h2>
        <p className="text-xs text-obsidian/65 leading-relaxed">{subtitle}</p>
      </div>

      {/* Dummy Google SSO Button */}
      <button
        type="button"
        onClick={signInWithGoogle}
        className="w-full flex items-center justify-center gap-3 bg-white hover:bg-cream border border-black/15 hover:border-maroon/40 text-obsidian text-xs uppercase tracking-[0.14em] font-medium py-3.5 transition-colors"
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <div className="relative flex items-center justify-center">
        <div className="border-t border-black/10 w-full" />
        <span className="bg-white px-3 text-[10px] uppercase tracking-[0.18em] text-obsidian/45 whitespace-nowrap">
          or with phone
        </span>
        <div className="border-t border-black/10 w-full" />
      </div>

      {/* Normal Account with Phone Number */}
      <form onSubmit={handlePhoneSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rohan Kapoor"
            className="w-full px-3.5 py-3 text-sm bg-cream/60 border border-black/15 focus:outline-none focus:border-maroon"
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-obsidian/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              required
              pattern="[0-9+\-\s]{10,15}"
              title="Enter a valid 10-digit phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full pl-10 pr-3.5 py-3 text-sm bg-cream/60 border border-black/15 focus:outline-none focus:border-maroon"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] py-3.5 inline-flex items-center justify-center gap-2 transition-colors"
        >
          Create Account &amp; Continue
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal } = useAuth();

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-[2px]"
        onClick={closeAuthModal}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-white border border-black/10 p-6 sm:p-8 shadow-2xl animate-modal-in">
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-1.5 text-obsidian/60 hover:text-maroon transition-colors"
          aria-label="Close sign in dialog"
        >
          <X className="w-5 h-5" />
        </button>
        <AuthCardContent />
      </div>
    </div>
  );
}
