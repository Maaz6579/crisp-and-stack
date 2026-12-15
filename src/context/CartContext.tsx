"use client";

import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { MenuItem, CartItem, OrderState } from "@/types";

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    item: MenuItem,
    selectedOptions?: Record<string, string[]>,
    quantity?: number,
    specialInstructions?: string
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  customizingItem: MenuItem | null;
  openCustomizer: (item: MenuItem) => void;
  closeCustomizer: () => void;
  orderType: "pickup" | "delivery";
  setOrderType: (type: "pickup" | "delivery") => void;
  promoCode: string;
  discount: number;
  promoError: string | null;
  applyPromo: (code: string) => boolean;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  totalCount: number;
  lastAddedAt: number;
  activeOrder: OrderState | null;
  placeOrder: () => void;
  clearOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [orderType, setOrderType] = useState<"pickup" | "delivery">("pickup");
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [lastAddedAt, setLastAddedAt] = useState(0);
  const [activeOrder, setActiveOrder] = useState<OrderState | null>(null);

  // Initialize with 1 sample signature item so user sees populated cart right away if they open it
  useEffect(() => {
    // Initial friendly state
  }, []);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openCustomizer = (item: MenuItem) => setCustomizingItem(item);
  const closeCustomizer = () => setCustomizingItem(null);

  const addItem = (
    item: MenuItem,
    selectedOptions: Record<string, string[]> = {},
    quantity = 1,
    specialInstructions = ""
  ) => {
    // Calculate price with options
    let unitPrice = item.price;
    if (item.customizationGroups) {
      item.customizationGroups.forEach((group) => {
        const selected = selectedOptions[group.id] || [];
        selected.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt) unitPrice += opt.price;
        });
      });
    }

    const cartItemId = `${item.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;

    const newItem: CartItem = {
      cartItemId,
      item,
      quantity,
      selectedOptions,
      specialInstructions,
      totalItemPrice: unitPrice,
    };

    setItems((prev) => [...prev, newItem]);
    setLastAddedAt(Date.now());
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((ci) => {
          if (ci.cartItemId === cartItemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
  };

  const applyPromo = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === "SMASH10") {
      setPromoCode(trimmed);
      setDiscountRate(0.10);
      setPromoError(null);
      return true;
    } else if (trimmed === "DIRTYFRY") {
      setPromoCode(trimmed);
      setDiscountRate(0.15);
      setPromoError(null);
      return true;
    } else if (trimmed === "NIGHTLATE") {
      setPromoCode(trimmed);
      setDiscountRate(0.20);
      setPromoError(null);
      return true;
    } else {
      setPromoError("Invalid code. Try SMASH10 or DIRTYFRY");
      return false;
    }
  };

  const subtotal = useMemo(() => {
    return items.reduce((acc, curr) => acc + curr.totalItemPrice * curr.quantity, 0);
  }, [items]);

  const discount = useMemo(() => {
    return subtotal * discountRate;
  }, [subtotal, discountRate]);

  const tax = useMemo(() => {
    return (subtotal - discount) * 0.08875; // NYC sales tax rate
  }, [subtotal, discount]);

  const deliveryFee = useMemo(() => {
    if (orderType === "pickup" || items.length === 0) return 0;
    return 3.99;
  }, [orderType, items.length]);

  const total = useMemo(() => {
    if (items.length === 0) return 0;
    return Math.max(0, subtotal - discount + tax + deliveryFee);
  }, [subtotal, discount, tax, deliveryFee, items.length]);

  const totalCount = useMemo(() => {
    return items.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [items]);

  const placeOrder = () => {
    if (items.length === 0) return;
    const newOrder: OrderState = {
      orderId: `CS-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...items],
      subtotal,
      discount,
      tax,
      deliveryFee,
      total,
      orderType,
      status: "received",
      estimatedMinutes: orderType === "pickup" ? 12 : 28,
      orderTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setActiveOrder(newOrder);
    setItems([]);
    setIsCartOpen(false);
  };

  const clearOrder = () => {
    setActiveOrder(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        customizingItem,
        openCustomizer,
        closeCustomizer,
        orderType,
        setOrderType,
        promoCode,
        discount,
        promoError,
        applyPromo,
        subtotal,
        tax,
        deliveryFee,
        total,
        totalCount,
        lastAddedAt,
        activeOrder,
        placeOrder,
        clearOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
