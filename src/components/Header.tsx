"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext";

export default function Header({ onOpenMobileNav }: { onOpenMobileNav?: () => void }) {
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) =>
    `text-[13px] tracking-wide transition-colors py-1 ${
      isActive(path)
        ? "text-primary font-semibold border-b border-primary"
        : "text-on-surface-variant hover:text-primary"
    }`;

  return (
    <div className="fixed top-0 w-full z-50">
      {/* 1. Calm, Minimal Announcement Banner */}
      <div className="w-full bg-[#1b3720] text-[#FAF8F5] py-2 px-4 text-center text-[11px] sm:text-[12px] font-medium tracking-wider flex items-center justify-center gap-2">
        <span>Festive Edit: Extra 15% off with code <strong className="text-tertiary-fixed font-bold tracking-normal">BOTANICAL15</strong></span>
        <span className="hidden sm:inline">• Free In-Store Pickup in 30 Mins</span>
      </div>

      {/* 2. Primary Navigation Bar */}
      <header className="h-16 md:h-18 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D7] transition-all">
        <div className="max-w-[1360px] h-full mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 rounded-full bg-[#1b3720] text-[#FAF8F5] flex items-center justify-center shadow-xs shrink-0">
              <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">spa</span>
            </div>
            <span className="font-editorial text-[20px] sm:text-[22px] text-primary tracking-tight font-semibold group-hover:text-primary-container transition-colors">
              Purevia Botanicals
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link href="/" className={navClass("/")}>Home</Link>
            <Link href="/catalog" className={navClass("/catalog")}>Shop Catalog</Link>
            <Link href="/product" className={navClass("/product")}>Wild Rose Serum</Link>
            <Link href="/festival-ar" className={navClass("/festival-ar")}>Virtual Mirror</Link>
            <Link href="/admin" className={navClass("/admin")}>Store Desk</Link>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Catalog Search / Link */}
            <Link
              href="/catalog"
              aria-label="Search Catalog"
              className="p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
            >
              <span className="material-symbols-outlined text-[21px]">search</span>
            </Link>

            {/* Shopping Bag Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Bag"
              className="relative p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              {totalCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open Navigation"
              className="lg:hidden p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
