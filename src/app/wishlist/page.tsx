"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { AuthCardContent } from "@/components/AuthModal";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlistIds, clearWishlist } = useWishlist();
  const { user } = useAuth();
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  if (!user) {
    return (
      <div className="bg-cream min-h-[75vh] py-12 sm:py-16">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="bg-white border border-black/10 p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs text-maroon bg-maroon/5 border border-maroon/15 px-3.5 py-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Sign in to view and manage your saved wishlist.</span>
            </div>
            <AuthCardContent
              title="Your Wishlist"
              subtitle="Sign in with Google or your phone number to access your saved formulations."
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-black/10 pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-1.5">
              Saved Rituals
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-obsidian">
              Your Wishlist ({savedProducts.length})
            </h1>
          </div>

          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs uppercase tracking-[0.14em] text-obsidian/60 hover:text-maroon underline self-start sm:self-auto"
            >
              Clear All
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-black/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-maroon" />
            </div>
            <h2 className="font-serif text-2xl text-obsidian">
              No saved formulations yet
            </h2>
            <p className="text-xs text-obsidian/65 leading-relaxed">
              Tap the heart icon on any product to save it for your next ritual.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
            >
              Explore Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
