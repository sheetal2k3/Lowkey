"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS, formatINR } from "@/data/products";

const FREE_SHIPPING_THRESHOLD = 999;

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    cartCount,
    promoCode,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    discountedSubtotal,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const progress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  // "Pairs Well With" upsell: up to 2 products not currently in the bag
  const inBagIds = new Set(items.map((i) => i.product.id));
  const upsells = PRODUCTS.filter((p) => !inBagIds.has(p.id)).slice(0, 2);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
    if (res.ok) setPromoInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian/50 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-black/10 animate-drawer-in"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="font-serif text-xl text-obsidian tracking-wide">
              Your Bag
            </h2>
            <span className="text-xs text-obsidian/60">({cartCount})</span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-obsidian/70 hover:text-maroon transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3.5 bg-cream border-b border-black/10">
          <div className="flex items-center justify-between text-xs mb-2">
            {remaining === 0 ? (
              <span className="text-maroon font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                You&apos;ve unlocked complimentary shipping!
              </span>
            ) : (
              <span className="text-obsidian/80">
                Add{" "}
                <strong className="text-maroon font-semibold">
                  {formatINR(remaining)}
                </strong>{" "}
                more for complimentary shipping
              </span>
            )}
            <span className="text-[11px] text-obsidian/50">{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-black/10 overflow-hidden">
            <div
              className="h-full bg-maroon transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items + Pairs Well With */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-cream border border-black/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-maroon/70 stroke-[1.5]" />
              </div>
              <p className="font-serif text-lg text-obsidian mb-1.5">
                Your bag is currently empty
              </p>
              <p className="text-xs text-obsidian/60 max-w-xs mb-6 leading-relaxed">
                Explore our clinical-luxury formulations crafted for barrier
                health and everyday radiance.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.15em] px-6 py-3 transition-colors"
              >
                Explore Shop
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-black/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={closeCart}
                      className="relative w-20 h-24 bg-cream border border-black/10 shrink-0 overflow-hidden"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={closeCart}
                            className="font-serif text-sm text-obsidian hover:text-maroon transition-colors leading-snug"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="text-obsidian/40 hover:text-maroon transition-colors p-0.5"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-obsidian/55 mt-0.5">
                          {product.volume} &middot; {product.category}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-black/15">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            className="px-2 py-1 text-obsidian/70 hover:text-maroon transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-obsidian">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            className="px-2 py-1 text-obsidian/70 hover:text-maroon transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-obsidian">
                          {formatINR(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pairs Well With Upsell */}
              {upsells.length > 0 && (
                <div className="border-t border-black/10 pt-5 space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-maroon font-semibold">
                    Pairs Well With
                  </p>
                  <div className="space-y-2.5">
                    {upsells.map((up) => (
                      <div
                        key={up.id}
                        className="flex items-center gap-3 bg-cream/70 border border-black/10 p-2.5"
                      >
                        <div className="relative w-12 h-14 bg-white border border-black/10 shrink-0 overflow-hidden">
                          <Image
                            src={up.image}
                            alt={up.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/product/${up.slug}`}
                            onClick={closeCart}
                            className="font-serif text-xs text-obsidian hover:text-maroon truncate block"
                          >
                            {up.name}
                          </Link>
                          <p className="text-[11px] font-medium text-obsidian/75">
                            {formatINR(up.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(up, 1)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] bg-white hover:bg-maroon text-obsidian hover:text-cream border border-black/15 hover:border-maroon transition-colors shrink-0"
                        >
                          <Plus className="w-3 h-3" />
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer with Promo Code */}
        {items.length > 0 && (
          <div className="border-t border-black/10 px-6 py-5 bg-cream/60 space-y-3.5">
            {/* Promo Code Form */}
            {promoCode ? (
              <div className="flex items-center justify-between bg-white border border-maroon/30 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-maroon font-medium">
                  <Tag className="w-3.5 h-3.5" />
                  {promoCode} (10% off)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removePromoCode();
                    setPromoFeedback(null);
                  }}
                  className="text-[11px] text-obsidian/55 hover:text-maroon underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try LOWKEY10)"
                  className="flex-1 px-3 py-2 text-xs bg-white border border-black/15 focus:outline-none focus:border-maroon"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] bg-obsidian hover:bg-maroon text-cream transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            {promoFeedback && !promoCode && (
              <p className="text-[11px] text-maroon">{promoFeedback}</p>
            )}

            <div className="space-y-1">
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-xs text-maroon">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-obsidian/70">
                  Subtotal
                </span>
                <span className="font-serif text-lg text-obsidian font-medium">
                  {formatINR(discountedSubtotal)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] py-3.5 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
