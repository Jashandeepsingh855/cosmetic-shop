"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  size: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
}

interface CartContextType {
  cart: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  appliedCode: string;
  discountRate: number;
  applyPromoCode: (code: string) => boolean;
  totalCount: number;
  subtotal: number;
  discountAmount: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const defaultInitialCart: CartItem[] = [
  {
    id: "wild-rose-30ml",
    name: "Wild Rose & Niacinamide Radiance Serum",
    size: "30ml Glass Pipette",
    price: 849,
    originalPrice: 1099,
    quantity: 1,
    image: "/images/botanical-82f3b6e4e3.jpg",
  },
  {
    id: "sovereign-festive-hamper",
    name: "The Sovereign Festive Radiance Hamper",
    size: "4-Piece Limited Edit",
    price: 2499,
    originalPrice: 3299,
    quantity: 1,
    image: "/images/botanical-3644534024.jpg",
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(defaultInitialCart);
  const [isOpen, setIsOpen] = useState(false);
  const [appliedCode, setAppliedCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("purevia_cart_v2");
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem("purevia_cart_v2", JSON.stringify(newCart));
    } catch (e) {
      // ignore
    }
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addToCart = (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    const existing = cart.find((i) => i.id === item.id);
    let updated: CartItem[];
    if (existing) {
      updated = cart.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
      );
    } else {
      updated = [
        ...cart,
        {
          id: item.id,
          name: item.name,
          size: item.size,
          price: item.price,
          originalPrice: item.originalPrice,
          quantity: item.quantity || 1,
          image: item.image,
        },
      ];
    }
    saveCart(updated);
    setIsOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    const updated = cart
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    saveCart(updated);
  };

  const removeItem = (id: string) => {
    const updated = cart.filter((i) => i.id !== id);
    saveCart(updated);
  };

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === "BOTANICAL15") {
      setAppliedCode(clean);
      setDiscountRate(0.15);
      return true;
    } else if (clean === "FESTIVE25" || clean === "FESTIVEGLOW25") {
      setAppliedCode(clean);
      setDiscountRate(0.25);
      return true;
    }
    return false;
  };

  const totalCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discountAmount = Math.round(subtotal * discountRate);
  const finalTotal = Math.max(0, subtotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        updateQuantity,
        removeItem,
        appliedCode,
        discountRate,
        applyPromoCode,
        totalCount,
        subtotal,
        discountAmount,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
