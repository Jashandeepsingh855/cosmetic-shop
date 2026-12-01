"use client";

import React, { useState, useEffect } from "react";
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

  // Lock background page & Lenis smooth scroll completely (mouse wheel + iOS touch) while CartDrawer is open
  useEffect(() => {
    if (!isOpen) return;

    const savedScrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlHeight = document.documentElement.style.height;
    const prevBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };

    window.dispatchEvent(new CustomEvent("riddhi-scroll-lock", { detail: true }));
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.height = "100%";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.style.height = prevHtmlHeight;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      window.scrollTo(0, savedScrollY);
      window.dispatchEvent(new CustomEvent("riddhi-scroll-lock", { detail: false }));
    };
  }, [isOpen]);

  const handleApplyPromo = () => {
    if (!promoInput) return;
    const ok = applyPromoCode(promoInput);
    if (ok) {
      setPromoMsg(`✓ Code "${promoInput.toUpperCase()}" applied!`);
      setPromoInput("");
    } else {
      setPromoMsg("✗ Invalid code. Try FESTIVE25");
    }
    setTimeout(() => setPromoMsg(""), 4000);
  };

  const handleBlinkitOrder = () => {
    setCheckoutToast("⚡ Dispatching 10-Min Blinkit Express Rider... Order Placed!");
    setTimeout(() => {
      setCheckoutToast("");
      closeCart();
    }, 2200);
  };

  const handleStorePickup = () => {
    closeCart();
    if (onOpenPickupModal) {
      onOpenPickupModal();
    }
  };

  if (!isOpen) return null;

  const threshold = 999;
  const giftProgressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));
  const remainingForGift = Math.max(0, threshold - subtotal);

  const whatsappMessage = encodeURIComponent(
    `Hello Riddhi Siddhi Cosmetics, I want to order from my Pickup Bag:\n${cart
      .map((item) => `• ${item.name} x${item.quantity} (₹${item.price * item.quantity})`)
      .join("\n")}\nTotal: ₹${finalTotal}`
  );

  return (
    <>
      {/* Backdrop: Blocks touch/wheel scroll behind drawer */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        className="fixed inset-0 bg-[#002218]/45 backdrop-blur-xs z-[90] transition-opacity touch-none overscroll-none"
      />

      {/* Slide-over Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pickup Bag"
        data-lenis-prevent
        className="fixed top-0 right-0 h-[100dvh] w-full sm:w-[420px] bg-surface-container-lowest z-[100] shadow-[0_16px_36px_-4px_rgba(0,34,24,0.25)] flex flex-col overscroll-contain"
      >
        {/* Header */}
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-outline-variant/25 flex items-center justify-between bg-surface shrink-0">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">shopping_bag</span>
            <h3 className="font-display text-[19px] sm:text-[20px] font-bold text-primary">Pickup Bag</h3>
            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
              {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:text-primary transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[19px]">close</span>
          </button>
        </div>

        {/* Counter Perk Progress Bar */}
        <div className="px-4 py-2.5 sm:px-5 sm:py-3 bg-surface-container-low border-b border-outline-variant/25 shrink-0">
          <p className="text-[11.5px] sm:text-[12px] text-on-surface-variant mb-1.5">
            {remainingForGift === 0 ? (
              <span>✨ <strong>Unlocked!</strong> Complimentary Counter Gift Pouch included.</span>
            ) : (
              <span>
                Add <strong>₹{remainingForGift.toLocaleString("en-IN")}</strong> more for a Complimentary Counter Gift Pouch.
              </span>
            )}
          </p>
          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${giftProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Items List */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-3 sm:px-5 sm:py-4">
          {cart.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <span className="material-symbols-outlined text-[44px] text-outline">shopping_bag</span>
              <p className="font-display text-[18px] font-semibold text-primary">Your Pickup Bag is empty</p>
              <p className="text-[12.5px] text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                Add everyday skincare, haircare, or lip shades for 10-min Blinkit delivery or 15-min counter pickup.
              </p>
              <Link
                href="/catalog"
                onClick={closeCart}
                className="inline-block mt-1 px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-[12px] font-semibold hover:bg-primary transition-colors"
              >
                Explore Store Catalog
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-outline-variant/20">
              {cart.map((item) => (
                <div key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="w-16 h-16 rounded-xl bg-surface-container-low overflow-hidden shrink-0 border border-outline-variant/25">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-[13.5px] font-semibold text-on-surface line-clamp-2 leading-snug">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-outline hover:text-error transition-colors p-0.5 shrink-0"
                        aria-label={`Remove ${item.name}`}
                        title="Remove item"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-on-surface-variant truncate">{item.size}</p>
                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center border border-outline-variant/40 rounded-full bg-surface-container-lowest">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[14px]">remove</span>
                        </button>
                        <span className="px-2 text-[12.5px] font-semibold text-on-surface">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[14px]">add</span>
                        </button>
                      </div>
                      <span className="text-[14.5px] font-bold text-primary">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer & Checkout Actions */}
        {cart.length > 0 && (
          <div className="px-4 pt-3.5 pb-[max(16px,env(safe-area-inset-bottom))] sm:p-5 border-t border-outline-variant/25 bg-surface-container-lowest space-y-3 shrink-0">
            {/* Promo Code Input */}
            <div className="space-y-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Coupon (e.g. FESTIVE25)"
                  className="flex-1 min-w-0 px-3.5 py-2 bg-surface-container-low rounded-full text-[12.5px] text-on-surface placeholder:text-outline border border-outline-variant/35 focus:outline-none focus:border-primary uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-full bg-surface-container-high text-primary text-[12px] font-bold hover:bg-secondary-container transition-colors shrink-0"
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
            <div className="space-y-1 text-[12.5px]">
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
                <span className="flex items-center gap-1.5">
                  <span>⚡ Blinkit 10m Delivery</span>
                  <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed px-1.5 py-0.5 rounded font-bold">
                    FREE
                  </span>
                </span>
                <span className="font-semibold text-primary">₹0</span>
              </div>
              <div className="flex justify-between text-[15px] font-bold text-primary pt-1.5 border-t border-outline-variant/20">
                <span>Total Estimated</span>
                <span className="text-[17px]">₹{finalTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Clean Aligned Single-Line Action Buttons */}
            <div className="space-y-2 pt-0.5">
              {checkoutToast ? (
                <div className="p-3 bg-primary-container text-on-primary rounded-xl text-center text-xs font-semibold">
                  {checkoutToast}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleBlinkitOrder}
                      className="h-10 px-3 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 text-[12px] font-bold transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px] text-secondary">bolt</span>
                      <span>Blinkit (10m)</span>
                    </button>
                    <a
                      href={`https://wa.me/919876543210?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-3 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px] text-secondary-fixed">chat</span>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleStorePickup}
                    className="w-full h-10 px-4 rounded-full border border-outline-variant/50 hover:bg-surface-container-low text-primary text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]">storefront</span>
                    <span>Reserve Free 15-Min Counter Pickup</span>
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
