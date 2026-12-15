"use client";

import React, { useState } from "react";
import { Tag, Clock, MapPin, Phone, ExternalLink, Check, Copy, Flame } from "lucide-react";
import { PROMO_DEALS, LOCATIONS } from "@/data/menu";
import { useCart } from "@/context/CartContext";

export default function DealsAndLocations() {
  const { applyPromo, openCart } = useCart();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleApplyDeal = (code: string) => {
    applyPromo(code);
    setCopiedCode(code);
    openCart();
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="deals" className="py-12 sm:py-16 bg-cream-100 border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Strip 1: Exclusive Digital Promo Deals */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-cheddar text-ink text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider mb-2 border border-ink shadow-tactile-sm">
                <Tag className="w-3.5 h-3.5" /> DIGITAL EXCLUSIVE CODES
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-ink font-black uppercase tracking-tight">
                SECRET <span className="text-chili">DEALS</span> & DROPS
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-bold text-ink-muted uppercase tracking-wider">
              Tap any coupon to instantly apply to your tray
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMO_DEALS.map((deal) => {
              const isApplied = copiedCode === deal.code;
              return (
                <div
                  key={deal.code}
                  onClick={() => handleApplyDeal(deal.code)}
                  className="cursor-pointer bg-cream-50 border-3 border-ink rounded-2xl p-5 shadow-tactile hover:shadow-tactile-lg transition-all tactile-button relative overflow-hidden group"
                >
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-ink text-cream-100 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      {deal.badge}
                    </span>
                    <span className="text-xs font-bold text-chili group-hover:underline flex items-center gap-1">
                      {isApplied ? "Applied ✓" : "Tap to Apply →"}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-ink font-black uppercase leading-tight mb-1">
                    {deal.title}
                  </h3>
                  <p className="text-xs text-ink-muted mb-4 font-medium leading-relaxed">
                    {deal.desc}
                  </p>

                  <div className="pt-3 border-t-2 border-dashed border-ink/20 flex items-center justify-between">
                    <div className="bg-cream-200 border border-ink px-3 py-1 rounded-lg font-mono font-black text-sm tracking-wider text-ink">
                      {deal.code}
                    </div>
                    <span className="text-xs font-bold text-ink-subtle">
                      {isApplied ? (
                        <span className="text-pickle flex items-center gap-1">
                          <Check className="w-4 h-4 stroke-[3]" /> Added to Cart
                        </span>
                      ) : (
                        "Click to load"
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strip 2: Store Locator & Operating Hours */}
        <div id="locations" className="pt-8 border-t-2 border-ink/15">
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 bg-pickle-light text-pickle text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider mb-2 border border-ink shadow-tactile-sm">
              <MapPin className="w-3.5 h-3.5" /> FLAGSHIP LOCATIONS
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-ink font-black uppercase tracking-tight">
              COME VISIT OUR <span className="text-chili">GRILLS</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1 font-medium">
              Order pickup online for zero-wait bag grab, or step up to the register for high-volume rock & roll burger service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LOCATIONS.map((loc, idx) => (
              <div
                key={loc.name}
                className="bg-cream-50 border-3 border-ink rounded-3xl p-6 shadow-tactile flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider border border-ink shadow-tactile-sm">
                      {loc.status}
                    </span>
                    <span className="text-xs font-bold text-chili flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" /> Wait: {loc.prepTime}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-ink font-black uppercase mb-1">
                    {loc.name}
                  </h3>

                  <div className="space-y-2 mt-4 text-sm font-medium text-ink">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-chili shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-cheddar-dark shrink-0 mt-0.5" />
                      <span>{loc.hours}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                      <span>{loc.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t-2 border-ink/10 flex items-center justify-between">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-ink hover:text-chili flex items-center gap-1.5 underline"
                  >
                    Get Directions <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#menu"
                    className="bg-ink hover:bg-ink-pure text-cream-100 text-xs font-black px-4 py-2 rounded-xl border border-ink shadow-tactile-sm tactile-button uppercase tracking-wider"
                  >
                    Order Pickup Here
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
