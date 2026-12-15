"use client";

import React, { useState, useMemo } from "react";
import { Search, Flame, Plus, Check, SlidersHorizontal, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, CATEGORIES } from "@/data/menu";
import { MenuItem } from "@/types";
import { useCart } from "@/context/CartContext";

export default function MenuSection() {
  const { openCustomizer, addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [spiceFilter, setSpiceFilter] = useState<number | "all">("all");
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      // Search match
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Spice filter
      const matchesSpice =
        spiceFilter === "all" || (item.spiceLevel ?? 0) === spiceFilter;

      return matchesCategory && matchesSearch && matchesSpice;
    });
  }, [selectedCategory, searchQuery, spiceFilter]);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.customizationGroups && item.customizationGroups.length > 0) {
      // Open customizer for items with options so user can configure
      openCustomizer(item);
    } else {
      // Quick add for simple items like fries, shakes, dips
      addItem(item, {}, 1);
      setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
      setTimeout(() => {
        setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
      }, 1500);
    }
  };

  return (
    <section id="menu" className="py-12 sm:py-20 bg-cream-100 border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-cheddar text-ink text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider mb-2 border border-ink shadow-tactile-sm">
            <Flame className="w-3.5 h-3.5 fill-ink" /> SIZZLED TO ORDER
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-ink font-black uppercase tracking-tight">
            THE MAIN <span className="text-chili">MENU</span>
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 font-medium">
            Everything made fresh from scratch. 100% Angus smash beef, twice-fried chicken, and crinkle-cut loaded sides.
          </p>
        </div>

        {/* Filter Controls Bar (Search + Spice Tags) */}
        <div className="bg-cream-50 border-3 border-ink rounded-2xl p-3 sm:p-4 shadow-tactile mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search smash burgers, crispy chicken, loaded fries, dips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cream-100 border-2 border-ink rounded-xl pl-11 pr-4 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-subtle/80 focus:outline-none focus:ring-2 focus:ring-cheddar"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-muted bg-cream-200 px-2 py-0.5 rounded border border-ink/40"
              >
                Clear
              </button>
            )}
          </div>

          {/* Spice Filter Tags */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs font-bold">
            <span className="text-ink-subtle text-[11px] uppercase tracking-wider whitespace-nowrap mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Heat:
            </span>
            {[
              { label: "All Levels", value: "all" },
              { label: "Zero Heat", value: 0 },
              { label: "🌶️ Mild", value: 1 },
              { label: "🌶️🌶️ Hot", value: 2 },
              { label: "🔥 3-Alarm", value: 3 },
            ].map((sp) => (
              <button
                key={sp.label}
                onClick={() => setSpiceFilter(sp.value as any)}
                className={`px-3 py-1.5 rounded-lg border-2 transition-all whitespace-nowrap press-scale ${
                  spiceFilter === sp.value
                    ? "bg-ink text-cream-100 border-ink shadow-tactile-sm"
                    : "bg-cream-100 text-ink border-ink/40 hover:border-ink"
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

        </div>

        {/* Horizontal Category Quick-Jump Bar with Emil Kowalski Shared Layout Indicator */}
        <div className="sticky top-[69px] z-30 bg-cream-100/95 backdrop-blur-md pt-2 pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide uppercase transition-colors shrink-0 press-scale ${
                    isActive ? "text-cream-100" : "text-ink hover:text-chili bg-cream-50 border-2 border-ink"
                  }`}
                >
                  {/* Shared Layout Active Background Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="categoryActiveIndicator"
                      className="absolute inset-0 bg-chili rounded-xl border-2 border-ink shadow-tactile z-0"
                      transition={{ type: "spring", stiffness: 450, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-cream-50 border-3 border-dashed border-ink/40 rounded-3xl p-12 text-center max-w-lg mx-auto">
            <span className="text-4xl mb-3 block">🍔🔍</span>
            <h3 className="font-display text-2xl font-black text-ink uppercase">
              No Bites Found
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              Try adjusting your search terms or clearing your heat level filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSpiceFilter("all");
                setSelectedCategory("all");
              }}
              className="mt-4 bg-ink text-cream-100 text-xs font-bold px-4 py-2 rounded-xl border border-ink shadow-tactile-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isAdded = addedItemIds[item.id];
              const hasCustomizations = !!(item.customizationGroups && item.customizationGroups.length > 0);

              return (
                <div
                  key={item.id}
                  onClick={() => openCustomizer(item)}
                  className="cursor-pointer bg-cream-50 border-3 border-ink rounded-3xl p-5 shadow-tactile hover:shadow-tactile-lg transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Badges & Spice */}
                    <div className="flex items-center justify-between mb-3">
                      {item.badge ? (
                        <span className="bg-cheddar text-ink text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider border border-ink shadow-tactile-sm">
                          {item.badge}
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-ink-subtle uppercase tracking-widest">
                          {item.category}
                        </span>
                      )}

                      {/* Spice indicator */}
                      {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
                        <div className="flex items-center gap-0.5 text-chili text-xs font-black">
                          {Array.from({ length: item.spiceLevel }).map((_, i) => (
                            <Flame key={i} className="w-3.5 h-3.5 fill-chili" />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Image with subtle hover zoom */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-ink bg-cream-200 mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {item.calories && (
                        <div className="absolute bottom-2 left-2 bg-ink/80 text-cream-100 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                          {item.calories} CAL
                        </div>
                      )}
                    </div>

                    {/* Name & Description */}
                    <h3 className="font-display text-2xl sm:text-3xl text-ink font-black uppercase leading-tight mb-1 group-hover:text-chili transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted font-medium line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Bottom: Pricing & Action Button */}
                  <div className="pt-4 border-t-2 border-ink/10 flex items-center justify-between gap-3">
                    <span className="font-display text-3xl text-ink font-black">
                      ${item.price.toFixed(2)}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(item, e)}
                      className={`px-4 py-2.5 rounded-xl border-2 border-ink text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-1.5 transition-all tactile-button ${
                        isAdded
                          ? "bg-pickle text-cream-100 shadow-tactile-sm"
                          : hasCustomizations
                          ? "bg-cheddar hover:bg-cheddar-warm text-ink shadow-tactile"
                          : "bg-chili hover:bg-chili-hover text-cream-100 shadow-tactile"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" /> Added ✓
                        </>
                      ) : hasCustomizations ? (
                        <>
                          <SlidersHorizontal className="w-3.5 h-3.5" /> Customize
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 stroke-[3]" /> Add to Order
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
