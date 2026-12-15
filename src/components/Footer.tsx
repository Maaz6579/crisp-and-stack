"use client";

import React from "react";
import { Flame, Instagram, Twitter, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream-100 border-t-3 border-ink overflow-hidden">
      
      {/* High-Impact Infinite Marquee Strip */}
      <div className="border-b-2 border-cream-100/20 py-3 bg-chili text-cream-100 overflow-hidden whitespace-nowrap flex select-none">
        <div className="animate-marquee inline-flex items-center gap-8 font-display text-2xl sm:text-3xl font-black uppercase tracking-wider">
          <span>ALL KILLER NO FILLER</span>
          <span>•</span>
          <span>100% CERTIFIED ANGUS SMASH</span>
          <span>•</span>
          <span>MOLTEN CHEDDAR OVERLOAD</span>
          <span>•</span>
          <span>LACY CRISPY EDGES</span>
          <span>•</span>
          <span>HAND-SPUN THICK MALTS</span>
          <span>•</span>
          <span>SIZZLING AT 450°F</span>
          <span>•</span>
          <span>ALL KILLER NO FILLER</span>
          <span>•</span>
          <span>100% CERTIFIED ANGUS SMASH</span>
          <span>•</span>
          <span>MOLTEN CHEDDAR OVERLOAD</span>
          <span>•</span>
          <span>LACY CRISPY EDGES</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-chili border-2 border-cream-100 shadow-sm flex items-center justify-center rounded-lg text-cream-100 font-display text-2xl tracking-tighter">
                C&S
              </div>
              <span className="font-display text-3xl font-black tracking-tight text-cream-100">
                CRISP <span className="text-chili">&</span> STACK
              </span>
            </div>
            
            <p className="text-sm text-cream-300 font-medium max-w-sm mb-6 leading-relaxed">
              Craft smash burgers and loaded fries built with razor-thin crusts, gooey cheese, and relentless flavor. Smashed fresh to order in New York City.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#menu"
                className="w-10 h-10 rounded-xl bg-cream-100/10 hover:bg-chili text-cream-100 flex items-center justify-center transition-colors border border-cream-100/20"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#menu"
                className="w-10 h-10 rounded-xl bg-cream-100/10 hover:bg-chili text-cream-100 flex items-center justify-center transition-colors border border-cream-100/20"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xl uppercase font-black tracking-wider text-cheddar mb-4">
              Quick Bites
            </h4>
            <ul className="space-y-2 text-sm font-semibold text-cream-200">
              <li>
                <a href="#hero" className="hover:text-chili transition-colors">
                  Signature Double Smash
                </a>
              </li>
              <li>
                <a href="#combos" className="hover:text-chili transition-colors">
                  Crave-Worthy Bento Combos
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-chili transition-colors">
                  Nashville Hot Chicken
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-chili transition-colors">
                  Stack's Dirty Loaded Fries
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-chili transition-colors">
                  Secret Promo Codes
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Outpost */}
          <div className="md:col-span-4">
            <h4 className="font-display text-xl uppercase font-black tracking-wider text-cheddar mb-4">
              Grill Schedule
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-cream-200">
              <div>
                <span className="font-black text-cream-100 block">Flatiron Flagship:</span>
                <span className="text-cream-300">Sun–Thu: 11am–11pm | Fri–Sat: 11am–2am</span>
              </div>
              <div>
                <span className="font-black text-cream-100 block">Williamsburg Outpost:</span>
                <span className="text-cream-300">Daily: 11:30am–Midnight</span>
              </div>
              <div className="pt-2 text-xs text-cheddar font-bold flex items-center gap-1.5">
                <Flame className="w-4 h-4 fill-cheddar" /> Online Ordering Active All Day
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits per design-taste-frontend rule 1 & 9 */}
        <div className="pt-8 mt-8 border-t border-cream-100/10 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-400 gap-3">
          <div>
            &copy; {new Date().getFullYear()} CRISP & STACK Inc. All rights reserved.
          </div>
          <div className="text-[11px] text-cream-400/80">
            Crafted for speed, taste & tactile joy. High-energy smash joint.
          </div>
        </div>

      </div>
    </footer>
  );
}
