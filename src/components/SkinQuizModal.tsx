"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ArrowRight, RotateCcw, Sparkles, Check } from "lucide-react";
import { PRODUCTS, formatINR, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SkinType = "oily" | "dry" | "sensitive" | "balanced";
type SkinGoal = "brighten" | "pores" | "barrier" | "renewal";

const SKIN_TYPES: { id: SkinType; label: string; desc: string }[] = [
  { id: "oily", label: "Oily / Combination", desc: "Shine in T-zone, occasional congestion" },
  { id: "dry", label: "Dry / Dehydrated", desc: "Tightness, dullness, or flaky patches" },
  { id: "sensitive", label: "Sensitive / Reactive", desc: "Redness, easily irritated by actives" },
  { id: "balanced", label: "Normal / Balanced", desc: "Comfortable, seeking daily maintenance" },
];

const SKIN_GOALS: { id: SkinGoal; label: string; desc: string }[] = [
  { id: "brighten", label: "Brighten & Fade Marks", desc: "Target dullness & post-acne spots" },
  { id: "pores", label: "Refine Pores & Oil", desc: "Balance sebum & smooth texture" },
  { id: "barrier", label: "Deep Barrier Repair", desc: "Restore bounce & calm irritation" },
  { id: "renewal", label: "Overnight Resurfacing", desc: "Smooth fine lines & boost firmness" },
];

function getRecommendedRoutine(
  skinType: SkinType,
  goal: SkinGoal
): { role: string; product: Product }[] {
  const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

  const cleanser =
    skinType === "dry" || skinType === "sensitive"
      ? byId("lk-06") // Hyaluronic Hydration Toner
      : byId("lk-01"); // Gentle Amino Facewash

  const treatmentMap: Record<SkinGoal, Product> = {
    brighten: byId("lk-02"), // 15% Vitamin C Glow Serum
    pores: byId("lk-03"), // Niacinamide + Zinc Serum
    barrier: byId("lk-04"), // Ceramide Barrier Cream
    renewal: byId("lk-07"), // Retinol Night Renewal
  };

  const finisher =
    goal === "barrier"
      ? byId("lk-05") // SPF 50+ Matte Sunscreen
      : skinType === "dry" || skinType === "sensitive"
      ? byId("lk-04") // Ceramide Barrier Cream
      : byId("lk-05"); // SPF 50+ Matte Sunscreen

  return [
    { role: "Step 01 · Prep", product: cleanser },
    { role: "Step 02 · Target", product: treatmentMap[goal] },
    { role: "Step 03 · Seal & Protect", product: finisher },
  ];
}

export default function SkinQuizModal({ isOpen, onClose }: SkinQuizModalProps) {
  const { addToCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [skinType, setSkinType] = useState<SkinType | null>(null);
  const [goal, setGoal] = useState<SkinGoal | null>(null);
  const [addedAll, setAddedAll] = useState(false);

  if (!isOpen) return null;

  const routine =
    skinType && goal ? getRecommendedRoutine(skinType, goal) : [];
  const routineTotal = routine.reduce((sum, r) => sum + r.product.price, 0);

  const handleReset = () => {
    setStep(1);
    setSkinType(null);
    setGoal(null);
    setAddedAll(false);
  };

  const handleAddRoutine = () => {
    routine.forEach(({ product }) => addToCart(product, 1));
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-obsidian/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white border border-black/15 p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-obsidian/60 hover:text-maroon transition-colors"
          aria-label="Close skin quiz"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold">
                Question 01 of 02
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-obsidian mt-1">
                How does your skin usually feel?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SKIN_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSkinType(item.id);
                    setStep(2);
                  }}
                  className="text-left p-4 sm:p-5 bg-cream/60 hover:bg-maroon hover:text-cream border border-black/15 hover:border-maroon transition-colors group"
                >
                  <p className="font-serif text-base font-medium">
                    {item.label}
                  </p>
                  <p className="text-xs opacity-70 mt-1">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pr-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold">
                  Question 02 of 02
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-obsidian mt-1">
                  What&apos;s your #1 skin goal right now?
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SKIN_GOALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setGoal(item.id);
                    setStep(3);
                  }}
                  className="text-left p-4 sm:p-5 bg-cream/60 hover:bg-maroon hover:text-cream border border-black/15 hover:border-maroon transition-colors"
                >
                  <p className="font-serif text-base font-medium">
                    {item.label}
                  </p>
                  <p className="text-xs opacity-70 mt-1">{item.desc}</p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs uppercase tracking-[0.14em] text-obsidian/60 hover:text-maroon underline"
            >
              Back
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pr-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Your Tailored 3-Step Ritual
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-obsidian mt-1">
                  Curated for Your Skin
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-obsidian/60 hover:text-maroon self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {routine.map(({ role, product }) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="group bg-cream/60 border border-black/10 hover:border-maroon/40 transition-colors flex flex-col"
                >
                  <div className="px-3 py-2 border-b border-black/10 text-[10px] uppercase tracking-[0.14em] text-maroon font-semibold bg-white">
                    {role}
                  </div>
                  <div className="relative aspect-[4/4.2] bg-white overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="200px"
                    />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <p className="font-serif text-sm text-obsidian group-hover:text-maroon leading-snug">
                      {product.name}
                    </p>
                    <p className="text-xs font-semibold text-obsidian/80 mt-2">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-black/10">
              <p className="text-xs text-obsidian/65">
                Complete 3-Step Routine Total:{" "}
                <strong className="text-obsidian font-semibold">
                  {formatINR(routineTotal)}
                </strong>
              </p>

              <button
                type="button"
                onClick={handleAddRoutine}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-7 py-3.5 transition-colors"
              >
                {addedAll ? (
                  <>
                    <Check className="w-4 h-4" />
                    Routine Added to Bag
                  </>
                ) : (
                  <>
                    Add All 3 to Bag
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
