"use client";

import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Flame, Tag, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    orderType,
    setOrderType,
    subtotal,
    discount,
    tax,
    deliveryFee,
    total,
    totalCount,
    promoCode,
    promoError,
    applyPromo,
    placeOrder,
  } = useCart();

  const [inputCode, setInputCode] = useState("");
  const [promoSuccess, setPromoSuccess] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode) return;
    const ok = applyPromo(inputCode);
    if (ok) {
      setPromoSuccess(true);
      setTimeout(() => setPromoSuccess(false), 2500);
    }
  };

  if (!isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop Fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 bg-ink/60 backdrop-blur-sm transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          {/* Slide-over Drawer with Emil's Spring Physics */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="w-screen max-w-md bg-cream-50 border-l-3 border-ink shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b-2 border-ink bg-cream-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-chili border-2 border-ink shadow-tactile-sm flex items-center justify-center text-cream-100 font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-ink font-black uppercase leading-none">
                    YOUR TRAY
                  </h2>
                  <span className="text-xs font-bold text-ink-muted">
                    {totalCount} {totalCount === 1 ? "Item" : "Items"} Sizzling
                  </span>
                </div>
              </div>

              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full bg-cream-50 hover:bg-cream-200 border-2 border-ink flex items-center justify-center text-ink press-scale shadow-tactile-sm"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Pickup / Delivery Tab Selector */}
            <div className="p-4 bg-cream-200 border-b-2 border-ink">
              <div className="flex bg-cream-100 border-2 border-ink rounded-xl p-1 shadow-tactile-sm text-xs font-black">
                <button
                  onClick={() => setOrderType("pickup")}
                  className={`flex-1 py-2 rounded-lg transition-all press-scale flex items-center justify-center gap-1.5 ${
                    orderType === "pickup"
                      ? "bg-ink text-cream-100 shadow-sm"
                      : "text-ink hover:text-chili"
                  }`}
                >
                  <span>PICKUP (~12 MINS)</span>
                </button>
                <button
                  onClick={() => setOrderType("delivery")}
                  className={`flex-1 py-2 rounded-lg transition-all press-scale flex items-center justify-center gap-1.5 ${
                    orderType === "delivery"
                      ? "bg-ink text-cream-100 shadow-sm"
                      : "text-ink hover:text-chili"
                  }`}
                >
                  <span>DELIVERY (~28 MINS)</span>
                </button>
              </div>
            </div>

            {/* Cart Items List with Staggered Entrance */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <span className="text-5xl mb-4 block animate-bounce">🍔</span>
                  <h3 className="font-display text-2xl font-black text-ink uppercase">
                    Your Tray is Empty
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted max-w-xs mt-1 mb-6 font-medium">
                    Smash patties need hot cast iron and hungry people. Pick a double smash or dirty fries to get cooking!
                  </p>
                  <button
                    onClick={closeCart}
                    className="bg-chili hover:bg-chili-hover text-cream-100 font-display text-xl px-6 py-2.5 rounded-xl border-2 border-ink shadow-tactile tactile-button uppercase"
                  >
                    Explore Menu Now
                  </button>
                </div>
              ) : (
                items.map((cartItem, idx) => {
                  return (
                    <motion.div
                      key={cartItem.cartItemId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-cream-100 border-2 border-ink rounded-2xl p-3.5 shadow-tactile-sm flex gap-3 relative group"
                    >
                      {/* Image Thumbnail */}
                      <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-ink bg-cream-200 shrink-0">
                        <img
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-display text-xl text-ink font-black uppercase leading-tight truncate">
                            {cartItem.item.name}
                          </h4>
                          <button
                            onClick={() => removeItem(cartItem.cartItemId)}
                            aria-label="Remove item"
                            className="text-ink-subtle hover:text-chili transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Customizations summary */}
                        <div className="text-[11px] text-ink-muted font-medium line-clamp-2 my-1">
                          {Object.entries(cartItem.selectedOptions).flatMap(([groupId, optIds]) => {
                            const group = cartItem.item.customizationGroups?.find((g) => g.id === groupId);
                            return optIds.map((optId) => {
                              const opt = group?.options.find((o) => o.id === optId);
                              return opt?.name;
                            });
                          }).filter(Boolean).join(", ") || "Standard build"}
                        </div>

                        {cartItem.specialInstructions && (
                          <div className="text-[10px] text-chili italic">
                            "{cartItem.specialInstructions}"
                          </div>
                        )}

                        {/* Stepper & Price */}
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-ink/10">
                          <div className="flex items-center bg-cream-50 border border-ink rounded-lg shadow-sm">
                            <button
                              onClick={() => updateQuantity(cartItem.cartItemId, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-ink hover:text-chili press-scale"
                            >
                              <Minus className="w-3 h-3 stroke-[3]" />
                            </button>
                            <span className="w-6 text-center font-display text-base font-black text-ink select-none">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(cartItem.cartItemId, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-ink hover:text-chili press-scale"
                            >
                              <Plus className="w-3 h-3 stroke-[3]" />
                            </button>
                          </div>

                          <span className="font-display text-xl font-black text-ink">
                            ${(cartItem.totalItemPrice * cartItem.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Bottom Section: Promo Code + Checkout Summary */}
            {items.length > 0 && (
              <div className="p-4 sm:p-5 bg-cream-100 border-t-2 border-ink space-y-3 shrink-0">
                
                {/* Promo Code Input */}
                <form onSubmit={handleApply} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. SMASH10)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      className="w-full bg-cream-50 border-2 border-ink rounded-xl pl-9 pr-3 py-2 text-xs font-black uppercase text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-cheddar"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-ink hover:bg-ink-pure text-cream-100 px-4 py-2 rounded-xl border border-ink text-xs font-black uppercase tracking-wider press-scale shrink-0"
                  >
                    Apply
                  </button>
                </form>

                {promoCode && (
                  <div className="text-xs font-bold text-pickle flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 stroke-[3]" /> Promo {promoCode} applied!
                  </div>
                )}
                {promoError && (
                  <div className="text-xs font-bold text-chili">
                    {promoError}
                  </div>
                )}

                {/* Subtotal Calculation Lines */}
                <div className="space-y-1.5 text-xs font-semibold text-ink-muted pt-2 border-t border-ink/10">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-ink">${subtotal.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-pickle font-bold">
                      <span>Discount ({promoCode})</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Estimated Tax (8.875%)</span>
                    <span className="font-bold text-ink">${tax.toFixed(2)}</span>
                  </div>

                  {orderType === "delivery" && (
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span className="font-bold text-ink">${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-baseline pt-2 border-t-2 border-ink text-base sm:text-lg font-black text-ink">
                    <span className="font-display text-2xl uppercase">Total</span>
                    <span className="font-display text-3xl text-chili">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Big Checkout CTA */}
                <button
                  onClick={placeOrder}
                  className="w-full py-3.5 bg-chili hover:bg-chili-hover text-cream-100 font-display text-2xl font-black uppercase tracking-wide rounded-xl border-2 border-ink shadow-tactile tactile-button flex items-center justify-center gap-3"
                >
                  <Flame className="w-6 h-6 fill-cheddar text-cheddar" />
                  CONFIRM & SMASH • ${total.toFixed(2)}
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </button>

                <p className="text-[10px] text-center text-ink-subtle font-medium">
                  💳 Contactless pay • Live kitchen tracker launched upon order
                </p>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
