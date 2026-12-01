"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileNav({
  isOpen,
  onClose,
  onOpenPickupModal,
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenPickupModal?: () => void;
}) {
  const pathname = usePathname();

  if (!isOpen) return null;

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const linkClass = (path: string) =>
    `flex items-center gap-3 px-3.5 py-3 rounded-xl transition-colors font-medium text-[14px] ${
      isActive(path)
        ? "bg-primary-container text-on-primary font-semibold shadow-xs"
        : "hover:bg-surface-container-low text-on-surface"
    }`;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1a1c1b]/40 backdrop-blur-sm z-[90] transition-opacity"
      />
      <div className="fixed top-0 right-0 h-full w-[300px] bg-surface z-[100] shadow-2xl flex flex-col">
        <div className="p-5 border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary-container text-secondary-fixed flex items-center justify-center font-editorial font-bold text-[14px]">
              RS
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] font-bold text-primary leading-tight">Riddhi Siddhi</span>
              <span className="text-[10px] text-secondary font-semibold">Cosmetics &amp; Beauty Store</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface"
            aria-label="Close navigation"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="space-y-1">
            <Link href="/" onClick={onClose} className={linkClass("/")}>
              <span className="material-symbols-outlined text-[20px]">home</span>
              <span>Storefront Home</span>
            </Link>
            <Link href="/catalog" onClick={onClose} className={linkClass("/catalog")}>
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
              <span>Everyday Catalog</span>
            </Link>
            <Link href="/product" onClick={onClose} className={linkClass("/product")}>
              <span className="material-symbols-outlined text-[20px]">brush</span>
              <span>Product &amp; Shade Tester</span>
            </Link>
            <Link href="/festival-ar" onClick={onClose} className={linkClass("/festival-ar")}>
              <span className="material-symbols-outlined text-[20px] text-secondary">view_in_ar</span>
              <span>Live AR Shade Try-On</span>
            </Link>
            <Link href="/#blinkit-store" onClick={onClose} className={linkClass("/#blinkit-store")}>
              <span className="material-symbols-outlined text-[20px] text-secondary">bolt</span>
              <span>Order with Blinkit (10m)</span>
            </Link>
            <Link href="/admin" onClick={onClose} className={linkClass("/admin")}>
              <span className="material-symbols-outlined text-[20px]">inventory</span>
              <span>Shopkeeper Counter Desk</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-outline-variant/40 space-y-3">
            <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/40">
              <div className="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>Shop No. 14, Station Road Market</span>
              </div>
              <p className="text-[12px] text-on-surface-variant">Open All 7 Days • 9:00 AM – 10:00 PM</p>
            </div>

            <button
              onClick={() => {
                onClose();
                if (onOpenPickupModal) onOpenPickupModal();
              }}
              className="w-full py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">storefront</span>
              <span>Reserve 15-Min Counter Pickup</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
