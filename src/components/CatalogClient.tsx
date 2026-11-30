"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import type { Product } from "@/db/schema";

export default function CatalogClient({ initialProducts }: { initialProducts: Product[] }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDosha, setSelectedDosha] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const categories = ["All", "Skincare", "Haircare", "Festive", "Apothecary"];
  const doshas = ["All", "Tridoshic", "Vata", "Pitta", "Kapha"];

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((p) => {
        if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
        if (selectedDosha !== "All" && p.dosha && !p.dosha.includes(selectedDosha)) return false;
        if (onlyInStock && !p.inStock) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.ingredients && p.ingredients.toLowerCase().includes(q));
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return Number(b.rating || 0) - Number(a.rating || 0);
        return 0; // featured default
      });
  }, [initialProducts, selectedCategory, selectedDosha, searchQuery, sortBy, onlyInStock]);

  const handleAdd = (p: Product) => {
    addToCart({
      id: String(p.id),
      name: p.name,
      size: p.volume || "30ml Full Size",
      price: p.price,
      originalPrice: p.originalPrice || undefined,
      image: p.image,
      quantity: 1,
    });
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Control Bar: Categories, Search, Doshas, Sort */}
      <div className="p-3 sm:p-3.5 bg-surface-container-low rounded-xl border border-surface-container-high/60 space-y-2.5">
        {/* Top Row: Categories & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-on-primary shadow-xs font-semibold"
                    : "bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-60">
            <span className="material-symbols-outlined absolute left-2.5 top-1.5 text-[16px] text-outline">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search botanical herbs..."
              className="w-full pl-8 pr-3 py-1 bg-surface-container-lowest rounded-full text-[12px] border border-surface-container-high focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Bottom Row: Doshas, Sort, In-Stock Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-surface-container-high/50 text-[11px]">
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none">
            <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider mr-1">Dosha:</span>
            {doshas.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDosha(d)}
                className={`px-2 py-0.5 rounded-full text-[11px] transition-colors ${
                  selectedDosha === d
                    ? "bg-secondary-container text-on-secondary-container font-semibold"
                    : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <label className="flex items-center gap-1.5 cursor-pointer select-none text-[11px] font-medium text-on-surface">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="accent-primary rounded"
              />
              <span>In Stock Only</span>
            </label>

            <div className="flex items-center gap-1">
              <span className="text-[11px] text-on-surface-variant">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2 py-0.5 bg-surface-container-lowest rounded-lg border border-surface-container-high text-[11px] text-on-surface focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-[12px] text-on-surface-variant px-1">
        <span>Showing <strong>{filteredProducts.length}</strong> botanical formulations</span>
        {(selectedCategory !== "All" || selectedDosha !== "All" || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedDosha("All");
              setSearchQuery("");
            }}
            className="text-primary hover:underline text-[11px] font-semibold"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-10 text-center rounded-xl bg-surface-container-low border border-surface-container-high/60 space-y-2.5">
          <span className="material-symbols-outlined text-[36px] text-outline">search_off</span>
          <h3 className="text-[16px] font-semibold text-primary">No formulations found</h3>
          <p className="text-[12px] text-on-surface-variant max-w-sm mx-auto">
            Try adjusting your dosha filter, category, or search term to discover our wild-harvested potions.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-4.5">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-surface-container-lowest rounded-xl border border-surface-container-high/80 overflow-hidden shadow-xs hover-lift flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="relative aspect-[4/3] sm:aspect-square max-h-[140px] sm:max-h-[160px] md:max-h-[175px] w-full overflow-hidden bg-surface-container-low">
                  <Link href="/product" className="block w-full h-full">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  {p.featured && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container/90 backdrop-blur-xs text-on-secondary-container text-[9px] sm:text-[10px] font-semibold tracking-wide">
                      Bestseller
                    </span>
                  )}
                </div>

                <div className="p-2.5 sm:p-3 space-y-1">
                  <span className="text-[9px] sm:text-[10px] font-semibold text-secondary uppercase tracking-wider block truncate">
                    {p.subcategory || p.category}
                  </span>
                  <Link href="/product" className="block group-hover:text-primary transition-colors">
                    <h3 className="text-[12px] sm:text-[13px] font-bold text-primary leading-snug line-clamp-1">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug hidden sm:block">
                    {p.description}
                  </p>
                </div>
              </div>

              <div className="p-2.5 sm:p-3 pt-1.5 border-t border-surface-container-high/60 flex items-center justify-between gap-1.5">
                <div className="flex items-baseline gap-1 truncate">
                  <span className="text-[14px] sm:text-[15px] font-bold text-primary">
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  {p.originalPrice && (
                    <span className="text-[10px] sm:text-[11px] line-through text-outline hidden xs:inline">
                      ₹{p.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleAdd(p)}
                  disabled={!p.inStock}
                  className={`py-1 px-2.5 sm:px-3 rounded-full font-semibold text-[10px] sm:text-[11px] flex items-center gap-1 transition-all shrink-0 ${
                    p.inStock
                      ? "bg-primary text-on-primary hover:bg-primary-container shadow-xs"
                      : "bg-surface-container-high text-outline cursor-not-allowed"
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">shopping_bag</span>
                  <span>{p.inStock ? "Add" : "Out"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
