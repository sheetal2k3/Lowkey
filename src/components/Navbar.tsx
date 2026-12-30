"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  User,
  LogOut,
  Heart,
  Package,
  ChevronDown,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { PRODUCTS, formatINR } from "@/data/products";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=Serums", label: "Serums" },
  { href: "/#philosophy", label: "Philosophy" },
];

export default function Navbar() {
  const { cartCount, openCart, addToCart } = useCart();
  const { user, openAuthModal, signOut } = useAuth();
  const { wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signInAnimating, setSignInAnimating] = useState(false);
  const [bagAnimating, setBagAnimating] = useState(false);

  const triggerSignInAnim = () => {
    setSignInAnimating(true);
    window.setTimeout(() => setSignInAnimating(false), 320);
  };

  const triggerBagAnim = () => {
    setBagAnimating(true);
    window.setTimeout(() => setBagAnimating(false), 320);
  };

  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target as Node)
      ) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter((p) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortTagline.toLowerCase().includes(q) ||
          p.keyIngredients.some((ing) => ing.name.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-obsidian text-cream text-[10px] sm:text-[11px] tracking-[0.18em] uppercase py-2 px-4 text-center">
        Complimentary Shipping Over ₹999 &nbsp;&middot;&nbsp; Dermatologist-Tested Clinical Formulas
      </div>

      {/* Minimalist Editorial Navbar */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-black/10">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Mobile/iPad Menu + Desktop Logo & Nav Links */}
          <div className="flex items-center gap-6 lg:gap-10 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-1.5 -ml-1.5 text-obsidian hover:text-maroon transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <Link
              href="/"
              className="flex items-center shrink-0 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
            >
              <div className="relative h-9 w-22 sm:h-10 sm:w-24 bg-maroon overflow-hidden">
                <Image
                  src="/lowkey-logo.jpg"
                  alt="LOWKEY"
                  fill
                  className="object-contain p-0.5"
                  sizes="96px"
                  priority
                />
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.16em] text-obsidian/75 hover:text-maroon transition-colors font-medium whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Underline Search (Desktop) + Account + Bag */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 flex-1 justify-end">
            {/* Minimalist Underline Inline Search */}
            <div
              ref={searchBoxRef}
              className="hidden lg:block relative w-full max-w-[260px] xl:max-w-[300px]"
            >
              <div className="relative flex items-center border-b border-black/20 focus-within:border-maroon transition-colors">
                <Search className="w-3.5 h-3.5 text-obsidian/45 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchFocused(false);
                    }
                  }}
                  placeholder="Search formulations..."
                  className="w-full pl-2.5 pr-6 py-1.5 text-xs bg-transparent focus:outline-none text-obsidian placeholder:text-obsidian/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-obsidian/40 hover:text-maroon p-0.5"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Live Dropdown Results */}
              {searchFocused && searchQuery.trim() && (
                <div className="absolute right-0 left-0 top-full mt-2.5 bg-white border border-black/15 shadow-xl max-h-80 overflow-y-auto divide-y divide-black/10 z-50">
                  {searchResults.length === 0 ? (
                    <p className="p-4 text-xs text-obsidian/60 text-center">
                      No formulations found for &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    searchResults.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 p-3 hover:bg-cream/60 transition-colors"
                      >
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center gap-3 min-w-0 flex-1"
                        >
                          <div className="relative w-10 h-12 bg-cream border border-black/10 shrink-0 overflow-hidden">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[9px] uppercase tracking-[0.14em] text-maroon font-medium">
                              {product.category}
                            </p>
                            <p className="font-serif text-sm text-obsidian truncate">
                              {product.name}
                            </p>
                            <p className="text-xs font-medium text-obsidian/75">
                              {formatINR(product.price)}
                            </p>
                          </div>
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToCart(product, 1)}
                          className="px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] bg-cream hover:bg-maroon text-obsidian hover:text-cream border border-black/15 hover:border-maroon transition-colors shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Account Dropdown (when signed in) or Sign In */}
            {user ? (
              <div ref={accountRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => {
                    triggerSignInAnim();
                    setAccountOpen((prev) => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-obsidian hover:text-maroon transition-all active:scale-90 py-1 ${
                    signInAnimating ? "animate-press-pop" : ""
                  }`}
                >
                  <User className="w-3.5 h-3.5 text-maroon" />
                  <span className="max-w-[90px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      accountOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-full mt-3 w-52 bg-white border border-black/15 shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-black/10">
                      <p className="text-xs font-medium text-obsidian truncate">
                        {user.name}
                      </p>
                      <p className="text-[11px] text-obsidian/55 truncate">
                        {user.email ?? user.phone}
                      </p>
                    </div>

                    <Link
                      href="/wishlist"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-xs text-obsidian/80 hover:bg-cream hover:text-maroon transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Heart className="w-3.5 h-3.5" />
                        Wishlist
                      </span>
                      {wishlistCount > 0 && (
                        <span className="text-[10px] font-semibold text-maroon">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/orders"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-xs text-obsidian/80 hover:bg-cream hover:text-maroon transition-colors"
                    >
                      <Package className="w-3.5 h-3.5" />
                      Order History
                    </Link>

                    <div className="border-t border-black/10 mt-1 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          signOut();
                          setAccountOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-maroon hover:bg-maroon hover:text-cream transition-colors text-left"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  triggerSignInAnim();
                  openAuthModal();
                }}
                className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-obsidian/80 hover:text-maroon transition-all active:scale-90 whitespace-nowrap ${
                  signInAnimating ? "animate-press-pop" : ""
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}

            {/* Shopping Bag */}
            <button
              type="button"
              onClick={() => {
                triggerBagAnim();
                openCart();
              }}
              className={`relative inline-flex items-center gap-1.5 text-obsidian hover:text-maroon transition-all active:scale-90 py-1 ${
                bagAnimating ? "animate-press-pop" : ""
              }`}
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.15em] font-medium">
                Bag
              </span>
              {cartCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-maroon text-cream text-[10px] font-medium flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-black/10 bg-white px-6 py-5 space-y-5">
            <div className="relative flex items-center border-b border-black/20 focus-within:border-maroon">
              <Search className="w-4 h-4 text-obsidian/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulations..."
                className="w-full pl-2.5 pr-4 py-2 text-sm bg-transparent focus:outline-none"
              />
            </div>

            {searchQuery.trim() && (
              <div className="border border-black/10 divide-y divide-black/10 max-h-56 overflow-y-auto">
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchQuery("");
                    }}
                    className="flex items-center justify-between p-3 text-sm"
                  >
                    <span className="font-serif text-obsidian">
                      {product.name}
                    </span>
                    <span className="text-xs font-medium text-maroon">
                      {formatINR(product.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs uppercase tracking-[0.16em] text-obsidian hover:text-maroon py-1"
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <>
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs uppercase tracking-[0.16em] text-obsidian hover:text-maroon py-1"
                  >
                    Wishlist ({wishlistCount})
                  </Link>
                  <Link
                    href="/orders"
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs uppercase tracking-[0.16em] text-obsidian hover:text-maroon py-1"
                  >
                    Order History
                  </Link>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-black/10">
              {user ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-obsidian">
                    {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] bg-maroon text-cream"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal();
                  }}
                  className="w-full py-2.5 text-xs uppercase tracking-[0.14em] bg-maroon text-cream"
                >
                  Sign In / Create Account
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
