"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Product } from "@/db/schema";
import { useCart } from "@/components/CartContext";
import PickupBookingModal from "@/components/PickupBookingModal";

interface ShadeOption {
  code: string;
  label: string;
  sublabel: string;
  hex: string;
  availability: string;
}

const SHADES: ShadeOption[] = [
  { code: "#80 Ruler", label: "#80 Ruler (Berry Mauve)", sublabel: "Berry Mauve", hex: "#8c3b4f", availability: "6 left on Shelf A-2" },
  { code: "#65 Seductress", label: "#65 Seductress (Rosy Nude)", sublabel: "Rosy Nude", hex: "#a46b60", availability: "4 left on Shelf A-2" },
  { code: "#115 Founder", label: "#115 Founder (Rich Burgundy)", sublabel: "Rich Burgundy", hex: "#6a2434", availability: "8 left on Shelf A-2" },
  { code: "#50 Voyager", label: "#50 Voyager (Deep Crimson)", sublabel: "Deep Crimson", hex: "#55161d", availability: "3 left on Shelf A-2" },
  { code: "#20 Pioneer", label: "#20 Pioneer (Classic Red)", sublabel: "Classic Red", hex: "#9d1c24", availability: "5 left on Shelf A-2" },
  { code: "#130 Self-Starter", label: "#130 Self-Starter (Terracotta)", sublabel: "Terracotta", hex: "#b55d49", availability: "2 left on Shelf A-2" },
];

const FLAGSHIP_GALLERY = [
  { label: "Sealed Tube", img: "/images/riddhi-cdaf80f197.jpg" },
  { label: "Arrow Wand", img: "/images/riddhi-ed6d2e78bd.jpg" },
  { label: "Indian Swatch", img: "/images/riddhi-8bd3c059e4.jpg" },
  { label: "Original Box", img: "/images/riddhi-9798f71f47.jpg" },
];

