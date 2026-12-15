"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Flame, MapPin, Clock, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { totalCount, openCart, orderType, setOrderType, lastAddedAt } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [badgeBounced, setBadgeBounced] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Emil Kowalski micro-interaction: Bounce cart badge when item is added
  useEffect(() => {
    if (lastAddedAt > 0) {
      setBadgeBounced(true);
      const timer = setTimeout(() => setBadgeBounced(false), 450);
      return () => clearTimeout(timer);
    }
  }, [lastAddedAt]);

  return (
    <>
      {/* Top High-Energy Live Ticker */}
      <div className="bg-ink text-cream-100 text-xs sm:text-sm font-semibold tracking-wider uppercase py-1.5 px-4 flex items-center justify-between border-b border-ink/20">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-cheddar font-bold">FLATIRON FLAGSHIP:</span>
          <span className="text-cream-200">CURRENT PREP TIME ~12 MINS</span>
          <span className="hidden md:inline text-ink-subtle">•</span>
          <span className="hidden md:inline text-cream-300">GRILLS SIZZLING AT 450°F</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs font-medium">
          <span className="text-cream-300">248 5th Avenue, NYC</span>
          <a
            href="#locations"
            className="text-cheddar hover:underline flex items-center gap-1 font-bold"
          >
            Hours & Directions <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-cream-100/95 backdrop-blur-md shadow-md border-b-2 border-ink py-2.5"
            : "bg-cream-100 border-b-2 border-ink py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-chili border-2 border-ink shadow-tactile-sm flex items-center justify-center rounded-lg text-cream-100 font-display text-2xl tracking-tighter transition-transform group-hover:-rotate-3 group-active:scale-95">
              C&S
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl leading-none tracking-tight font-black text-ink">
                CRISP <span className="text-chili">&</span> STACK
              </span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-ink-muted -mt-0.5">
                Craft Smash &bull; Loaded Fries
              </span>
            </div>
          </a>

          {/* Quick Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 font-bold text-sm tracking-wide text-ink">
            <a
              href="#hero"
              className="hover:text-chili transition-colors uppercase"
            >
              Featured
            </a>
            <a
              href="#combos"
              className="hover:text-chili transition-colors uppercase flex items-center gap-1"
            >
              <Flame className="w-4 h-4 text-chili" /> Crave Combos
            </a>
            <a
              href="#menu"
              className="hover:text-chili transition-colors uppercase"
            >
              Full Menu
            </a>
            <a
              href="#deals"
              className="hover:text-chili transition-colors uppercase"
            >
              Deals
            </a>
            <a
              href="#locations"
              className="hover:text-chili transition-colors uppercase flex items-center gap-1"
            >
              <MapPin className="w-4 h-4 text-ink-muted" /> Stores
            </a>
          </nav>

          {/* Controls: Order Type Toggle + Cart Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Pickup / Delivery Pills */}
            <div className="flex bg-cream-200 border-2 border-ink rounded-full p-0.5 shadow-tactile-sm text-xs font-black">
              <button
                onClick={() => setOrderType("pickup")}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full transition-all press-scale ${
                  orderType === "pickup"
                    ? "bg-ink text-cream-100 shadow-sm"
                    : "text-ink hover:text-chili"
                }`}
              >
                PICKUP
              </button>
              <button
                onClick={() => setOrderType("delivery")}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full transition-all press-scale ${
                  orderType === "delivery"
                    ? "bg-ink text-cream-100 shadow-sm"
                    : "text-ink hover:text-chili"
                }`}
              >
                DELIVERY
              </button>
            </div>

            {/* Cart Button with Tactile Feedback */}
            <motion.button
              onClick={openCart}
              animate={badgeBounced ? { scale: [1, 1.08, 0.96, 1] } : {}}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              aria-label="View Cart Tray"
              className="relative flex items-center gap-2 bg-chili hover:bg-chili-hover text-cream-100 font-black text-sm px-3.5 sm:px-4 py-2 border-2 border-ink rounded-xl shadow-tactile tactile-button"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline uppercase tracking-wider">
                My Tray
              </span>
              <span
                className={`min-w-5 h-5 px-1.5 rounded-full bg-cream-100 text-ink text-xs font-extrabold flex items-center justify-center border border-ink transition-transform duration-200 ${
                  badgeBounced ? "scale-125 bg-cheddar" : "scale-100"
                }`}
              >
                {totalCount}
              </span>
            </motion.button>
          </div>
        </div>
      </header>
    </>
  );
}
