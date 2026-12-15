"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Flame, Clock, MapPin, Sparkles, ChefHat, Package, Check, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

const STAGES = [
  { id: "received", label: "Ticket Fired", desc: "Order printed at Flatiron grill station", icon: CheckCircle2 },
  { id: "smashing", label: "Smashing on 450° Iron", desc: "Dual 3oz patties pressed with 100lb iron", icon: Flame },
  { id: "crisping", label: "Melting Cheddar & Loaded Fries", desc: "Steam dome placed & crinkle fries golden", icon: ChefHat },
  { id: "bagged", label: "Bagged & Sizzling Ready", desc: "Sticker sealed in heat-lock kraft bag", icon: Package },
];

export default function OrderConfirmationModal() {
  const { activeOrder, clearOrder } = useCart();
  const [currentStepIndex, setCurrentStepIndex] = useState(1); // 1 = Smashing

  // Confetti explosion on order mount
  useEffect(() => {
    if (activeOrder) {
      // Fire multi-stage celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E02B20", "#F59E0B", "#141210", "#FBF8F2"],
      });

      // Advance stages automatically for interactive realism
      const timer = setInterval(() => {
        setCurrentStepIndex((prev) => (prev < 3 ? prev + 1 : prev));
      }, 7000);

      return () => clearInterval(timer);
    }
  }, [activeOrder]);

  if (!activeOrder) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-ink/75 backdrop-blur-md"
        />

        {/* Tracker Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className="relative w-full max-w-lg bg-cream-50 border-3 border-ink rounded-3xl shadow-tactile-lg overflow-hidden z-10 flex flex-col max-h-[92vh]"
        >
          {/* Header Banner */}
          <div className="bg-chili p-5 border-b-2 border-ink text-cream-100 text-center relative overflow-hidden">
            <button
              onClick={clearOrder}
              aria-label="Close order tracker"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-cream-100 text-ink border-2 border-ink flex items-center justify-center press-scale shadow-sm"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="inline-flex items-center gap-1 bg-cheddar text-ink text-[11px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider mb-2 border border-ink shadow-tactile-sm">
              <Sparkles className="w-3.5 h-3.5" /> ORDER CONFIRMED & SIZZLING
            </div>

            <h3 className="font-display text-4xl sm:text-5xl uppercase font-black tracking-tight leading-none">
              TICKET #{activeOrder.orderId}
            </h3>
            <p className="text-xs sm:text-sm text-cream-200 mt-1 font-medium">
              Estimated Ready: ~{activeOrder.estimatedMinutes} Mins • Placed at {activeOrder.orderTime}
            </p>
          </div>

          {/* Interactive Live Kitchen Progress Steps */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
            
            {/* Store & Pickup Info Pill */}
            <div className="bg-cream-200 border-2 border-ink rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-ink text-cream-100 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-cheddar" />
              </div>
              <div className="text-xs">
                <div className="font-black uppercase text-ink">
                  {activeOrder.orderType === "pickup" ? "Pickup at Flatiron Counter" : "Out for Door Delivery"}
                </div>
                <div className="text-ink-muted mt-0.5">
                  248 5th Ave, New York • Present ticket #{activeOrder.orderId} at pickup shelf.
                </div>
              </div>
            </div>

            {/* Stages Stepper */}
            <div className="space-y-4">
              <h4 className="font-display text-xl text-ink font-black uppercase tracking-wider">
                Live Kitchen Radar
              </h4>

              <div className="relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-1 before:bg-ink/20">
                {STAGES.map((stage, idx) => {
                  const isDone = idx < currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  const Icon = stage.icon;

                  return (
                    <div key={stage.id} className="relative flex items-start gap-3.5">
                      {/* Status Dot / Icon */}
                      <div
                        className={`absolute -left-6 w-6 h-6 rounded-full border-2 border-ink flex items-center justify-center transition-all ${
                          isDone
                            ? "bg-pickle text-cream-100"
                            : isCurrent
                            ? "bg-cheddar text-ink ring-4 ring-cheddar/30 animate-pulse"
                            : "bg-cream-300 text-ink-subtle"
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        ) : (
                          <Icon className="w-3 h-3 stroke-[2.5]" />
                        )}
                      </div>

                      {/* Text */}
                      <div className="flex-1">
                        <div
                          className={`font-display text-lg uppercase tracking-wide leading-tight ${
                            isCurrent
                              ? "text-chili font-black"
                              : isDone
                              ? "text-ink font-bold"
                              : "text-ink-subtle font-medium"
                          }`}
                        >
                          {stage.label} {isCurrent && "• (ACTIVE)"}
                        </div>
                        <div className="text-xs text-ink-muted">
                          {stage.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="pt-4 border-t-2 border-ink/10">
              <h4 className="font-display text-xl text-ink font-black uppercase tracking-wide mb-2">
                Items on Grill
              </h4>
              <div className="space-y-2">
                {activeOrder.items.map((ci) => (
                  <div
                    key={ci.cartItemId}
                    className="flex justify-between items-center text-xs font-bold text-ink bg-cream-100 p-2.5 rounded-xl border border-ink/30"
                  >
                    <span>
                      {ci.quantity}x {ci.item.name}
                    </span>
                    <span className="font-black">
                      ${(ci.totalItemPrice * ci.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="p-4 sm:p-5 bg-cream-100 border-t-2 border-ink flex items-center justify-between gap-3 shrink-0">
            <button
              onClick={clearOrder}
              className="flex-1 py-3 bg-ink hover:bg-ink-pure text-cream-100 font-display text-xl uppercase tracking-wider rounded-xl border-2 border-ink shadow-tactile-sm press-scale text-center"
            >
              Order Another Round
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
