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
    <div className="space-y-8">
      {/* Control Bar: Categories, Doshas, Search, Sort */}
      <div className="p-4 md:p-6 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-4">
        {/* Top Row: Categories & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-on-primary shadow-xs"
                    : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-[17px] text-outline">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by herb or benefit..."
              className="w-full pl-9 pr-3 py-2 bg-surface-container-lowest rounded-full text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Bottom Row: Doshas, Sort, In-Stock Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-surface-container-high/60 text-[13px]">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Dosha:</span>
            {doshas.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDosha(d)}
                className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
                  selectedDosha === d
                    ? "bg-secondary-container text-on-secondary-container font-bold"
                    : "bg-surface text-on-surface-variant hover:text-primary"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer select-none text-[12px] font-medium text-on-surface">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="accent-primary rounded"
              />
              <span>In Stock Only</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-[12px] text-on-surface-variant font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 bg-surface-container-lowest rounded-lg border border-surface-container-high text-[12px] text-on-surface focus:outline-none"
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
      <div className="flex items-center justify-between text-[13px] text-on-surface-variant">
        <span>Showing <strong>{filteredProducts.length}</strong> botanical formulations</span>
        {(selectedCategory !== "All" || selectedDosha !== "All" || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedDosha("All");
              setSearchQuery("");
            }}
            className="text-primary hover:underline text-[12px] font-semibold"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-3">
          <span className="material-symbols-outlined text-[48px] text-outline">search_off</span>
          <h3 className="font-headline-sm text-[20px] text-primary">No formulations found</h3>
          <p className="text-[14px] text-on-surface-variant max-w-sm mx-auto">
            Try adjusting your dosha filter, category, or search term to discover our wild-harvested potions.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 overflow-hidden shadow-xs hover-lift flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {p.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold">
                        Bestseller
                      </span>
                    )}
                    {p.dosha && (
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-semibold">
                        {p.dosha}
                      </span>
                    )}
                  </div>
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px] text-tertiary">bolt</span>
                    10m
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    {p.subcategory || p.category}
                  </span>
                  <Link href="/product" className="block hover:text-primary transition-colors">
                    <h3 className="font-headline-sm text-[16px] font-bold text-primary leading-snug line-clamp-2">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="text-[12px] text-on-surface-variant line-clamp-2">
                    {p.description}
                  </p>
                  <div className="text-[11px] text-on-surface-variant font-medium">
                    Vol: {p.volume || "30ml"}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-2 border-t border-surface-container-high/40 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline-sm text-[18px] font-bold text-primary">
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    {p.originalPrice && (
                      <span className="text-[12px] line-through text-outline">
                        ₹{p.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      p.inStock ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
                    }`}
                  >
                    {p.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAdd(p)}
                    disabled={!p.inStock}
                    className={`w-full py-2 px-3 rounded-full font-semibold text-[11px] flex items-center justify-center gap-1 transition-all ${
                      p.inStock
                        ? "bg-primary text-on-primary hover:bg-primary-container shadow-xs"
                        : "bg-surface-container-high text-outline cursor-not-allowed"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                    <span>Add to Bag</span>
                  </button>
                  <Link
                    href="/product"
                    className="w-full py-2 px-3 rounded-full border border-surface-container-high text-on-surface font-semibold text-[11px] hover:bg-surface-container-low transition-colors flex items-center justify-center"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
