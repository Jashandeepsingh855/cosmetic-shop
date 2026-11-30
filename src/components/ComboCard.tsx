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
    <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container-high/80 shadow-xs hover-lift flex flex-col group transition-all">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discountPercent && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold tracking-wide">
            Save {discountPercent}%
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider block">
            {product.subcategory || product.category}
          </span>
          <Link href="/product" className="block group-hover:text-primary transition-colors">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-primary leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-[13px] text-on-surface-variant line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-surface-container-high/60 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[20px] font-bold text-primary">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-[13px] line-through text-outline">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className="py-2 px-4 rounded-full bg-primary text-on-primary font-semibold text-[12px] hover:bg-primary-container transition-all flex items-center gap-1.5 shrink-0 shadow-xs"
          >
            <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