export default function ProductDetailClient({ product }: { product?: Product | null }) {
  const { addToCart } = useCart();
  const [selectedShade, setSelectedShade] = useState(0);
  const [selectedGallery, setSelectedGallery] = useState(0);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const isFlagship = !product;
  const title = product?.name ?? "SuperStay Matte Ink Liquid Lipstick";
  const brand = product?.subcategory || "Maybelline New York • Official Hub";
  const category = product?.category ?? "Lipsticks";
  const volume = product?.volume ?? "5 ml Sealed Tube";
  const shelf = product?.dosha || "Shelf A-2";
  const price = product?.price ?? 549;
  const originalPrice = product?.originalPrice ?? 699;
  const savings = originalPrice > price ? originalPrice - price : 0;
  const discountPct = originalPrice > price ? Math.round((savings / originalPrice) * 100) : 0;
  const rating = product?.rating ?? "4.8";
  const reviewsCount = product?.reviewsCount ?? 340;
  const description =
    product?.description ??
    "Up to 16-hour transfer-proof matte finish with a precision arrow applicator, freshly stocked at our Station Road counter.";
  const benefits = product?.benefits || "Long-wear everyday formula • Sealed original distributor batch";
  const ingredients = product?.ingredients || "Dermatologically tested cosmetic formulation • Inspect box ingredients at counter";
  const inStock = product?.inStock ?? true;

  const isLipProduct = isFlagship || /lip|kajal|tint|gloss/i.test(`${category} ${title}`);
  const hasShadeSwatches = isFlagship || /maybelline|superstay/i.test(title);
  const gallery = isFlagship
    ? FLAGSHIP_GALLERY
    : [{ label: title, img: product.image || "/images/riddhi-cdaf80f197.jpg" }];

  const activeImage = gallery[selectedGallery]?.img ?? gallery[0].img;
  const activeShade = SHADES[selectedShade];
  const selectedVariantText = hasShadeSwatches ? `${volume} • ${activeShade.label}` : volume;

  const blinkitUrl = `https://blinkit.com/s/?q=${encodeURIComponent(title)}`;
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hi Riddhi Siddhi Cosmetics, I want to order "${title}" (${selectedVariantText}) for ₹${price}. Please confirm availability!`
  )}`;

  const handleAddToBag = () => {
    addToCart({
      id: product ? `${product.id}-${hasShadeSwatches ? activeShade.code : "std"}` : `maybelline-${activeShade.code}`,
      name: hasShadeSwatches ? `${title} (${activeShade.code})` : title,
      size: volume,
      price,
      originalPrice: originalPrice > price ? originalPrice : undefined,
      image: activeImage,
      quantity: 1,
    });
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 1800);
  };

  return (
    <div className="bg-surface min-h-screen text-on-surface">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 pb-20">
        {/* Compact Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-on-surface-variant mb-4">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href={`/catalog?category=${encodeURIComponent(category)}`} className="hover:text-primary transition-colors">
            {category}
          </Link>
          <span>/</span>
          <span className="text-on-surface font-medium truncate max-w-[260px] sm:max-w-md">{title}</span>
        </nav>

        {/* Hero Section: Balanced 2-Column Alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start">
          {/* Left: Full-Bleed Product Visual (No awkward empty padding) */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="relative overflow-hidden bg-surface-container-lowest rounded-2xl border border-outline-variant/25 aspect-[16/10] sm:aspect-[4/3] shadow-sm">
              {discountPct > 0 && (
                <span className="absolute top-3 left-3 z-10 bg-error text-on-error text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                  -{discountPct}%
                </span>
              )}
              <span className="absolute top-3 right-3 z-10 bg-surface-container-lowest/90 backdrop-blur-xs text-on-surface text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-outline-variant/25">
                {shelf}
              </span>

              <img
                src={activeImage}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Clean Square Thumbnails (Only shown when product has multiple images) */}
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {gallery.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedGallery(idx)}
                    aria-label={item.label}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border bg-surface-container-lowest transition-all ${
                      selectedGallery === idx
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-outline-variant/25 hover:border-outline-variant/60"
                    }`}
                  >
                    <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Subtle AR Link for Lip / Eye Color Products */}
            {isLipProduct && (
              <Link
                href="/festival-ar"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-secondary-fixed/40 hover:bg-secondary-fixed/70 border border-secondary/20 text-on-secondary-fixed transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-secondary">face_retouching_natural</span>
                  <span className="text-xs font-semibold">Try shades live in AR Shade Mirror</span>
                </div>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            )}
          </div>

          {/* Right: Crisp Compact Details & Symmetrically Aligned Actions */}
          <div className="lg:col-span-7 space-y-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-secondary">
                <span>{brand}</span>
                <span className="text-outline-variant">•</span>
                <span>{volume}</span>
                <span className="text-outline-variant">•</span>
                <span className={inStock ? "text-primary" : "text-error"}>
                  {inStock ? "In Stock" : "Restocking Soon"}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-[26px] font-bold text-on-surface tracking-tight leading-snug">
                {title}
              </h1>

              <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                <span className="inline-flex items-center gap-1 font-semibold text-on-surface">
                  <span className="material-symbols-outlined text-[14px] text-secondary fill-current">star</span>
                  {rating}
                </span>
                <span>({reviewsCount}+ local counter buyers)</span>
              </div>

              <p className="text-[13px] text-on-surface-variant leading-snug max-w-xl pt-0.5">
                {description}
              </p>
            </div>

            {/* Compact Inline Pricing */}
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl sm:text-[26px] font-bold text-primary">₹{price}</span>
              {originalPrice > price && (
                <>
                  <span className="text-xs text-on-surface-variant line-through">MRP ₹{originalPrice}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                    Save ₹{savings}
                  </span>
                </>
              )}
              <span className="text-[11px] text-on-surface-variant">Incl. GST</span>
            </div>

            {/* Compact Shade Picker (Only for Maybelline SuperStay) */}
            {hasShadeSwatches && (
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-on-surface">
                    Shade: <span className="text-primary">{activeShade.label}</span>
                  </span>
                  <span className="text-on-surface-variant">{activeShade.availability}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {SHADES.map((shade, idx) => (
                    <button
                      key={shade.code}
                      type="button"
                      onClick={() => setSelectedShade(idx)}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-left transition-all ${
                        selectedShade === idx
                          ? "border-primary bg-primary/5 shadow-xs"
                          : "border-outline-variant/30 bg-surface-container-lowest hover:border-outline-variant/70"
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold text-on-surface truncate leading-tight">
                          {shade.code}
                        </span>
                        <span className="block text-[10px] text-on-surface-variant truncate leading-tight">
                          {shade.sublabel}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Symmetrically Aligned Order & Pickup Buttons */}
            <div className="pt-1 space-y-2 max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={blinkitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 font-bold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                  <span>Order with Blinkit (10m)</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-full bg-primary-container hover:bg-primary text-on-primary font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  <span>Order with WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="h-9 px-4 rounded-full border border-outline-variant/40 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-xs font-semibold transition-colors flex items-center justify-center"
                >
                  {addedToBag ? "✓ Added to Pickup Bag" : "+ Add to Pickup Bag"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsPickupModalOpen(true)}
                  className="h-9 px-4 rounded-full border border-outline-variant/30 bg-surface-container-lowest/60 hover:bg-primary/5 text-primary text-xs font-semibold transition-colors flex items-center justify-center"
                >
                  Reserve 15m Counter Pickup
                </button>
              </div>
            </div>

            {/* Aligned 3-Column Trust Row */}
            <div className="pt-2.5 border-t border-outline-variant/20 grid grid-cols-3 gap-2 text-[11px] text-on-surface-variant max-w-xl">
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary shrink-0">verified</span>
                <span className="truncate">Sealed Batch</span>
              </span>
              <span className="inline-flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary shrink-0">receipt_long</span>
                <span className="truncate">GST Counter Bill</span>
              </span>
              <span className="inline-flex items-center justify-end gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary shrink-0">storefront</span>
                <span className="truncate">Inspect &amp; Pay</span>
              </span>
            </div>
          </div>
        </div>

        {/* Compact Details Strip Visible Without Excessive Scrolling */}
        <section className="mt-7 pt-5 border-t border-outline-variant/20 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-4 space-y-1">
            <h2 className="font-display text-base font-bold text-on-surface">Key Benefits</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">{benefits}</p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-4 space-y-1">
            <h2 className="font-display text-base font-bold text-on-surface">Formula &amp; Ingredients</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">{ingredients}</p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 p-4 space-y-1">
            <h2 className="font-display text-base font-bold text-on-surface">Station Road Pickup</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Reserve online or message us on WhatsApp to inspect batch dates in person at Shop No. 14, Main Market.
            </p>
          </div>
        </section>
      </div>

      <PickupBookingModal isOpen={isPickupModalOpen} onClose={() => setIsPickupModalOpen(false)} />
    </div>
  );
}
