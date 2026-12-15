"use client";

import React from "react";
import Image from "next/image";
import { Flame, Clock, Award, ArrowDown, Sparkles, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MENU_ITEMS } from "@/data/menu";

export default function Hero() {
  const { openCustomizer, addItem } = useCart();
  const signatureBurger = MENU_ITEMS[0]; // The O.G. Double Smash

  return (
    <section id="hero" className="relative overflow-hidden bg-cream-100 border-b-2 border-ink">
      {/* Subtle Checkered Fast Food Texture Background */}
      <div className="absolute inset-0 bg-checkered-subtle pointer-events-none opacity-40" />

      {/* Fiery Accent Background Blobs */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-cheddar/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-chili/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Bold Editorial Fast-Food Headline & Story */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Live Prep Status Pill */}
            <div className="inline-flex items-center gap-2 bg-cream-50 border-2 border-ink px-3 py-1 rounded-full shadow-tactile-sm mb-5">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-ink">
                Grill Queue: ~12 Mins Wait
              </span>
              <span className="text-xs text-ink-subtle">|</span>
              <span className="text-xs font-bold text-chili flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> High Heat 450°
              </span>
            </div>

            {/* Punchy Condensed Display Title */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.88] font-black uppercase tracking-tight text-ink mb-6">
              CRUST THAT <span className="text-chili underline decoration-cheddar decoration-4 underline-offset-8">SNAPS.</span><br />
              CHEESE THAT <span className="text-cheddar drop-shadow-[2px_2px_0px_#141210]">DRIPS.</span>
            </h1>

            {/* Flavor Story Description */}
            <p className="text-base sm:text-lg lg:text-xl font-medium text-ink-muted max-w-xl mb-8 leading-snug">
              Two 3oz grass-fed beef balls smashed with 100 lbs of iron pressure on a screaming flat top. 
              Crispy lacy edges, bubbling American cheese, grilled onions, and Martin’s butter-toasted potato buns.
            </p>

            {/* Action Buttons & Tactile Feedback */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 w-full sm:w-auto">
              <button
                onClick={() => openCustomizer(signatureBurger)}
                className="w-full sm:w-auto bg-chili hover:bg-chili-hover text-cream-100 font-display text-xl sm:text-2xl px-8 py-3.5 border-2 border-ink rounded-xl shadow-tactile tactile-button flex items-center justify-center gap-3 tracking-wide"
              >
                <Flame className="w-6 h-6 fill-cheddar text-cheddar animate-pulse" />
                BUILD YOUR DOUBLE SMASH • $11.95
              </button>

              <a
                href="#menu"
                className="w-full sm:w-auto bg-cream-50 hover:bg-cream-200 text-ink font-bold text-sm sm:text-base px-6 py-3.5 border-2 border-ink rounded-xl shadow-tactile press-scale flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                View Full Menu
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Flagship Badges Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t-2 border-ink/15 w-full">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cheddar/20 border border-ink flex items-center justify-center text-cheddar-dark shrink-0">
                  <Award className="w-4 h-4 text-ink" />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-ink">100% Angus</div>
                  <div className="text-[10px] text-ink-subtle">Never Frozen</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-chili/20 border border-ink flex items-center justify-center text-chili shrink-0">
                  <Flame className="w-4 h-4 text-ink" />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-ink">Lacy Edges</div>
                  <div className="text-[10px] text-ink-subtle">Crisp Caramel</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-ink flex items-center justify-center text-emerald-800 shrink-0">
                  <Clock className="w-4 h-4 text-ink" />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-ink">Hot in 12m</div>
                  <div className="text-[10px] text-ink-subtle">Pickup or Door</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Food Showcase with Tactile Stamps & Badges */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0 flex justify-center">
            
            {/* Main Interactive Smash Burger Showcase Card */}
            <div className="relative w-full max-w-md sm:max-w-lg bg-cream-50 border-3 border-ink rounded-3xl p-4 sm:p-5 shadow-tactile-lg transition-transform hover:-translate-y-1 duration-300">
              
              {/* Top Card Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="bg-chili text-cream-100 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider border border-ink shadow-tactile-sm">
                  ★ NYC's #1 SMASH 2026
                </span>
                <span className="text-xs font-extrabold text-ink-muted">
                  780 CAL • HAND-PRESSED
                </span>
              </div>

              {/* Realistic High-Res Food Imagery Frame */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-ink bg-amber-50 group">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85"
                  alt="The O.G. Double Smash Burger with crisp lacy crust and melted cheddar"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />

                {/* Overlaid Stamp Badge */}
                <div className="absolute bottom-3 left-3 bg-cheddar text-ink font-display text-lg sm:text-xl px-3 py-1 rounded-lg border-2 border-ink shadow-tactile-sm stamp-tag">
                  LACY CRISP EDGES
                </div>

                <div className="absolute top-3 right-3 bg-cream-50/95 backdrop-blur-sm text-ink text-xs font-black px-2.5 py-1 rounded-lg border border-ink shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-chili" /> SECRET SHACK SAUCE
                </div>
              </div>

              {/* Card Footer: Fast Add Bar */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl text-ink leading-none">
                    THE O.G. DOUBLE SMASH
                  </h3>
                  <p className="text-xs text-ink-subtle mt-0.5">
                    Double patty, Martin's bun, dill pickles
                  </p>
                </div>
                <button
                  onClick={() => openCustomizer(signatureBurger)}
                  className="bg-cheddar hover:bg-cheddar-warm text-ink font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border-2 border-ink shadow-tactile-sm tactile-button uppercase tracking-wider shrink-0"
                >
                  Customize
                </button>
              </div>
            </div>

            {/* Floating Decorative Stamp Sticker 1 */}
            <div className="absolute -top-4 -left-4 sm:-left-6 bg-cream-100 border-2 border-ink p-2.5 rounded-2xl shadow-tactile hidden sm:flex items-center gap-2 stamp-tag">
              <span className="text-2xl">🍔</span>
              <div className="text-left">
                <div className="text-[11px] font-black uppercase text-ink">Two 3oz Patties</div>
                <div className="text-[9px] text-ink-subtle">Never Smashed Flat Twice</div>
              </div>
            </div>

            {/* Floating Decorative Stamp Sticker 2 */}
            <div className="absolute -bottom-5 -right-3 sm:-right-6 bg-chili text-cream-100 border-2 border-ink p-2.5 rounded-2xl shadow-tactile hidden sm:flex items-center gap-2 stamp-tag-alt">
              <span className="text-2xl">🍟</span>
              <div className="text-left">
                <div className="text-[11px] font-black uppercase text-cream-100">Hot Dirty Fries</div>
                <div className="text-[9px] text-cream-300">Molten Cheddar Dripping</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
