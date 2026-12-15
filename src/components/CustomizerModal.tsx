"use client";

import React, { useState, useEffect, useMemo } from "react";
import { X, Plus, Minus, Flame, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { MenuItem } from "@/types";

export default function CustomizerModal() {
  const { customizingItem, closeCustomizer, addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  // Initialize defaults whenever item opens
  useEffect(() => {
    if (customizingItem) {
      setQuantity(1);
      setSpecialInstructions("");
      setJustAdded(false);

      const defaults: Record<string, string[]> = {};
      if (customizingItem.customizationGroups) {
        customizingItem.customizationGroups.forEach((group) => {
          if (group.type === "single" && group.options.length > 0) {
            defaults[group.id] = [group.options[0].id];
          } else {
            defaults[group.id] = [];
          }
        });
      }
      setSelectedOptions(defaults);
    }
  }, [customizingItem]);

  // Handle single choice option
  const handleSingleSelect = (groupId: string, optionId: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [groupId]: [optionId],
    }));
  };

  // Handle multi-choice checkboxes
  const handleMultiToggle = (groupId: string, optionId: string) => {
    setSelectedOptions((prev) => {
      const current = prev[groupId] || [];
      if (current.includes(optionId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
      } else {
        return { ...prev, [groupId]: [...current, optionId] };
      }
    });
  };

  // Real-time calculated unit price
  const currentUnitPrice = useMemo(() => {
    if (!customizingItem) return 0;
    let price = customizingItem.price;

    if (customizingItem.customizationGroups) {
      customizingItem.customizationGroups.forEach((group) => {
        const selected = selectedOptions[group.id] || [];
        selected.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt) price += opt.price;
        });
      });
    }

    return price;
  }, [customizingItem, selectedOptions]);

  const currentTotalPrice = currentUnitPrice * quantity;

  // Add to Cart
  const handleAddToOrder = () => {
    if (!customizingItem) return;
    addItem(customizingItem, selectedOptions, quantity, specialInstructions);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      closeCustomizer();
    }, 450);
  };

  if (!customizingItem) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop with Emil's blur fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCustomizer}
          className="fixed inset-0 bg-ink/70 backdrop-blur-sm"
        />

        {/* Modal Window with Snappy Spring Physics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="relative w-full max-w-xl bg-cream-50 border-3 border-ink rounded-3xl shadow-tactile-lg overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header Image & Close Button */}
          <div className="relative h-44 sm:h-52 w-full bg-cream-200 border-b-2 border-ink shrink-0">
            <img
              src={customizingItem.image}
              alt={customizingItem.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />

            {/* Close Button */}
            <button
              onClick={closeCustomizer}
              aria-label="Close modal"
              className="absolute top-3 right-3 w-9 h-9 bg-cream-100 hover:bg-cream-200 text-ink rounded-full border-2 border-ink shadow-tactile-sm flex items-center justify-center press-scale"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Item Title on Image */}
            <div className="absolute bottom-3 left-4 right-4 text-cream-100">
              <div className="flex items-center gap-2 mb-0.5">
                {customizingItem.badge && (
                  <span className="bg-cheddar text-ink text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider border border-ink">
                    {customizingItem.badge}
                  </span>
                )}
                {customizingItem.calories && (
                  <span className="text-xs font-semibold text-cream-300">
                    {customizingItem.calories} CAL
                  </span>
                )}
              </div>
              <h3 className="font-display text-3xl sm:text-4xl leading-none uppercase font-black text-cream-100 drop-shadow-[2px_2px_0px_#141210]">
                {customizingItem.name}
              </h3>
            </div>
          </div>

          {/* Scrollable Customization Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed font-medium">
              {customizingItem.description}
            </p>

            {/* Customization Groups */}
            {customizingItem.customizationGroups &&
              customizingItem.customizationGroups.map((group) => {
                const currentSelected = selectedOptions[group.id] || [];

                return (
                  <div key={group.id} className="pt-4 border-t-2 border-ink/10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display text-xl text-ink font-black uppercase tracking-wide">
                        {group.title}
                      </h4>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-cream-200 text-ink-subtle rounded border border-ink/20">
                        {group.type === "single" ? "Choose 1" : "Optional Add-ons"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {group.options.map((option) => {
                        const isSelected = currentSelected.includes(option.id);

                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() =>
                              group.type === "single"
                                ? handleSingleSelect(group.id, option.id)
                                : handleMultiToggle(group.id, option.id)
                            }
                            className={`flex items-center justify-between p-3 rounded-xl border-2 text-left transition-all press-scale ${
                              isSelected
                                ? "bg-cheddar-light border-ink shadow-tactile-sm text-ink font-bold"
                                : "bg-cream-100 border-ink/30 hover:border-ink text-ink font-medium"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-4 h-4 rounded-${
                                  group.type === "single" ? "full" : "md"
                                } border-2 border-ink flex items-center justify-center shrink-0 ${
                                  isSelected ? "bg-ink text-cream-100" : "bg-cream-50"
                                }`}
                              >
                                {isSelected && (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                )}
                              </div>
                              <span className="text-xs sm:text-sm font-bold">
                                {option.name}
                              </span>
                            </div>
                            <span className="text-xs font-black text-ink-muted shrink-0 ml-2">
                              {option.price === 0
                                ? "Included"
                                : option.price > 0
                                ? `+$${option.price.toFixed(2)}`
                                : `-$${Math.abs(option.price).toFixed(2)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            {/* Special Instructions Note */}
            <div className="pt-4 border-t-2 border-ink/10">
              <label className="block font-display text-lg text-ink font-black uppercase tracking-wide mb-1.5">
                Special Kitchen Note
              </label>
              <textarea
                rows={2}
                placeholder="E.g., Extra crispy edges, sauce on the side, no salt on fries..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-cream-100 border-2 border-ink rounded-xl p-3 text-xs sm:text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-cheddar"
              />
            </div>
          </div>

          {/* Sticky Bottom Action Bar with Emil Kowalski Micro-Interactions */}
          <div className="p-4 sm:p-5 bg-cream-100 border-t-2 border-ink shrink-0 flex items-center justify-between gap-3">
            {/* Quantity Stepper */}
            <div className="flex items-center bg-cream-50 border-2 border-ink rounded-xl shadow-tactile-sm">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-ink hover:text-chili transition-colors press-scale"
              >
                <Minus className="w-4 h-4 stroke-[3]" />
              </button>
              <span className="w-8 text-center font-display text-xl font-black text-ink select-none">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-ink hover:text-chili transition-colors press-scale"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
              </button>
            </div>

            {/* Big Tactile Add Button */}
            <button
              onClick={handleAddToOrder}
              className={`flex-1 py-3 px-4 rounded-xl border-2 border-ink font-display text-xl sm:text-2xl font-black uppercase tracking-wide flex items-center justify-center gap-2 transition-all tactile-button ${
                justAdded
                  ? "bg-pickle text-cream-100 shadow-tactile-sm"
                  : "bg-chili hover:bg-chili-hover text-cream-100 shadow-tactile"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-6 h-6 stroke-[3]" /> ADDED TO TRAY ✓
                </>
              ) : (
                <>
                  <span>ADD TO ORDER</span>
                  <span>•</span>
                  <span>${currentTotalPrice.toFixed(2)}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
