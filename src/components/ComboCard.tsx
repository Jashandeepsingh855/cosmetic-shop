"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import type { Product } from "@/db/schema";

export default function ComboCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({
      id: String(product.id),
      name: product.name,
      size: product.volume || "Full Size Ritual",
      price: product.price,
      originalPrice: product.originalPrice || undefined,
      image: product.image,
      quantity: 1,
    });
  };

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-surface-container-high/80 shadow-xs hover-lift flex flex-col group transition-all">
      <div className="relative aspect-[16/10] sm:aspect-[4/3] max-h-[160px] sm:max-h-[180px] w-full overflow-hidden bg-surface-container-low">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discountPercent && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container/90 backdrop-blur-xs text-on-secondary-container text-[10px] font-semibold tracking-wide">
            Save {discountPercent}%
          </span>
        )}
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1">
          <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider block">
            {product.subcategory || product.category}
          </span>
          <Link href="/product" className="block group-hover:text-primary transition-colors">
            <h3 className="text-[14px] sm:text-[15px] font-bold text-primary leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] sm:text-[12px] text-on-surface-variant line-clamp-1 sm:line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-2 border-t border-surface-container-high/60 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[16px] sm:text-[17px] font-bold text-primary">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] line-through text-outline">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className="py-1.5 px-3 rounded-full bg-primary text-on-primary font-semibold text-[11px] hover:bg-primary-container transition-all flex items-center gap-1 shrink-0 shadow-xs"
          >
            <span className="material-symbols-outlined text-[14px]">shopping_bag</span>
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
