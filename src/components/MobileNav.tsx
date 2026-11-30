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
    `flex items-center gap-3 px-3.5 py-3 rounded-xl transition-colors font-medium text-[15px] ${
      isActive(path)
        ? "bg-primary text-on-primary font-semibold shadow-xs"
        : "hover:bg-surface-container-low text-on-surface"
    }`;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#30312f]/40 backdrop-blur-sm z-[90] transition-opacity"
      />
      <div className="fixed top-0 right-0 h-full w-[310px] bg-surface z-[100] shadow-2xl flex flex-col transition-transform duration-300">
        <div className="p-5 border-b border-surface-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[24px]">eco</span>
            <span className="font-headline-sm text-[18px] font-bold text-primary">Purevia Botanicals</span>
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
              <span>Home Storefront</span>
            </Link>
            <Link href="/catalog" onClick={onClose} className={linkClass("/catalog")}>
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
              <span>Shop Catalog & Filters</span>
            </Link>
            <Link href="/product" onClick={onClose} className={linkClass("/product")}>
              <span className="material-symbols-outlined text-[20px]">spa</span>
              <span>Wild Rose Serum (PDP)</span>
            </Link>
            <Link href="/festival-ar" onClick={onClose} className={linkClass("/festival-ar")}>
              <span className="material-symbols-outlined text-[20px] text-tertiary-fixed">view_in_ar</span>
              <span>Festival & AR Try-On</span>
            </Link>
            <Link href="/admin" onClick={onClose} className={linkClass("/admin")}>
              <span className="material-symbols-outlined text-[20px]">inventory</span>
              <span>Store & Blinkit Sync Desk</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-surface-container space-y-3">
            <div className="p-3.5 bg-surface-container-low rounded-xl border border-surface-container-high/40">
              <div className="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span>Greenway Sanctuary Store</span>
              </div>
              <p className="text-[12px] text-on-surface-variant">Civil Lines, Jaipur • Open until 9:00 PM</p>
            </div>

            <button
              onClick={() => {
                onClose();
                if (onOpenPickupModal) onOpenPickupModal();
              }}
              className="w-full py-2.5 rounded-full border border-primary text-primary text-xs font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">storefront</span>
              <span>Book In-Store Pickup / Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
