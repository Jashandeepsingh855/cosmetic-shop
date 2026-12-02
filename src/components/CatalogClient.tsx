"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "./CartContext";
import type { Product } from "@/db/schema";

const CATEGORY_TABS = [
  { key: "all", label: "All Items", shortLabel: "All", badge: "140+" },
  { key: "Creams", label: "Creams & Moisturizers", shortLabel: "Creams" },
  { key: "Haircare", label: "Shampoos & Haircare", shortLabel: "Haircare" },
  { key: "Lipsticks", label: "Lipsticks & Lip Shades", shortLabel: "Lipsticks" },
  { key: "Kajal", label: "Kajal & Eye Makeup", shortLabel: "Kajal" },
  { key: "Hair Colors", label: "Hair Colors", shortLabel: "Hair Color" },
];

const BRANDS = ["Lakmé", "Maybelline", "L'Oréal", "Ponds", "Nivea", "Tresemmé", "Sugar", "Garnier"];

const PRICE_RANGES = [
  { key: "under-150", label: "Under ₹150" },
  { key: "150-300", label: "₹150 – ₹300" },
  { key: "300-600", label: "₹300 – ₹600" },
  { key: "above-600", label: "Above ₹600" },
];

export default function CatalogClient({ initialProducts }: { initialProducts: Product[] }) {
  const { addToCart } = useCart();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [reservedId, setReservedId] = useState<number | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const activeFilterCount = (selectedBrand ? 1 : 0) + (selectedPriceRange ? 1 : 0);
  const hasAnyFilter = Boolean(searchQuery.trim() || selectedCategory !== "all" || activeFilterCount > 0);

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    if (q) setSearchQuery(q);
    if (cat) {
      const normalized = cat.toLowerCase();
      if (normalized.includes("cream") || normalized.includes("skin")) setSelectedCategory("Creams");
      else if (normalized.includes("haircare") || normalized.includes("shampoo")) setSelectedCategory("Haircare");
      else if (normalized.includes("lip")) setSelectedCategory("Lipsticks");
      else if (normalized.includes("kajal") || normalized.includes("eye")) setSelectedCategory("Kajal");
      else if (normalized.includes("color")) setSelectedCategory("Hair Colors");
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedBrand) {
        const brandSource = `${p.subcategory || ""} ${p.name}`.toLowerCase();
        const normalizedBrand = selectedBrand.toLowerCase().replace("é", "e");
        const normalizedSource = brandSource.replace("é", "e");
        if (!normalizedSource.includes(normalizedBrand)) return false;
      }
      if (selectedPriceRange === "under-150" && p.price >= 150) return false;
      if (selectedPriceRange === "150-300" && (p.price < 150 || p.price > 300)) return false;
      if (selectedPriceRange === "300-600" && (p.price <= 300 || p.price > 600)) return false;
      if (selectedPriceRange === "above-600" && p.price <= 600) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const blob = `${p.name} ${p.volume || ""} ${p.subcategory || ""} ${p.dosha || ""} ${p.description}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [initialProducts, selectedCategory, selectedBrand, selectedPriceRange, searchQuery]);

  const resetAll = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrand(null);
    setSelectedPriceRange(null);
  };

  const handlePickup = (p: Product) => {
    addToCart({
      id: String(p.id),
      name: p.name,
      size: p.volume || "Standard Sealed Pack",
      price: p.price,
      originalPrice: p.originalPrice || undefined,
      image: p.image,
      quantity: 1,
    });
    setReservedId(p.id);
    setTimeout(() => setReservedId(null), 1800);
  };

  return (
    <div className="space-y-3 sm:space-y-6">
      {/* Search Bar & Filter Controls */}
      <div className="flex flex-col gap-2.5 sm:gap-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0 flex items-center gap-1.5 bg-surface-container-lowest p-1 sm:p-1.5 rounded-full shadow-[0px_4px_20px_-2px_rgba(15,56,44,0.04)] border border-outline-variant/30">
            <div className="relative flex-1 min-w-0 flex items-center">
              <span className="material-symbols-outlined absolute left-3 sm:left-4 text-outline text-[18px] sm:text-[20px]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, shades..."
                className="w-full bg-transparent pl-9 sm:pl-12 pr-2 py-1.5 sm:py-2 text-[13px] sm:text-[14px] text-on-surface placeholder:text-outline focus:outline-none truncate"
              />
            </div>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={resetAll}
                className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-surface-container text-on-surface-variant text-[11px] sm:text-[12px] font-semibold hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0"
              >
                Clear
              </button>
            )}
            <span className="hidden lg:inline pr-3 text-[11px] font-semibold text-on-surface-variant shrink-0">
              Showing {filteredProducts.length} of {initialProducts.length} items
            </span>
          </div>

          {/* Mobile Filters Drawer Toggle (Keeps Brand & Price Cleanly Tucked Unless Tapped) */}
          <button
            type="button"
            onClick={() => setShowMobileFilters((prev) => !prev)}
            className={`md:hidden inline-flex items-center gap-1 px-3 py-2 rounded-full border text-[11.5px] font-semibold shrink-0 transition-colors ${
              showMobileFilters || activeFilterCount > 0
                ? "bg-primary-container text-on-primary border-primary-container"
                : "bg-surface-container-lowest text-on-surface border-outline-variant/35"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">tune</span>
            <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
          </button>
        </div>

        {/* Category Filter Rail */}
        <div className="-mx-3.5 px-3.5 sm:mx-0 sm:px-0 overflow-x-auto pb-0.5 scrollbar-none flex items-center gap-1.5 sm:gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedCategory(tab.key)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11.5px] sm:text-[12px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                  active
                    ? "bg-primary-container text-on-primary shadow-xs"
                    : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.badge && (
                  <span className="bg-primary/40 text-[10px] px-1.5 py-0.5 rounded-full text-on-primary">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Brand & Price Secondary Filters (Collapsible on Mobile, Inline on Desktop) */}
        <div
          className={`${
            showMobileFilters ? "flex" : "hidden md:flex"
          } w-full flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3 bg-surface-container-low/70 md:bg-transparent p-3 md:p-0 rounded-2xl md:rounded-none border border-outline-variant/25 md:border-0`}
        >
          <div className="flex items-center flex-wrap gap-1.5">
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-outline uppercase tracking-wider mr-0.5 shrink-0">
              Brand:
            </span>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(active ? null : brand)}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>

          <div className="flex items-center flex-wrap gap-1.5">
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-outline uppercase tracking-wider mr-0.5 shrink-0">
              Price:
            </span>
            {PRICE_RANGES.map((range) => {
              const active = selectedPriceRange === range.key;
              return (
                <button
                  key={range.key}
                  type="button"
                  onClick={() => setSelectedPriceRange(active ? null : range.key)}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Count & Guarantees */}
      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-baseline gap-1.5">
          <h2 className="text-[16px] sm:text-[19px] font-semibold text-primary">All Daily Essentials</h2>
          <span className="text-[11px] sm:text-[12px] font-semibold text-outline">({filteredProducts.length})</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px] font-semibold text-on-surface-variant">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">inventory_2</span>
            Daily Fresh Inventory
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
            Guaranteed Seal
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">flash_on</span>
            Ready for Counter Pickup
          </span>
        </div>
      </div>

      {/* Spacious 4-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-10 text-center space-y-3 border border-outline-variant/40">
          <span className="material-symbols-outlined text-[40px] text-outline">search_off</span>
          <h3 className="text-[17px] font-semibold text-primary">No matching products found</h3>
          <p className="text-[13px] text-on-surface-variant">
            Send a photo of your cosmetic list on WhatsApp or clear filters to browse all counter stock.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="px-5 py-2 rounded-full bg-primary-container text-on-primary text-[12px] font-semibold"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {filteredProducts.map((p) => {
            const discountPct =
              p.originalPrice && p.originalPrice > p.price
                ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                : null;
            const saveAmt = p.originalPrice && p.originalPrice > p.price ? p.originalPrice - p.price : null;
            const isReserved = reservedId === p.id;

            return (
              <div
                key={p.id}
                className="group flex flex-col justify-between bg-surface-container-lowest p-2.5 sm:p-4 rounded-xl shadow-[0px_4px_20px_-2px_rgba(15,56,44,0.04)] hover:shadow-[0px_12px_28px_-4px_rgba(15,56,44,0.08)] border border-outline-variant/20 transition-all duration-300"
              >
                <div className="flex flex-col">
                  {/* Visual & Badges (Full-Bleed 4:3 Framing, Zero Awkward Padding) */}
                  <Link
                    href={`/product/${p.id}`}
                    className="relative w-full aspect-[4/3] bg-surface-container-low rounded-lg overflow-hidden mb-2 sm:mb-3 block"
                  >
                    {discountPct && (
                      <span className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 z-10 bg-tertiary-container text-on-primary text-[9.5px] sm:text-[11px] px-1.5 sm:px-2 py-0.5 rounded-full shadow-xs font-semibold">
                        -{discountPct}%
                      </span>
                    )}
                    <span className="hidden sm:flex absolute top-2.5 right-2.5 z-10 bg-surface-container-lowest/90 backdrop-blur-xs text-secondary text-[10px] font-semibold px-2 py-0.5 rounded-full items-center gap-0.5">
                      <span className="material-symbols-outlined text-[13px]">inventory_2</span>
                      <span>{p.dosha || "Shelf A-2"}</span>
                    </span>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  {/* Distributor & Rating Meta */}
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="sm:hidden text-[9.5px] font-semibold uppercase tracking-wider text-secondary truncate">
                      {p.subcategory || p.category}
                    </span>
                    <div className="hidden sm:flex items-center gap-1 text-secondary text-[11px] font-semibold min-w-0">
                      <span className="material-symbols-outlined text-[14px] shrink-0">verified</span>
                      <span className="truncate">{p.concern || "Distributor Sealed"}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[10px] sm:text-[11px] font-semibold text-on-surface-variant shrink-0">
                      <span className="material-symbols-outlined text-[12px] sm:text-[14px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                      <span>{p.rating || "4.8"}</span>
                      <span className="hidden sm:inline">({p.reviewsCount || 89})</span>
                    </div>
                  </div>

                  <Link href={`/product/${p.id}`}>
                    <h3 className="text-[12.5px] sm:text-[15px] font-semibold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors min-h-[34px] sm:min-h-0">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="text-[10.5px] sm:text-[12px] text-on-surface-variant mt-0.5 line-clamp-1">
                    {p.volume || p.subcategory}
                  </p>
                </div>

                {/* Pricing & Counter Actions */}
                <div className="mt-2.5 sm:mt-4 pt-2 border-t border-outline-variant/20 space-y-2">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-baseline gap-1 sm:gap-1.5 min-w-0">
                      <span className="text-[14.5px] sm:text-[18px] font-bold text-primary">₹{p.price.toLocaleString("en-IN")}</span>
                      {p.originalPrice && (
                        <span className="text-[10.5px] sm:text-[12px] text-outline line-through">
                          ₹{p.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                      {saveAmt && (
                        <span className="hidden sm:inline text-[11px] text-secondary font-semibold ml-1">Save ₹{saveAmt}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePickup(p)}
                      disabled={!p.inStock}
                      title={p.inStock ? "Add to Pickup Bag" : "Out of Stock"}
                      aria-label="Add to Pickup Bag"
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                        !p.inStock
                          ? "bg-surface-container text-outline cursor-not-allowed"
                          : isReserved
                          ? "bg-secondary text-on-secondary"
                          : "bg-surface-container-low hover:bg-surface-container-high text-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[15px] sm:text-[16px]">
                        {isReserved ? "check" : "add_shopping_cart"}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <a
                      href={`https://blinkit.com/s/?q=${encodeURIComponent(p.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-1.5 sm:py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 text-[11px] font-bold transition-colors tracking-tight"
                    >
                      <span className="material-symbols-outlined text-[14px] sm:text-[15px] text-secondary">bolt</span>
                      <span>Blinkit</span>
                    </a>

                    <a
                      href={
                        "https://wa.me/919876543210?text=" +
                        encodeURIComponent(`Hello Riddhi Siddhi, I want to order ${p.name} (₹${p.price}) via WhatsApp.`)
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-1.5 sm:py-2 px-2 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[11px] font-semibold transition-colors tracking-tight"
                    >
                      <span className="material-symbols-outlined text-[14px] sm:text-[15px] text-secondary-fixed">chat</span>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 'Send Your Handwritten List' WhatsApp Assistance Strip */}
      <div className="w-full rounded-2xl bg-surface-container-lowest p-4 sm:p-8 shadow-[0px_4px_20px_-2px_rgba(15,56,44,0.04)] border border-outline-variant/30 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 max-w-3xl">
            <div className="flex items-center gap-2.5 sm:block shrink-0">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-surface-container flex items-center justify-center shrink-0 shadow-xs text-secondary">
                <span className="material-symbols-outlined text-[22px] sm:text-[32px]">photo_camera</span>
              </div>
              <span className="sm:hidden text-[10.5px] font-semibold uppercase tracking-widest text-secondary">
                Store Counter Desk • 15-Min Reply
              </span>
            </div>
            <div className="flex flex-col">
              <div className="hidden sm:flex items-center gap-2 mb-1 text-[11px] font-semibold uppercase tracking-widest">
                <span className="text-secondary">Store Counter Direct Desk</span>
                <span className="text-outline">•</span>
                <span className="text-outline">Fast 15-Minute Reply</span>
              </div>
              <h2 className="font-headline-md text-[20px] sm:text-[28px] text-primary tracking-tight leading-snug">
                Can&apos;t find your exact brand or shade?
              </h2>
              <p className="text-[12.5px] sm:text-[14px] text-on-surface-variant mt-1 leading-relaxed">
                Take a photo of your empty bottle or handwritten cosmetic list and send it to our WhatsApp desk. We check the counter shelves and confirm availability, batch freshness, and pricing within 15 minutes.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 sm:mt-3 text-[11px] font-semibold text-outline">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] sm:text-[15px] text-primary">check_circle</span>
                  Zero waiting time
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] sm:text-[15px] text-primary">check_circle</span>
                  Shade swatches on request
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] sm:text-[15px] text-primary">check_circle</span>
                  Counter payment or COD
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-row items-center gap-2 sm:gap-2.5 shrink-0 w-full lg:w-auto">
            <a
              href={
                "https://wa.me/919876543210?text=" +
                encodeURIComponent("Hello Riddhi Siddhi, here is my cosmetic list / product photo to check shelf stock.")
              }
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary-container text-on-primary text-[12px] font-semibold hover:bg-primary shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[17px] sm:text-[18px]">chat</span>
              <span>Send List on WhatsApp</span>
            </a>
            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-full bg-surface-container text-on-surface text-[12px] font-semibold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[17px] sm:text-[18px]">call</span>
              <span>Call Counter</span>
            </a>
          </div>
        </div>
      </div>

      {/* Customer Peace-of-Mind Badges */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4 pb-2 sm:pb-4">
        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-surface-container-low">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">verified_user</span>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-on-surface">100% Counter-Verified Original</p>
            <p className="text-[11px] text-on-surface-variant">Sourced solely via authorised brand distributors.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-surface-container-low">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">timer</span>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-on-surface">15-Minute Local Pickup</p>
            <p className="text-[11px] text-on-surface-variant">Packed neatly at Station Road desk before arrival.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-surface-container-low">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">price_check</span>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-on-surface">Guaranteed Everyday Discounts</p>
            <p className="text-[11px] text-on-surface-variant">Honest neighborhood rates lower than regular MRP.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
