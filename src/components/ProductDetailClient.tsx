"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Plus,
  Minus,
  ChevronDown,
  ArrowLeft,
  ShieldCheck,
  Check,
  Heart,
} from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { items, addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user, openAuthModal } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<"ingredients" | "usage" | null>(
    "ingredients"
  );
  const [added, setAdded] = useState(false);

  const galleryImages = product.gallery?.length
    ? product.gallery
    : [
        product.image,
        "https://images.unsplash.com/photo-1556228852-6d35a585d566?auto=format&fit=crop&w=900&q=85",
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=85",
      ];
  const [activeImage, setActiveImage] = useState(galleryImages[0]);

  const wishlisted = Boolean(user) && isWishlisted(product.id);
  const quantityInBag =
    items.find((item) => item.product.id === product.id)?.quantity ?? 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-obsidian/60 hover:text-maroon transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Shop
        </Link>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Product Image & Gallery Swatches */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[4/5] bg-white border border-black/10 overflow-hidden">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-medium ${
                  product.badge === "Bestseller"
                    ? "bg-maroon text-cream"
                    : "bg-obsidian text-cream"
                }`}
              >
                {product.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  openAuthModal();
                  return;
                }
                toggleWishlist(product.id);
              }}
              className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center border backdrop-blur-sm transition-colors ${
                wishlisted
                  ? "bg-maroon border-maroon text-cream"
                  : "bg-white/90 border-black/10 text-obsidian hover:text-maroon"
              }`}
              aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? "fill-cream" : ""}`} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`relative aspect-[4/3] bg-white border overflow-hidden transition-all ${
                  activeImage === imgUrl
                    ? "border-maroon ring-1 ring-maroon"
                    : "border-black/10 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgUrl}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3 border-b border-black/10 pb-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.18em] text-maroon font-medium">
                {product.category} &middot; {product.volume}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-obsidian">
                <Star className="w-4 h-4 fill-maroon text-maroon" />
                <span className="font-medium">{product.rating.toFixed(1)}</span>
                <span className="text-obsidian/50">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-obsidian leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-obsidian/70">{product.shortTagline}</p>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-serif text-2xl text-obsidian font-medium">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-obsidian/40 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <span className="text-[11px] text-obsidian/55">
                Inclusive of all taxes
              </span>
            </div>
          </div>

          <p className="text-sm text-obsidian/80 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="inline-flex items-center justify-between border border-black/15 bg-white px-2 h-12 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-obsidian/70 hover:text-maroon transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium text-obsidian">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-obsidian/70 hover:text-maroon transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full sm:w-auto sm:flex-1 h-12 min-h-[48px] shrink-0 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Bag
                </>
              ) : (
                `Add to Cart — ${formatINR(product.price * quantity)}`
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-obsidian/65 pt-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-maroon" />
              <span>
                Dermatologist tested &middot; Complimentary shipping over ₹999
              </span>
            </div>
            {quantityInBag > 0 && (
              <span className="px-2.5 py-1 bg-maroon/10 text-maroon font-medium text-[11px] uppercase tracking-[0.12em]">
                {quantityInBag} in bag
              </span>
            )}
          </div>

          {/* Expandable Accordions */}
          <div className="border-t border-black/10 pt-2 divide-y divide-black/10">
            {/* Key Ingredients Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSection((prev) =>
                    prev === "ingredients" ? null : "ingredients"
                  )
                }
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="font-serif text-base text-obsidian">
                  Key Ingredients
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-obsidian/70 transition-transform duration-200 ${
                    openSection === "ingredients" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "ingredients" && (
                <div className="pb-5 space-y-3">
                  {product.keyIngredients.map((ing) => (
                    <div
                      key={ing.name}
                      className="bg-white border border-black/10 p-3.5"
                    >
                      <p className="text-xs font-semibold text-maroon uppercase tracking-[0.08em]">
                        {ing.name}
                      </p>
                      <p className="text-xs text-obsidian/75 mt-1 leading-relaxed">
                        {ing.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* How to Use Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSection((prev) => (prev === "usage" ? null : "usage"))
                }
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="font-serif text-base text-obsidian">
                  How to Use
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-obsidian/70 transition-transform duration-200 ${
                    openSection === "usage" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "usage" && (
                <ol className="pb-5 space-y-2.5 list-decimal list-inside text-xs sm:text-sm text-obsidian/75 leading-relaxed">
                  {product.howToUse.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
