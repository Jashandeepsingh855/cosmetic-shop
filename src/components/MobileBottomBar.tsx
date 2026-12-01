"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const itemClass = (path: string) =>
    `flex flex-col items-center gap-0.5 ${
      isActive(path) ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline-variant/40 px-4 py-2 flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
      <Link href="/" className={itemClass("/")}>
        <span className="material-symbols-outlined text-[22px]">home</span>
        <span className="text-[10px]">Home</span>
      </Link>
      <Link href="/catalog" className={itemClass("/catalog")}>
        <span className="material-symbols-outlined text-[22px]">grid_view</span>
        <span className="text-[10px]">Catalog</span>
      </Link>
      <Link href="/festival-ar" className={itemClass("/festival-ar")}>
        <span className="material-symbols-outlined text-[22px] text-secondary">view_in_ar</span>
        <span className="text-[10px]">AR Mirror</span>
      </Link>
      <button
        onClick={openCart}
        className="relative flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary focus:outline-none"
      >
        <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
        {totalCount > 0 && (
          <span className="absolute -top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary-container text-[9px] font-bold text-on-primary">
            {totalCount}
          </span>
        )}
        <span className="text-[10px] font-medium">Bag</span>
      </button>
      <Link href="/admin" className={itemClass("/admin")}>
        <span className="material-symbols-outlined text-[22px]">inventory</span>
        <span className="text-[10px]">Counter</span>
      </Link>
    </nav>
  );
}
