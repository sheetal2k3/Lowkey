"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  ShieldCheck,
  FlaskConical,
  Leaf,
  Check,
} from "lucide-react";
import SkinQuizModal from "@/components/SkinQuizModal";
import RevealOnScroll from "@/components/RevealOnScroll";

const REVIEWS = [
  {
    id: "r1",
    name: "Aanya Mehta",
    city: "Mumbai",
    product: "15% Vitamin C Glow Serum",
    quote:
      "My post-acne marks faded noticeably within three weeks without any stinging. The texture sinks in effortlessly under sunscreen.",
  },
  {
    id: "r2",
    name: "Rohan Kapoor",
    city: "Bengaluru",
    product: "SPF 50+ Matte Sunscreen",
    quote:
      "Finally a high-SPF fluid with zero white cast and no midday grease. It feels like wearing nothing at all even in humid weather.",
  },
  {
    id: "r3",
    name: "Nandini Rao",
    city: "New Delhi",
    product: "Ceramide Barrier Cream",
    quote:
      "Rescued my over-exfoliated skin barrier in five days. Rich, calming, and completely fragrance-free—worth every rupee.",
  },
];

const MARQUEE_ITEMS = [
  "BARRIER FIRST",
  "ZERO SYNTHETIC FRAGRANCE",
  "DERMATOLOGIST TESTED",
  "COMPLIMENTARY SHIPPING OVER ₹999",
  "BIO-AVAILABLE ACTIVES",
  "SMALL-BATCH CLINICAL",
];

const MOOD_BENTO = [
  {
    title: "Glass-Skin Radiance",
    subtitle: "15% L-Ascorbic + Ferulic",
    href: "/shop?category=Serums",
    tag: "Serums",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Deep Barrier Repair",
    subtitle: "5-Ceramide + Squalane",
    href: "/shop?category=Moisturizers",
    tag: "Moisturizers",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Zero-Cast Sun Shield",
    subtitle: "SPF 50+ PA++++ Matte",
    href: "/shop?category=Sun+Care",
    tag: "Sun Care",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85",
  },
];

