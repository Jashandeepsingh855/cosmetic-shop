"use client";

import React, { useState } from "react";
import { useCart } from "./CartContext";
import Link from "next/link";

export default function CartDrawer({ onOpenPickupModal }: { onOpenPickupModal?: () => void }) {
  const {
    cart,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    applyPromoCode,
    appliedCode,
    discountAmount,
    subtotal,
    finalTotal,
    totalCount,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const [checkoutToast, setCheckoutToast] = useState("");

  const handleApplyPromo = () => {
    if (!promoInput) return;
    const ok = applyPromoCode(promoInput);
    if (ok) {
      setPromoMsg(`✓ Code "${promoInput.toUpperCase()}" applied!`);
      setPromoInput("");
    } else {
      setPromoMsg("✗ Invalid or expired code. Try BOTANICAL15");
    }
    setTimeout(() => setPromoMsg(""), 4000);
  };

  const handleBlinkitOrder = () => {
    setCheckoutToast("⚡ Dispatching 10-Minute Blinkit Express Rider... Order Placed! 🎉");
    setTimeout(() => {
      setCheckoutToast("");
      closeCart();
    }, 2500);
  };

  const handleStorePickup = () => {
    closeCart();
    if (onOpenPickupModal) {
      onOpenPickupModal();
    }
  };

  if (!isOpen) return null;

  const threshold = 2499;
  const freeGuaShaPercent = Math.min(100, Math.round((subtotal / threshold) * 100));
  const remainingForGuaSha = Math.max(0, threshold - subtotal);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-[#30312f]/50 backdrop-blur-sm z-[90] transition-opacity"
      />

      {/* Slide-over Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-surface-container-lowest z-[100] shadow-[0_16px_36px_-4px_rgba(36,59,39,0.2)] flex flex-col transition-transform duration-300">
        {/* Header */}
        <div className="p-5 md:p-6 border-b border-surface-container-high/60 flex items-center justify-between bg-surface">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary text-[24px]">shopping_bag</span>
            <h3 className="font-headline-sm text-[20px] font-bold text-primary">Pickup Bag</h3>
            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[11px] font-bold">
              {totalCount}
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:text-primary transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="px-5 md:px-6 py-3.5 bg-surface-container-low border-b border-outline-variant/40">
          <p className="font-body-sm text-[12px] text-on-surface-variant mb-2">
            {remainingForGuaSha === 0 ? (
              <span>✨ <strong>Unlocked!</strong> Complimentary gift kit + Free Delivery included.</span>
            ) : (
              <span>Add <strong>₹{remainingForGuaSha.toLocaleString("en-IN")}</strong> more for Complimentary Cotton Rounds &amp; Gift Kit.</span>
            )}
          </p>
          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${freeGuaShaPercent}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <span className="material-symbols-outlined text-[48px] text-outline">shopping_bag</span>
              <p className="font-headline-sm text-[18px] text-primary">Your ritual bag is empty</p>
              <p className="font-body-sm text-[13px] text-on-surface-variant max-w-xs mx-auto">
                Discover organic formulations crafted for cellular radiance and holistic wellbeing.
              </p>
              <Link
                href="/catalog"
                onClick={closeCart}
                className="inline-block mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors"
              >
                Explore Apothecary
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 py-3.5 border-b border-surface-container-high/60 last:border-b-0"
                >
                  <div className="w-16 h-16 rounded-xl bg-surface-container-low overflow-hidden shrink-0 border border-surface-container-high/40">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-headline-sm text-[15px] font-semibold text-primary truncate">
                      {item.name}
                    </h4>
                    <p className="font-body-sm text-[12px] text-on-surface-variant">{item.size}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-surface-container-high rounded-full bg-surface-container-lowest">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors text-sm font-bold"
                        >
                          <span className="material-symbols-outlined text-[14px]">remove</span>
                        </button>
                        <span className="px-2 font-body-sm text-[13px] font-semibold text-on-surface">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors text-sm font-bold"
                        >
                          <span className="material-symbols-outlined text-[14px]">add</span>
                        </button>
                      </div>
                      <span className="font-body-md text-[14px] font-bold text-primary">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-outline hover:text-error transition-colors p-1"
                    title="Remove item"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer & Calculations */}
        {cart.length > 0 && (
          <div className="p-5 md:p-6 border-t border-surface-container-high/60 bg-surface-container-lowest space-y-4">
            {/* Promo Code Input */}
            <div className="space-y-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Coupon (e.g. BOTANICAL15)"
                  className="flex-1 px-4 py-2 bg-surface-container-low rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-outline border border-surface-container-high focus:outline-none focus:border-primary uppercase"
                />
                <button
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-full bg-surface-container-high text-primary font-label-sm text-[12px] font-bold hover:bg-secondary-container transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoMsg && (
                <p className={`text-[11px] ${promoMsg.startsWith("✓") ? "text-emerald-700 font-bold" : "text-rose-700"}`}>
                  {promoMsg}
                </p>
              )}
            </div>

            {/* Calculations Summary */}
            <div className="space-y-1.5 font-body-sm text-[13px]">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-semibold text-on-surface">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-800 font-medium">
                  <span>Festive Discount ({appliedCode})</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <span>⚡ Blinkit 10m Delivery</span>
                  <span className="text-[10px] bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded font-bold">
                    FREE
                  </span>
                </span>
                <span className="font-semibold text-primary">₹0</span>
              </div>
              <div className="flex justify-between text-base font-bold text-primary pt-2 border-t border-surface-container-high">
                <span>Total Estimated</span>
                <span className="text-[18px]">₹{finalTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              {checkoutToast ? (
                <div className="p-3 bg-primary text-on-primary rounded-xl text-center text-xs font-semibold animate-pulse">
                  {checkoutToast}
                </div>
              ) : (
                <>
                  <button
                    onClick={handleBlinkitOrder}
                    className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-md text-label-md tracking-wider font-semibold shadow-[0_8px_20px_rgba(27,55,32,0.25)] hover:bg-primary-container transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">bolt</span>
                    <span>Instant 10-Min Delivery via Blinkit</span>
                  </button>
                  <button
                    onClick={handleStorePickup}
                    className="w-full py-2.5 px-6 rounded-full border border-primary text-primary font-label-md text-label-md font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">storefront</span>
                    <span>Reserve for Free In-Store Pickup</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
