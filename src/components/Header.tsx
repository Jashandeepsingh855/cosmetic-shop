"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Header({ onOpenMobileNav }: { onOpenMobileNav?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, totalCount } = useCart();
  const [search, setSearch] = useState("");

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && !path.includes("?") && pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) =>
    `group inline-flex items-center gap-1 px-2.5 lg:px-3 py-1.5 rounded-full border text-[11px] xl:text-[12px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 ${
      isActive(path)
        ? "text-primary font-bold border-primary/25 bg-surface-container-lowest/80 hover:bg-primary-container hover:text-on-primary hover:border-primary-container"
        : "text-on-surface-variant font-semibold border-transparent hover:bg-primary-container hover:text-on-primary hover:border-primary-container"
    }`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      {/* Top Utility Strip */}
      <div className="w-full bg-primary-container text-on-primary py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-2 md:grid-cols-3 items-center text-[11px] font-semibold tracking-wide">
          <div className="flex items-center gap-1.5 justify-self-start">
            <span className="material-symbols-outlined text-[14px] text-secondary-fixed">schedule</span>
            <span className="hidden sm:inline">Open Daily: 9:00 AM – 10:00 PM</span>
            <span className="sm:hidden">9 AM – 10 PM</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 justify-self-center">
            <span className="material-symbols-outlined text-[14px] text-secondary-fixed">storefront</span>
            <span>15-Minute Local Counter Pickup</span>
          </div>
          <div className="flex items-center gap-1.5 justify-self-end">
            <span className="material-symbols-outlined text-[14px] text-secondary-fixed">verified</span>
            <span className="hidden sm:inline">100% Genuine Sealed Products</span>
            <span className="sm:hidden">100% Original</span>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-xs shrink-0 border border-secondary/30">
            <span className="font-editorial text-[16px] font-bold text-secondary-fixed tracking-tight">RS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[18px] sm:text-[20px] font-semibold text-primary tracking-tight leading-tight group-hover:text-primary-container transition-colors">
              Riddhi Siddhi
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-secondary tracking-[0.04em] -mt-0.5">
              Cosmetics &amp; Beauty Store
            </span>
          </div>
        </Link>

        {/* Desktop Pill Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden lg:block">
          <div className="relative flex items-center w-full">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search everyday cosmetics, creams, shampoos, lip shades, brands..."
              className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline py-2 pl-5 pr-12 rounded-full text-[13px] border border-outline-variant/50 shadow-[0_2px_12px_rgba(15,56,44,0.04)] focus:outline-none focus:border-primary-container"
            />
            <button
              type="submit"
              aria-label="Search Catalog"
              className="absolute right-1.5 w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">search</span>
            </button>
          </div>
        </form>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-[10px] font-semibold text-outline uppercase tracking-wider">Store Counter</span>
            <span className="text-[12px] font-semibold text-on-surface">Open 9AM – 10PM</span>
          </div>

          <a
            href={
              "https://wa.me/919876543210?text=" +
              encodeURIComponent("Hello Riddhi Siddhi Store, I would like to place an order or check shade stock.")
            }
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-secondary text-[19px]">chat</span>
            <span>WhatsApp Order</span>
          </a>

          {/* Mobile Quick Blinkit Pill (Desktop shows in sub-nav strip below) */}
          <Link
            href="/#blinkit-store"
            className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 text-[11px] font-bold transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[14px] text-secondary">bolt</span>
            <span>Blinkit</span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Pickup Bag"
            className="flex items-center gap-1.5 py-1.5 px-3 sm:px-4 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors text-[12px] font-semibold border border-outline-variant/40"
          >
            <span className="material-symbols-outlined text-[18px] text-primary">shopping_bag</span>
            <span className="hidden sm:inline">Pickup Bag ({totalCount})</span>
            <span className="sm:hidden">{totalCount}</span>
          </button>

          <Link
            href="/admin"
            aria-label="Shopkeeper Counter Admin"
            className="hidden md:flex w-8 h-8 rounded-full bg-primary text-on-primary items-center justify-center shrink-0 hover:bg-primary-container transition-colors"
            title="Shopkeeper Counter Desk"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </Link>

          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open Navigation"
            className="md:hidden p-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        </div>
      </div>

      {/* Secondary Sub-Nav Strip (Desktop & Tablet) */}
      <div className="hidden md:block w-full bg-surface-container-low/80 border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 lg:gap-2 overflow-x-auto scrollbar-none">
            <Link href="/catalog" className={navClass("/catalog")}>
              <span className="material-symbols-outlined text-[15px]">menu</span>
              <span>Categories</span>
            </Link>

            <nav className="flex items-center gap-1 lg:gap-1.5">
              <Link href="/" className={navClass("/")}>Home</Link>
              <Link href="/catalog?category=creams" className={navClass("/catalog?category=creams")}>Creams</Link>
              <Link href="/catalog?category=haircare" className={navClass("/catalog?category=haircare")}>Haircare</Link>
              <Link href="/catalog?category=lipsticks" className={navClass("/catalog?category=lipsticks")}>Lipsticks</Link>
              <Link href="/product" className={navClass("/product")}>Shade Tester</Link>
              <Link href="/festival-ar" className={navClass("/festival-ar")}>
                <span className="material-symbols-outlined text-[14px] text-secondary group-hover:text-secondary-fixed transition-colors">
                  view_in_ar
                </span>
                <span>AR Try-On</span>
              </Link>
              <Link href="/admin" className={navClass("/admin")}>Counter Desk</Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/#blinkit-store"
              className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed hover:bg-primary-container text-on-secondary-fixed hover:text-on-primary border border-secondary/25 hover:border-primary-container text-[11px] font-bold tracking-[0.01em] transition-all duration-200 shadow-2xs shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[14px] text-secondary group-hover:text-secondary-fixed transition-colors">
                bolt
              </span>
              <span>Order with Blinkit</span>
              <span className="px-1.5 py-0.5 rounded-full bg-primary-container group-hover:bg-secondary-fixed text-secondary-fixed group-hover:text-on-secondary-fixed text-[9px] font-bold leading-none transition-colors">
                10m
              </span>
            </Link>

            <div className="hidden xl:flex items-center gap-1 text-secondary text-[11px] font-semibold shrink-0">
              <span className="material-symbols-outlined text-[15px]">pin_drop</span>
              <span>Station Road Market</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