const UGC_FRAMES = [
  {
    caption: "Morning Glow · Mumbai",
    handle: "@aanyamehta",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=85",
  },
  {
    caption: "Zero-Cast SPF Check",
    handle: "@rohankapoor",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
  },
  {
    caption: "Dewy Serum Ritual",
    handle: "@nandinirao",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85",
  },
  {
    caption: "Nightly Barrier Reset",
    handle: "@devikasharma",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85",
  },
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div>
      {/* Full-Width Centered High-End Editorial E-Commerce Hero */}
      <section className="relative min-h-[76vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden bg-obsidian text-cream border-b border-black/10">
        <Image
          src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1600&q=85"
          alt="LOWKEY clinical-luxury skincare collection"
          fill
          className="object-cover object-center opacity-80"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-obsidian/45 to-obsidian/70" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 text-center space-y-6">
          <h1 className="animate-hero-reveal animate-hero-delay-1 font-serif text-5xl sm:text-7xl lg:text-[94px] xl:text-[106px] text-cream leading-[0.94] tracking-tight">
            Skin, <span className="italic font-normal">quietly</span> clinical.
          </h1>

          <p className="animate-hero-reveal animate-hero-delay-2 text-sm sm:text-base text-cream/85 max-w-xl mx-auto leading-relaxed">
            Barrier-first actives without the 12-step noise.
          </p>

          <div className="animate-hero-reveal animate-hero-delay-3 pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 bg-cream hover:bg-white text-maroon text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-transform hover:-translate-y-0.5"
            >
              Shop Formulations
              <ArrowRight className="w-4 h-4" />
            </Link>
            
          </div>
        </div>
      </section>

      {/* Kinetic Clinical Marquee Strip */}
      <div className="bg-maroon text-cream border-b border-black/10 py-3 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="text-[11px] uppercase tracking-[0.22em] font-medium whitespace-nowrap px-6 flex items-center gap-6"
            >
              {item}
              <span className="w-1.5 h-1.5 rounded-full bg-cream/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Bento: Shop by Skin Goal + View All 8 Formulations */}
      <section className="bg-cream py-16 sm:py-20 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-1.5">
                  Targeted Routines
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                  Shop by Skin Goal
                </h2>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOOD_BENTO.map((tile, idx) => (
              <RevealOnScroll key={tile.title} delay={idx * 90}>
                <Link
                  href={tile.href}
                  className="group relative aspect-[4/3] md:aspect-[4/4.2] bg-white border border-black/10 overflow-hidden block"
                >
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-cream">
                    <div>
                      <span className="inline-block px-2.5 py-1 bg-maroon text-[10px] uppercase tracking-[0.16em] mb-2">
                        {tile.tag}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl leading-tight">
                        {tile.title}
                      </h3>
                      <p className="text-xs text-cream/75 mt-1">
                        {tile.subtitle}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-cream/15 backdrop-blur-sm border border-cream/25 flex items-center justify-center shrink-0 group-hover:bg-cream group-hover:text-maroon transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={120}>
            <div className="mt-12 text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-maroon hover:text-maroon-dark font-medium border-b border-maroon pb-1 transition-colors"
              >
                View All 8 Formulations
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 60-Second Skin Quiz Banner */}
      <section className="bg-white py-12 sm:py-14 border-b border-black/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="bg-cream border border-black/10 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-[10px] uppercase tracking-[0.2em] text-maroon font-semibold">
                  Personalized Diagnostic
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-obsidian">
                  Not sure where to start?
                </h2>
                <p className="text-xs sm:text-sm text-obsidian/70 leading-relaxed">
                  Answer 2 quick questions about your skin type and primary goal to get a tailored 3-step clinical ritual.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-7 py-4 transition-colors shrink-0"
              >
                Take the 60s Skin Quiz
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Brand Philosophy / Ingredients Split Section (Maroon + Cream) */}
      <section
        id="philosophy"
        className="bg-maroon text-cream border-b border-black/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <RevealOnScroll className="px-4 sm:px-6 lg:px-12 py-16 sm:py-24 flex flex-col justify-center space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-cream/70 font-medium">
              The LOWKEY Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight">
              Clinical Potency. <br />
              Zero Compromise.
            </h2>
            <p className="text-sm sm:text-base text-cream/80 leading-relaxed max-w-lg">
              We strip away artificial fragrance, drying alcohols, and inflated
              marketing claims. Every LOWKEY bottle pairs dermatological-grade
              actives with barrier-replenishing lipids so your skin thrives
              long-term.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-cream/15">
              <div className="space-y-2">
                <FlaskConical className="w-5 h-5 text-cream/90 stroke-[1.5]" />
                <h3 className="font-serif text-base text-cream">
                  Exact Actives
                </h3>
                <p className="text-xs text-cream/70 leading-relaxed">
                  Transparent clinical percentages backed by peer-reviewed data.
                </p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="w-5 h-5 text-cream/90 stroke-[1.5]" />
                <h3 className="font-serif text-base text-cream">
                  Barrier First
                </h3>
                <p className="text-xs text-cream/70 leading-relaxed">
                  pH-balanced formulas fortified with ceramides and panthenol.
                </p>
              </div>
              <div className="space-y-2">
                <Leaf className="w-5 h-5 text-cream/90 stroke-[1.5]" />
                <h3 className="font-serif text-base text-cream">
                  Clean &amp; Calm
                </h3>
                <p className="text-xs text-cream/70 leading-relaxed">
                  100% fragrance-free, paraben-free, and cruelty-free.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="relative min-h-[380px] lg:min-h-full bg-maroon-dark">
            <Image
              src="https://images.unsplash.com/photo-1556228852-6d35a585d566?auto=format&fit=crop&w=1200&q=85"
              alt="Clinical skincare formulation lab aesthetic"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* Customer Reviews */}
      <section
        id="reviews"
        className="py-16 sm:py-20 bg-cream border-b border-black/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-2">
                Real Results
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                Trusted by Daily Ritualists
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, idx) => (
              <RevealOnScroll key={review.id} delay={idx * 90} className="h-full">
                <div className="bg-white border border-black/10 p-7 h-full flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-maroon text-maroon"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-obsidian/80 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10">
                    <p className="font-serif text-sm text-obsidian font-medium">
                      {review.name} &middot;{" "}
                      <span className="font-sans text-xs text-obsidian/55 font-normal">
                        {review.city}
                      </span>
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-maroon mt-1">
                      {review.product}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* In Real Light — Community / UGC Strip */}
      <section className="py-16 sm:py-20 bg-cream border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-1.5">
                  @lowkeyskin &middot; #MyLowkeyRitual
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                  In Real Light
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-obsidian/70 hover:text-maroon transition-colors"
              >
                Shop Their Shelfies
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {UGC_FRAMES.map((frame, idx) => (
              <RevealOnScroll key={frame.handle} delay={idx * 80}>
                <div className="group relative aspect-[3/4] bg-white border border-black/10 overflow-hidden">
                  <Image
                    src={frame.image}
                    alt={frame.caption}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 text-cream">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-cream/75">
                      {frame.handle}
                    </p>
                    <p className="font-serif text-sm sm:text-base leading-snug mt-0.5">
                      {frame.caption}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-20 bg-white">
        <RevealOnScroll>
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium">
            The Clinical Journal
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
            Stay in the Know
          </h2>
          <p className="text-sm text-obsidian/65 leading-relaxed">
            Receive ingredient deep-dives, early access to small-batch drops,
            and 10% off your first ritual.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-cream border border-maroon/30 text-maroon px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium">
              <Check className="w-4 h-4" />
              Welcome to LOWKEY. Check your inbox soon.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3.5 text-sm bg-cream border border-black/15 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/45"
              />
              <button
                type="submit"
                className="bg-maroon hover:bg-maroon-dark text-cream text-xs uppercase tracking-[0.16em] px-7 py-3.5 transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
        </RevealOnScroll>
      </section>

      <SkinQuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />
    </div>
  );
}
