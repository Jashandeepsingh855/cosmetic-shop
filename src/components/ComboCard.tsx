"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import type { Product } from "@/db/schema";

export default function ComboCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  const handleAdd = () => {
    addToCart({
      id: String(product.id),
      name: product.name,
      size: product.volume || "Counter Pack",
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
    <div className="group relative bg-surface-container-lowest p-4 rounded-2xl shadow-xs hover:shadow-xl border border-outline-variant/25 transition-all duration-300 flex flex-col justify-between">
      {/* Floating Discount Badge */}
      {discountPercent && (
        <div className="absolute top-3.5 left-3.5 z-10 px-2 py-0.5 rounded-full bg-tertiary-container text-tertiary-fixed text-[10px] font-bold">
          -{discountPercent}%
        </div>
      )}

      {/* Wishlist Icon */}
      <button
        type="button"
        onClick={() => setLiked((prev) => !prev)}
        aria-label="Save to Wishlist"
        className={`absolute top-3.5 right-3.5 z-10 transition-colors ${
          liked ? "text-error" : "text-outline hover:text-error"
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0" }}
        >
          favorite
        </span>
      </button>

      {/* Product Image */}
      <Link
        href={`/product/${product.id}`}
        className="w-full h-44 rounded-xl bg-surface-container-low mb-3 overflow-hidden flex items-center justify-center p-2"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-col gap-1 flex-1">
        <span className="text-[10px] font-semibold text-outline uppercase tracking-wider">
          {product.subcategory || product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-[14px] text-on-surface font-semibold line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 my-0.5">
          <div className="flex text-secondary text-[14px]">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
          </div>
          <span className="text-[11px] text-outline">({(product.reviewsCount || 120).toLocaleString("en-IN")})</span>
        </div>

        <div className="flex items-baseline justify-between mt-auto pt-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[17px] font-bold text-primary">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && (
              <span className="text-[12px] text-outline line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            aria-label="Quick Add to Bag"
            className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary transition-colors shadow-xs"
          >
            <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
