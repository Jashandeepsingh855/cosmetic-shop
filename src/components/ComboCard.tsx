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
    <div className="group relative bg-surface-container-lowest p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-xs hover:shadow-xl border border-outline-variant/25 transition-all duration-300 flex flex-col justify-between">
      {/* Floating Discount Badge */}
      {discountPercent && (
        <div className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 z-10 px-1.5 sm:px-2 py-0.5 rounded-full bg-tertiary-container text-tertiary-fixed text-[9px] sm:text-[10px] font-bold">
          -{discountPercent}%
        </div>
      )}

      {/* Wishlist Icon */}
      <button
        type="button"
        onClick={() => setLiked((prev) => !prev)}
        aria-label="Save to Wishlist"
        className={`absolute top-2 right-2 sm:top-3.5 sm:right-3.5 z-10 transition-colors ${
          liked ? "text-error" : "text-outline hover:text-error"
        }`}
      >
        <span
          className="material-symbols-outlined text-[18px] sm:text-[20px]"
          style={{ fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0" }}
        >
          favorite
        </span>
      </button>

      {/* Product Image */}
      <Link
        href={`/product/${product.id}`}
        className="w-full h-32 sm:h-44 rounded-lg sm:rounded-xl bg-surface-container-low mb-2 sm:mb-3 overflow-hidden block"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-col gap-0.5 sm:gap-1 flex-1">
        <span className="text-[9px] sm:text-[10px] font-semibold text-outline uppercase tracking-wider truncate">
          {product.subcategory || product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-[12.5px] sm:text-[14px] text-on-surface font-semibold line-clamp-2 leading-snug group-hover:text-primary transition-colors min-h-[34px] sm:min-h-0">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 my-0.5">
          <div className="hidden sm:flex text-secondary text-[14px]">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
          </div>
          <span className="sm:hidden inline-flex items-center gap-0.5 text-[11px] font-semibold text-on-surface">
            <span className="material-symbols-outlined text-[13px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span>{product.rating || "4.8"}</span>
          </span>
          <span className="text-[10px] sm:text-[11px] text-outline">({(product.reviewsCount || 120).toLocaleString("en-IN")})</span>
        </div>

        <div className="mt-auto pt-2 space-y-2 border-t border-outline-variant/20">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-baseline gap-1">
              <span className="text-[14px] sm:text-[17px] font-bold text-primary">₹{product.price.toLocaleString("en-IN")}</span>
              {product.originalPrice && (
                <span className="text-[10px] sm:text-[12px] text-outline line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              aria-label="Quick Add to Bag"
              title="Add to Pickup Bag"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px]">add_shopping_cart</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <a
              href={`https://blinkit.com/s/?q=${encodeURIComponent(product.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 py-1.5 sm:py-2 px-2 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 text-[11px] font-bold transition-colors"
            >
              <span className="material-symbols-outlined text-[13px] sm:text-[14px] text-secondary">bolt</span>
              <span>Blinkit</span>
            </a>

            <a
              href={
                "https://wa.me/919876543210?text=" +
                encodeURIComponent(`Hello Riddhi Siddhi, I want to order ${product.name} (₹${product.price}) via WhatsApp.`)
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 py-1.5 sm:py-2 px-2 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[11px] font-semibold transition-colors"
            >
              <span className="material-symbols-outlined text-[13px] sm:text-[14px] text-secondary-fixed">chat</span>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
