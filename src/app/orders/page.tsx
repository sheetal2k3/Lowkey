"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Package, RotateCcw, ArrowRight, ShieldCheck } from "lucide-react";
import { useOrders } from "@/context/OrdersContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { AuthCardContent } from "@/components/AuthModal";
import { formatINR } from "@/data/products";

export default function OrdersPage() {
  const { orders } = useOrders();
  const { addToCart, openCart } = useCart();
  const { user } = useAuth();

  const handleReorder = (orderId: string) => {
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return;
    order.items.forEach(({ product, quantity }) => addToCart(product, quantity));
    openCart();
  };

  if (!user) {
    return (
      <div className="bg-cream min-h-[75vh] py-12 sm:py-16">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="bg-white border border-black/10 p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs text-maroon bg-maroon/5 border border-maroon/15 px-3.5 py-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Sign in to view your past orders and reorder stacks.</span>
            </div>
            <AuthCardContent
              title="Order History"
              subtitle="Sign in with Google or your phone number to access your saved orders."
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-black/10 pb-6 mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-1.5">
            Member Archive
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-obsidian">
            Order History
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-black/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-maroon" />
            </div>
            <h2 className="font-serif text-2xl text-obsidian">
              No past orders yet
            </h2>
            <p className="text-xs text-obsidian/65 leading-relaxed">
              Once you complete an order, your receipts and one-tap reorder stacks will appear here.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white border border-black/10 p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-4">
                  <div className="flex flex-wrap items-center gap-6 text-xs">
                    <div>
                      <p className="uppercase tracking-[0.14em] text-obsidian/50">
                        Order
                      </p>
                      <p className="font-semibold text-maroon text-sm mt-0.5">
                        {order.orderId}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-obsidian/50">
                        Placed On
                      </p>
                      <p className="font-medium text-obsidian mt-0.5">
                        {order.createdAt}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-obsidian/50">
                        Total
                      </p>
                      <p className="font-semibold text-obsidian mt-0.5">
                        {formatINR(order.total)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReorder(order.orderId)}
                    className="inline-flex items-center gap-2 bg-cream hover:bg-maroon text-obsidian hover:text-cream border border-black/15 hover:border-maroon text-xs uppercase tracking-[0.14em] px-4 py-2.5 transition-colors self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reorder Stack
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {order.items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 bg-cream/50 border border-black/10 p-3"
                    >
                      <div className="relative w-14 h-16 bg-white border border-black/10 shrink-0 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${product.slug}`}
                          className="font-serif text-sm text-obsidian hover:text-maroon truncate block"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-obsidian/60 mt-0.5">
                          Qty {quantity} &middot; {formatINR(product.price * quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
