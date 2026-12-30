"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  Lock,
  ShoppingBag,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { useCart, type CartItem } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrdersContext";
import { AuthCardContent } from "@/components/AuthModal";
import { formatINR } from "@/data/products";

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 99;

interface ConfirmedOrder {
  orderId: string;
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

export default function CheckoutPage() {
  const {
    items,
    cartTotal,
    promoCode,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    discountedSubtotal,
    clearCart,
  } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [prevUserKey, setPrevUserKey] = useState("");

  const userKey = user ? `${user.name}|${user.email ?? ""}|${user.phone ?? ""}` : "";
  if (user && userKey !== prevUserKey) {
    setPrevUserKey(userKey);
    if (!fullName && user.name) setFullName(user.name);
    if (!email && user.email) setEmail(user.email);
    if (!phone && user.phone) setPhone(user.phone);
  }
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const shippingCost =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0
      ? 0
      : SHIPPING_FEE;
  const orderTotal = discountedSubtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderId = `LK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: ConfirmedOrder = {
      orderId,
      customerName: fullName,
      email,
      address,
      city,
      state,
      pincode,
      paymentMethod,
      items: [...items],
      subtotal: cartTotal,
      discount: discountAmount,
      promoCode,
      shipping: shippingCost,
      total: orderTotal,
    };
    addOrder({
      ...newOrder,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    });
    setConfirmedOrder(newOrder);
    clearCart();
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-cream min-h-[75vh] py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-black/10 p-8 sm:p-12 space-y-6">
            <div className="flex items-center gap-3 text-maroon">
              <CheckCircle2 className="w-8 h-8 stroke-[1.6]" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-medium">
                  Order Confirmed
                </p>
                <h1 className="font-serif text-2xl sm:text-3xl text-obsidian">
                  Thank you, {confirmedOrder.customerName}
                </h1>
              </div>
            </div>

            <p className="text-sm text-obsidian/70 leading-relaxed">
              Your clinical ritual is being prepared. A confirmation receipt has been sent to{" "}
              <strong className="text-obsidian font-medium">
                {confirmedOrder.email}
              </strong>
              .
            </p>

            <div className="bg-cream border border-black/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="uppercase tracking-[0.14em] text-obsidian/50 mb-1">
                  Order Reference
                </p>
                <p className="font-semibold text-maroon text-sm">
                  {confirmedOrder.orderId}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] text-obsidian/50 mb-1">
                  Payment Method
                </p>
                <p className="font-medium text-obsidian">
                  {confirmedOrder.paymentMethod}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="uppercase tracking-[0.14em] text-obsidian/50 mb-1">
                  Shipping To
                </p>
                <p className="text-obsidian/80">
                  {confirmedOrder.address}, {confirmedOrder.city},{" "}
                  {confirmedOrder.state} — {confirmedOrder.pincode}
                </p>
              </div>
            </div>

            <div className="border-t border-black/10 pt-5 space-y-3">
              <h2 className="text-xs uppercase tracking-[0.16em] text-obsidian/60">
                Receipt Summary
              </h2>
              <ul className="divide-y divide-black/10 text-sm">
                {confirmedOrder.items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="py-2.5 flex items-center justify-between"
                  >
                    <span className="text-obsidian/85">
                      {product.name}{" "}
                      <span className="text-obsidian/50">× {quantity}</span>
                    </span>
                    <span className="font-medium text-obsidian">
                      {formatINR(product.price * quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-black/10 pt-3 space-y-1.5 text-sm">
                <div className="flex justify-between text-obsidian/70">
                  <span>Shipping</span>
                  <span>
                    {confirmedOrder.shipping === 0
                      ? "Complimentary"
                      : formatINR(confirmedOrder.shipping)}
                  </span>
                </div>
                <div className="flex justify-between font-serif text-lg text-obsidian pt-1">
                  <span>Total Paid</span>
                  <span className="text-maroon font-semibold">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/orders"
                className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
              >
                View Order History
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-black/15 hover:border-maroon text-obsidian hover:text-maroon text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white border border-black/10 p-10 max-w-md w-full text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-black/10 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-maroon" />
          </div>
          <h1 className="font-serif text-2xl text-obsidian">
            Your bag is empty
          </h1>
          <p className="text-xs text-obsidian/65 leading-relaxed">
            Add clinical skincare formulations to your bag before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
          >
            Explore Shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-cream py-12 sm:py-16 min-h-[75vh]">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="bg-white border border-black/10 p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs text-maroon bg-maroon/5 border border-maroon/15 px-3.5 py-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                Please sign in or create an account to complete your purchase ({items.length}{" "}
                {items.length === 1 ? "item" : "items"} in bag).
              </span>
            </div>
            <AuthCardContent
              title="Account Required to Checkout"
              subtitle="Sign in with Google or create an account using your phone number to place your order."
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-black/10 pb-6 mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-1.5">
            Secure Checkout
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-obsidian">
            Complete Your Order
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Column: Shipping Info */}
          <div className="lg:col-span-7 bg-white border border-black/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-xl text-obsidian border-b border-black/10 pb-3">
              Shipping Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aanya Mehta"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aanya@example.com"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat 402, Pali Hill Residences, Bandra West"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Maharashtra"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-obsidian/70 mb-1.5">
                  PIN Code
                </label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  title="Enter a valid 6-digit PIN code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="400050"
                  className="w-full px-3.5 py-3 text-sm bg-cream/50 border border-black/15 focus:outline-none focus:border-maroon"
                />
              </div>
            </div>

            {/* Editorial Segmented Payment Switcher */}
            <div className="pt-5 border-t border-black/10 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl text-obsidian">
                  Payment Method
                </h2>
                <span className="text-[10px] uppercase tracking-[0.18em] text-obsidian/50 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-maroon" />
                  Encrypted
                </span>
              </div>

              {/* 3-Tab Minimalist Bar */}
              <div className="grid grid-cols-3 border border-black/15 bg-cream/40">
                {[
                  { id: "UPI", num: "01", label: "UPI" },
                  { id: "Credit / Debit Card", num: "02", label: "Card" },
                  { id: "Cash on Delivery", num: "03", label: "Cash" },
                ].map((tab) => {
                  const active = paymentMethod === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPaymentMethod(tab.id)}
                      className={`py-3 px-2 text-center border-r last:border-r-0 border-black/15 transition-colors ${
                        active
                          ? "bg-maroon text-cream"
                          : "text-obsidian/70 hover:text-maroon hover:bg-white"
                      }`}
                    >
                      <span
                        className={`block text-[9px] uppercase tracking-[0.2em] ${
                          active ? "text-cream/70" : "text-obsidian/40"
                        }`}
                      >
                        {tab.num}
                      </span>
                      <span className="font-serif text-sm sm:text-base">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Minimalist Active Panel */}
              <div className="bg-cream/50 border border-black/10 p-5">
                {paymentMethod === "UPI" && (
                  <div className="space-y-3">
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-obsidian/60">
                      UPI ID (Optional for Instant QR)
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@upi"
                      className="w-full py-2.5 text-sm bg-transparent border-b border-black/25 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/35"
                    />
                    <p className="text-[11px] text-obsidian/55">
                      Pay instantly via any UPI app or scan the QR at confirmation.
                    </p>
                  </div>
                )}

                {paymentMethod === "Credit / Debit Card" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-obsidian/60 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4532 •••• •••• 8810"
                        className="w-full py-2 text-sm bg-transparent border-b border-black/25 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/35"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-obsidian/60 mb-1">
                        Expiry
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="w-full py-2 text-sm bg-transparent border-b border-black/25 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/35"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-obsidian/60 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full py-2 text-sm bg-transparent border-b border-black/25 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/35"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === "Cash on Delivery" && (
                  <div className="space-y-1">
                    <p className="font-serif text-sm text-obsidian">
                      Pay at your doorstep
                    </p>
                    <p className="text-xs text-obsidian/60 leading-relaxed">
                      Settle your order in cash or UPI upon delivery. No additional COD fee.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 bg-white border border-black/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-xl text-obsidian border-b border-black/10 pb-3">
              Order Summary
            </h2>

            <ul className="divide-y divide-black/10 max-h-80 overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-3.5 first:pt-0 flex gap-3.5">
                  <div className="relative w-16 h-20 bg-cream border border-black/10 shrink-0 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm text-obsidian truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-obsidian/55 mt-0.5">
                      Qty: {quantity} &middot; {product.volume}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-obsidian">
                    {formatINR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Promo Code */}
            <div className="border-t border-black/10 pt-4">
              {promoCode ? (
                <div className="flex items-center justify-between bg-cream border border-maroon/25 px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-maroon font-medium">
                    <Tag className="w-3.5 h-3.5" />
                    {promoCode} (10% off)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoError(null);
                    }}
                    className="text-[11px] text-obsidian/55 hover:text-maroon underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (LOWKEY10)"
                      className="flex-1 px-3 py-2 text-xs bg-cream/60 border border-black/15 focus:outline-none focus:border-maroon"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const res = applyPromoCode(promoInput);
                        if (res.ok) {
                          setPromoInput("");
                          setPromoError(null);
                        } else {
                          setPromoError(res.message);
                        }
                      }}
                      className="px-4 py-2 text-[11px] uppercase tracking-[0.14em] bg-obsidian hover:bg-maroon text-cream transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-maroon">{promoError}</p>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-black/10 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-obsidian/75">
                <span>Subtotal</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-maroon">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-obsidian/75">
                <span>Shipping</span>
                <span>
                  {shippingCost === 0 ? (
                    <span className="text-maroon font-medium">Complimentary</span>
                  ) : (
                    formatINR(shippingCost)
                  )}
                </span>
              </div>
              <div className="flex justify-between font-serif text-lg text-obsidian border-t border-black/10 pt-3">
                <span>Total</span>
                <span className="font-semibold text-maroon">
                  {formatINR(orderTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] py-4 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              Place Order &mdash; {formatINR(orderTotal)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
