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
    <div className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-surface-container-high/60 shadow-sm hover-lift flex flex-col group">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discountPercent && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[11px] font-bold">
            Save {discountPercent}%
          </span>
        )}
        <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-[11px] font-semibold flex items-center gap-1">
          <span className="material-symbols-outlined text-[13px] text-tertiary">bolt</span>
          Blinkit 10m
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
            {product.subcategory || product.category}
          </span>
          <h3 className="font-headline-sm text-[19px] font-bold text-primary mt-1 leading-snug">
            {product.name}
          </h3>
          <p className="text-[13px] text-on-surface-variant mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-surface-container-high/60 space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-headline-sm text-[22px] font-bold text-primary">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-[14px] line-through text-outline">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <span className="text-[11px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded">
              In Stock
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAdd}
              className="w-full py-2.5 px-3 rounded-full bg-primary text-on-primary font-semibold text-[12px] hover:bg-primary-container transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
              <span>Add to Bag</span>
            </button>
            <Link
              href="/product"
              className="w-full py-2.5 px-3 rounded-full border border-surface-container-high text-on-surface font-semibold text-[12px] hover:bg-surface-container-low transition-colors flex items-center justify-center"
            >
              View Ritual
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
