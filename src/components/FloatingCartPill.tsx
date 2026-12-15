"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, ArrowRight, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function FloatingCartPill() {
  const { totalCount, total, openCart, lastAddedAt, isCartOpen } = useCart();
  const [bounced, setBounced] = useState(false);

  useEffect(() => {
    if (lastAddedAt > 0) {
      setBounced(true);
      const timer = setTimeout(() => setBounced(false), 450);
      return () => clearTimeout(timer);
    }
  }, [lastAddedAt]);

  // Don't show floating pill if cart is already open or empty
  if (totalCount === 0 || isCartOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed bottom-5 right-4 sm:right-8 z-40"
      >
        <button
          onClick={openCart}
          className={`flex items-center gap-3 bg-chili hover:bg-chili-hover text-cream-100 pl-4 pr-5 py-3.5 rounded-2xl border-3 border-ink shadow-tactile-lg tactile-button ${
            bounced ? "scale-105 ring-4 ring-cheddar/50" : ""
          }`}
          aria-label="Open Cart Tray"
        >
          {/* Badge count */}
          <div className="relative">
            <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
            <span className="absolute -top-2 -right-2 bg-cheddar text-ink text-xs font-black w-5 h-5 rounded-full border border-ink flex items-center justify-center">
              {totalCount}
            </span>
          </div>

          <div className="flex flex-col text-left">
            <span className="font-display text-xs uppercase tracking-wider text-cream-200 leading-none">
              View Tray
            </span>
            <span className="font-display text-2xl font-black text-cream-100 leading-none mt-0.5">
              ${total.toFixed(2)}
            </span>
          </div>

          <div className="w-8 h-8 rounded-xl bg-ink/30 border border-cream-100/30 flex items-center justify-center ml-1">
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </div>
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
