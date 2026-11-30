"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Header({ onOpenMobileNav }: { onOpenMobileNav?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, totalCount } = useCart();
  const [searchTerm, setSearchTerm] = useState("");

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) =>
    isActive(path)
      ? "text-primary font-bold border-b-2 border-primary py-1"
      : "hover:text-primary transition-colors py-1";

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <div className="fixed top-0 w-full z-50">
      {/* Top Live Ticker */}
      <div className="w-full bg-[#1b3720] text-[#fbf9f6] py-1.5 px-margin-mobile md:px-margin text-center font-body-sm text-[12px] md:text-[13px] flex items-center justify-center gap-2 font-medium tracking-normal">
        <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">spa</span>
        <span>
          Festive Store Live Sync Active • Extra 15% on Ayurvedic Combos with code{" "}
          <strong className="font-bold text-tertiary-fixed tracking-wide">BOTANICAL15</strong> • ⚡ 10-Min Delivery via Blinkit
        </span>
      </div>

      {/* Main Nav */}
      <header className="h-20 w-full bg-surface/95 backdrop-blur-md border-b border-surface-container shadow-sm">
        <div className="max-w-[1360px] h-full mx-auto px-4 md:px-8 flex items-center justify-between gap-3 lg:gap-5">
          {/* Brand Logo & Links */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-full bg-[#1b3720] text-[#fbf9f6] flex items-center justify-center shadow-md shrink-0 border border-tertiary-fixed/30">
                <span className="material-symbols-outlined text-[20px] md:text-[22px] text-tertiary-fixed">spa</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-[17px] sm:text-[19px] text-primary tracking-tight font-bold group-hover:text-primary-container transition-colors leading-tight">
                  Purevia Botanicals
                </span>
                <span className="text-[9px] tracking-widest text-secondary font-semibold uppercase hidden sm:block">
                  Cellular Alchemy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-body-md text-[13px] xl:text-[14px] font-medium text-on-surface-variant">
              <Link href="/" className={navClass("/")}>Home</Link>
              <Link href="/catalog" className={navClass("/catalog")}>Shop Catalog</Link>
              <Link href="/product" className={navClass("/product")}>Wild Rose Serum</Link>
              <Link href="/festival-ar" className={`flex items-center gap-1.5 ${navClass("/festival-ar")}`}>
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">view_in_ar</span>
                <span>Festival & AR Mirror</span>
              </Link>
              <Link href="/admin" className={`flex items-center gap-1.5 ${navClass("/admin")}`}>
                <span>Store & Blinkit Sync</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </Link>
            </nav>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Input */}
            <div className="hidden 2xl:flex items-center relative w-44">
              <span className="material-symbols-outlined absolute left-3 text-[16px] text-outline pointer-events-none">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="Search botanicals..."
                className="w-full pl-8 pr-3 py-1.5 bg-surface-container-low rounded-full font-body-sm text-[12px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            {/* Store Open Badge */}
            <div className="hidden xl:flex items-center gap-2 bg-surface-container-low px-2.5 py-1.5 rounded-full border border-surface-container-high/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="font-body-sm text-[11px] text-on-surface font-semibold">Indiranagar • Open</span>
            </div>

            {/* Wishlist */}
            <Link href="/catalog" aria-label="Wishlist" className="text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none">
              <span className="material-symbols-outlined text-[22px]">favorite</span>
            </Link>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Bag"
              className="relative text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none"
            >
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
              {totalCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Toggle Mobile Navigation"
              className="lg:hidden text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none"
            >
              <span className="material-symbols-outlined text-[26px]">menu</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
