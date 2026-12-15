"use client";

import React, { useState } from "react";
import { Flame, Sparkles, Check, Plus, Tag } from "lucide-react";
import { CRAVE_BENTO_COMBOS, MENU_ITEMS } from "@/data/menu";
import { useCart } from "@/context/CartContext";

export default function BentoCombos() {
  const { addItem } = useCart();
  const [addedComboId, setAddedComboId] = useState<string | null>(null);

  const handleAddCombo = (combo: typeof CRAVE_BENTO_COMBOS[0]) => {
    // Add all items in combo or create bundle representation
    const primaryItem = MENU_ITEMS.find((m) => m.id === combo.itemIds[0]) || MENU_ITEMS[0];
    
    addItem(
      {
        ...primaryItem,
        id: `combo-${combo.id}-${Date.now()}`,
        name: combo.title,
        price: combo.price,
        description: combo.subtitle,
      },
      {},
      1
    );

    setAddedComboId(combo.id);
    setTimeout(() => {
      setAddedComboId(null);
    }, 1500);
  };

  return (
    <section id="combos" className="py-12 sm:py-16 bg-cream-200 border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-chili text-cream-100 text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider mb-2 border border-ink shadow-tactile-sm">
              <Sparkles className="w-3.5 h-3.5" /> BUNDLE & SAVE BIG
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-ink font-black uppercase tracking-tight">
              CRAVE-WORTHY <span className="text-chili">COMBOS</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1 font-medium max-w-xl">
              Signature smash pairings curated by our grillmasters. Smashed meat, dirty fries, and thick custards built to satisfy.
            </p>
          </div>
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ink-muted bg-cream-50 border-2 border-ink px-4 py-2 rounded-xl shadow-tactile-sm self-start md:self-auto">
            🔥 Bundles automatically save up to 20%
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CRAVE_BENTO_COMBOS.map((combo, idx) => {
            const isAdded = addedComboId === combo.id;

            return (
              <div
                key={combo.id}
                className={`flex flex-col justify-between bg-cream-50 border-3 border-ink rounded-3xl p-5 shadow-tactile hover:shadow-tactile-lg transition-all duration-200 group ${
                  idx === 0 ? "relative ring-2 ring-cheddar" : ""
                }`}
              >
                {/* Top Badges */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-cheddar text-ink text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider border border-ink shadow-tactile-sm">
                      {combo.badge}
                    </span>
                    <span className="text-xs font-extrabold text-ink-subtle uppercase tracking-widest">
                      {combo.tag}
                    </span>
                  </div>

                  {/* Combo Image with hover zoom */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border-2 border-ink bg-cream-300 mb-4">
                    <img
                      src={combo.image}
                      alt={combo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 right-2 bg-ink/90 text-cream-100 text-xs font-bold px-2.5 py-1 rounded-md border border-cream-100/20 backdrop-blur-sm">
                      3-Piece Box
                    </div>
                  </div>

                  {/* Title & Items Breakdown */}
                  <h3 className="font-display text-2xl sm:text-3xl text-ink font-black uppercase leading-tight mb-1">
                    {combo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mb-4 font-medium leading-relaxed">
                    {combo.subtitle}
                  </p>
                </div>

                {/* Pricing & Add to Cart button */}
                <div className="pt-4 border-t-2 border-ink/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl text-ink font-black">
                        ${combo.price.toFixed(2)}
                      </span>
                      <span className="text-xs font-bold text-ink-subtle line-through">
                        ${combo.originalPrice.toFixed(2)}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-pickle uppercase">
                      Best Value Box
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddCombo(combo)}
                    className={`px-4 py-2.5 rounded-xl border-2 border-ink text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-1.5 transition-all tactile-button ${
                      isAdded
                        ? "bg-pickle text-cream-100 shadow-tactile-sm"
                        : "bg-chili hover:bg-chili-hover text-cream-100 shadow-tactile"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" /> Added ✓
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[3]" /> Add Combo
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
