"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Plus, Minus, Heart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user, openAuthModal } = useAuth();

  const cartItem = items.find((item) => item.product.id === product.id);
  const quantityInCart = cartItem?.quantity ?? 0;
  const wishlisted = Boolean(user) && isWishlisted(product.id);

  return (
    <article className="group bg-white border border-black/10 flex flex-col justify-between transition-all duration-300 hover:border-maroon/35 hover:shadow-sm">
      <div className="relative">
        {/* Image Container */}
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[4/5] bg-cream overflow-hidden border-b border-black/10"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {product.badge && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium ${
                product.badge === "Bestseller"
                  ? "bg-maroon text-cream"
                  : "bg-obsidian text-cream"
              }`}
            >
              {product.badge}
            </span>
          )}
        </Link>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => {
            if (!user) {
              openAuthModal();
              return;
            }
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center border backdrop-blur-sm transition-colors ${
            wishlisted
              ? "bg-maroon border-maroon text-cream"
              : "bg-white/90 border-black/10 text-obsidian hover:text-maroon"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-cream" : ""}`} />
        </button>

        {/* Details */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-obsidian/55 font-medium">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-obsidian/80">
              <Star className="w-3.5 h-3.5 fill-maroon text-maroon" />
              <span className="font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-obsidian/45">({product.reviews})</span>
            </div>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-base sm:text-lg text-obsidian group-hover:text-maroon transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-obsidian/65 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortTagline}
          </p>
        </div>
      </div>

      {/* Price & Quick Add / Quantity Stepper */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-sm sm:text-base font-semibold text-obsidian">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-obsidian/40 line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        {quantityInCart > 0 ? (
          <div
            className="inline-flex items-center bg-maroon text-cream border border-maroon"
            aria-label={`${quantityInCart} in bag`}
          >
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantityInCart - 1)}
              className="px-2.5 py-2 hover:bg-maroon-dark transition-colors"
              aria-label={`Decrease ${product.name} quantity`}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-semibold tabular-nums min-w-[24px] text-center">
              {quantityInCart}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantityInCart + 1)}
              className="px-2.5 py-2 hover:bg-maroon-dark transition-colors"
              aria-label={`Increase ${product.name} quantity`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] uppercase tracking-[0.13em] font-medium border bg-cream hover:bg-maroon text-obsidian hover:text-cream border-black/15 hover:border-maroon transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Quick Add
          </button>
        )}
      </div>
    </article>
  );
}
