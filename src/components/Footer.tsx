import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-obsidian text-cream border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <div className="relative h-11 w-28 bg-maroon overflow-hidden border border-cream/20">
                <Image
                  src="/lowkey-logo.jpg"
                  alt="LOWKEY"
                  fill
                  className="object-contain p-0.5"
                  sizes="112px"
                />
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-cream/70 max-w-sm leading-relaxed">
              Clinical-luxury skincare formulated with barrier-first actives, transparent percentages, and zero unnecessary filler. Quietly effective, daily essentials.
            </p>
          </div>

          {/* Shop Links */}
          <div className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-cream/50 font-medium">
              Formulations
            </h3>
            <ul className="space-y-2.5 text-xs text-cream/80">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Cleansers"
                  className="hover:text-white transition-colors"
                >
                  Cleansers &amp; Toners
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Serums"
                  className="hover:text-white transition-colors"
                >
                  Targeted Serums
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Moisturizers"
                  className="hover:text-white transition-colors"
                >
                  Barrier Moisturizers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Sun+Care"
                  className="hover:text-white transition-colors"
                >
                  Sun Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Info Links */}
          <div className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-cream/50 font-medium">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-xs text-cream/80">
              <li>
                <Link
                  href="/#philosophy"
                  className="hover:text-white transition-colors"
                >
                  Ingredient Philosophy
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="hover:text-white transition-colors"
                >
                  Clinical Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="hover:text-white transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="hover:text-white transition-colors"
                >
                  Order History
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="hover:text-white transition-colors"
                >
                  Checkout
                </Link>
              </li>
              <li>
                <span className="text-cream/60">care@lowkeyskin.in</span>
              </li>
              <li>
                <span className="text-cream/60">
                  Gachibowli, Hyderabad, Telangana 500032
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-cream/50">
          <p>&copy; {new Date().getFullYear()} LOWKEY Skincare. All rights reserved.</p>
          <p className="tracking-[0.12em] uppercase">
            Dermatologist Tested &middot; Fragrance Free &middot; Cruelty Free
          </p>
        </div>
      </div>
    </footer>
  );
}
