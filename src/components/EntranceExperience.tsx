"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function EntranceExperience() {
  const router = useRouter();
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    // Always return to the Hero section (/) at scroll top on hard load / refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.pathname !== "/" || window.location.hash) {
      router.replace("/");
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 350);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 700);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [router]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-maroon flex flex-col items-center justify-center transition-all duration-350 ease-out ${
        phase === "exiting"
          ? "opacity-0 -translate-y-3 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-5 animate-entrance-logo">
        <div className="relative w-56 sm:w-72 aspect-[16/9] overflow-hidden">
          <Image
            src="/lowkey-logo.jpg"
            alt="LOWKEY"
            fill
            className="object-contain"
            sizes="288px"
            priority
          />
        </div>
        <div className="w-32 h-[1px] bg-cream/25 overflow-hidden">
          <div className="h-full bg-cream animate-entrance-line" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.28em] text-cream/80 font-sans">
          Clinical Skincare
        </p>
      </div>
    </div>
  );
}
