"use client";

import React, { useState } from "react";
import Link from "next/link";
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

const GALLERY = [
  { label: "Sealed Tube", img: "/images/riddhi-cdaf80f197.jpg" },
  { label: "Arrow Wand", img: "/images/riddhi-ed6d2e78bd.jpg" },
  { label: "Indian Swatch", img: "/images/riddhi-8bd3c059e4.jpg" },
  { label: "Original Box", img: "/images/riddhi-9798f71f47.jpg" },
];

export default function ProductDetailPage() {
  const { addToCart } = useCart();
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeShade, setActiveShade] = useState<ShadeOption>(SHADES[0]);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const handleReservePickup = () => {
    addToCart({
      id: `maybelline-${activeShade.code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name: `Maybelline SuperStay Matte Ink (${activeShade.code})`,
      size: `${activeShade.sublabel} • 5ml Sealed Pack`,
      price: 549,
      originalPrice: 699,
      image: GALLERY[0].img,
      quantity: 1,
    });
  };

  const handlePackBundle = () => {
    addToCart({
      id: "counter-bundle-maybelline-micellar-liner",
      name: `3-Item Lip Counter Bundle (${activeShade.code} + Micellar + Liner)`,
      size: "Includes Complimentary Cotton Rounds",
      price: 749,
      originalPrice: 799,
      image: "/images/riddhi-f02dc875d4.jpg",
      quantity: 1,
    });
  };

  return (
    <div className="w-full bg-surface py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 space-y-10">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-on-surface-variant">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
          <Link href="/catalog?category=lipsticks" className="hover:text-primary transition-colors">Lipsticks &amp; Lip Shades</Link>
          <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
          <span className="text-on-surface font-semibold">Maybelline SuperStay Matte Ink</span>
          <span className="ml-auto inline-flex items-center gap-1 text-secondary text-[11px] font-semibold">
            <span className="material-symbols-outlined text-[15px]">inventory_2</span>
            <span>Stockist Batch Ref: IN-MAY-2408-A</span>
          </span>
        </div>

        {/* SECTION 1: PRODUCT HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Gallery & Stockist Ribbon */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-4">
            <div className="relative bg-surface-container-lowest rounded-xl p-5 shadow-xs border border-outline-variant/25 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1">
                <span className="bg-tertiary-container text-on-primary text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1 shadow-xs">
                  <span className="material-symbols-outlined text-[13px]">local_offer</span> 21% OFF
                </span>
                <span className="bg-primary-container text-on-primary text-[11px] font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px]">verified</span> 100% Original Sealed
                </span>
              </div>

              <div className="absolute top-3.5 right-3.5 z-10">
                <div className="bg-surface-container-low text-on-surface-variant px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-secondary">shelves</span>
                  <span>Aisle A • Shelf 2</span>
                </div>
              </div>

              <div className="w-full h-[280px] sm:h-[340px] flex items-center justify-center my-2">
                <img
                  src={GALLERY[activeThumb].img}
                  alt={GALLERY[activeThumb].label}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="w-full bg-surface-container-low rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-1.5 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-primary">sanitizer</span>
                  <span>Live Sanitized Tester Wand Ready at Counter</span>
                </div>
                <span className="text-secondary font-semibold shrink-0">Mirror Desk #1</span>
              </div>
            </div>

            {/* Thumbnail Preview Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {GALLERY.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveThumb(idx)}
                  className={`bg-surface-container-lowest p-2 rounded-lg shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center ${
                    activeThumb === idx ? "ring-2 ring-primary" : "border border-outline-variant/30"
                  }`}
                >
                  <img src={item.img} alt={item.label} className="h-14 w-14 object-contain mb-1" />
                  <span className="text-[10px] font-semibold text-on-surface-variant truncate w-full">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Virtual AR Try-On Prompt */}
            <Link
              href="/festival-ar"
              className="bg-secondary-fixed/60 hover:bg-secondary-fixed p-3.5 rounded-xl flex items-center justify-between gap-3 border border-secondary/20 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-container text-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[19px]">view_in_ar</span>
                </div>
                <div>
                  <p className="text-[12px] font-bold text-primary">Try Lip Shades on Your Face in Live AR</p>
                  <p className="text-[11px] text-on-surface-variant">Open Virtual Mirror with live front camera</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform text-[18px]">
                arrow_forward
              </span>
            </Link>

            {/* Distributor Origin Ribbon */}
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/25 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-on-primary-fixed">
                <span className="material-symbols-outlined text-[20px]">store</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-semibold text-primary">Procured from L&apos;Oréal India Official Stockist</span>
                <span className="text-[11px] text-on-surface-variant">
                  Tax Invoice &amp; Barcode scanner verification accessible before purchase at cash desk.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Details, Shade Picker & Actions */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] uppercase tracking-wider text-secondary font-bold">
                  Maybelline New York • Official Hub
                </span>
                <span className="text-[11px] text-outline">SKU: MAY-SSM-80R</span>
              </div>
              <h1 className="font-headline-md text-[26px] sm:text-[30px] text-on-surface font-semibold tracking-tight leading-tight">
                SuperStay Matte Ink Liquid Lipstick
              </h1>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                Up to 16HR intense saturation wear • No transfer • Food-proof smooth matte finish with unique precision arrow wand.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-1 pt-1">
                <div className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1 rounded-full">
                  <span className="text-[16px] font-bold text-primary">4.8</span>
                  <div className="flex text-[#d4a373]">
                    {[...Array(4)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                    ))}
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star_half
                    </span>
                  </div>
                </div>
                <span className="text-[12px] text-on-surface-variant">340+ verified local counter buyers</span>
                <span className="text-outline-variant hidden sm:inline">•</span>
                <span className="text-[11px] text-primary font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">local_fire_department</span> Best Seller in City
                </span>
              </div>
            </div>

            {/* Price Block */}
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-headline-md text-[28px] text-primary font-bold">₹549</span>
                <span className="text-[13px] text-outline line-through">MRP ₹699</span>
                <span className="bg-secondary-fixed text-on-secondary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                  Save ₹150 (21% Off)
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[16px] text-secondary">receipt_long</span>
                <span>Inclusive of all GST taxes</span>
              </div>
            </div>

            {/* Shade Swatch Selector */}
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[14px]">
                  <span className="font-semibold text-on-surface">Select Tested Shade:</span>
                  <span className="font-bold text-primary">{activeShade.label}</span>
                </div>
                <span className="bg-primary-fixed text-on-primary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-semibold">
                  {activeShade.availability}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SHADES.map((shade) => {
                  const selected = activeShade.code === shade.code;
                  return (
                    <button
                      key={shade.code}
                      type="button"
                      onClick={() => setActiveShade(shade)}
                      className={`p-2 rounded-lg flex items-center gap-2.5 text-left transition-all ${
                        selected
                          ? "bg-surface-container-low ring-2 ring-primary"
                          : "bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-low"
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full shrink-0 shadow-xs border border-black/10"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[12px] font-semibold text-on-surface truncate">{shade.code}</span>
                        <span className="text-[10px] text-on-surface-variant truncate">{shade.sublabel}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-[12px] text-on-surface-variant flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px] text-secondary">info</span>
                <span>Not confident about shade undertone? Try shades in our Live AR Mirror or request counter swatch assistance.</span>
              </p>
            </div>

            {/* Real-time Store Stock Pill */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-fixed-dim opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-container"></span>
                </span>
                <div className="flex flex-col">
                  <span className="text-[12px] text-primary font-bold">
                    In Stock at Shop Counter (Shelf No. A-2, Glass Display 1)
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Instant walk-in purchase or reserve online for zero-wait handoff.
                  </span>
                </div>
              </div>
              <span className="shrink-0 bg-surface-container-lowest px-2.5 py-1 rounded-full text-[11px] font-semibold text-primary shadow-xs">
                Verified 12m ago
              </span>
            </div>

            {/* Action Buttons Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`https://blinkit.com/s/?q=${encodeURIComponent(`Maybelline SuperStay Matte Ink ${activeShade.code}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 py-3.5 px-5 rounded-full text-[13px] font-bold flex items-center justify-center gap-2 shadow-xs transition-all"
              >
                <span className="material-symbols-outlined text-[19px] text-secondary">bolt</span>
                <span>Order with Blinkit (10m)</span>
              </a>

              <a
                href={
                  "https://wa.me/919876543210?text=" +
                  encodeURIComponent(`Hello Riddhi Siddhi, I want to order Maybelline SuperStay Matte Ink shade ${activeShade.label} (₹549) via WhatsApp.`)
                }
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-container hover:bg-primary text-on-primary py-3.5 px-5 rounded-full text-[13px] font-bold flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span className="material-symbols-outlined text-[19px] text-secondary-fixed">chat</span>
                <span>Order with WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleReservePickup}
                className="flex-1 py-2.5 px-4 rounded-full border border-outline-variant bg-surface-container-lowest text-primary text-[12px] font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                <span>Add to Pickup Bag • ₹549</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPickupModalOpen(true)}
                className="flex-1 py-2.5 px-4 rounded-full border border-outline-variant text-primary text-[12px] font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                <span>Schedule Tester Mirror Visit</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-semibold text-on-surface-variant">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">timer</span>
                <span>Ready in 15 mins</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">payments</span>
                <span>Pay at Shop Counter</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">lock_reset</span>
                <span>Hologram Protected</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: AUTHENTICITY & BATCH TRANSPARENCY */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] text-secondary uppercase font-bold tracking-wider block">Zero Counterfeit Policy</span>
            <h2 className="font-headline-md text-[24px] sm:text-[28px] text-on-surface font-semibold tracking-tight">
              Authenticity &amp; Batch Transparency
            </h2>
            <p className="text-[13px] text-on-surface-variant">
              Every cosmetic unit on our shelves carries traceable legal distributor origin documents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-3">
                  <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                </div>
                <h3 className="text-[15px] font-semibold text-on-surface mb-1">Fresh Batch &amp; Long Expiry</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  No near-expiry inventory. Our inventory is renewed on a 45-day fresh supply cycle.
                </p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Mfg Date:</span>
                  <span className="font-semibold text-primary">August 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Expiry Date:</span>
                  <span className="font-semibold text-primary">July 2028 (36 Mos)</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-3">
                  <span className="material-symbols-outlined text-[20px]">verified_user</span>
                </div>
                <h3 className="text-[15px] font-semibold text-on-surface mb-1">GST Distributor Invoice</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Direct billing from Authorized L&apos;Oréal India Regional Carrying &amp; Forwarding Agency.
                </p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Seal Status:</span>
                  <span className="font-semibold text-primary">Tamper Hologram Intact</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">GST Compliance:</span>
                  <span className="font-semibold text-primary">Active Tax Input Credit</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container mb-3">
                  <span className="material-symbols-outlined text-[20px]">policy</span>
                </div>
                <h3 className="text-[15px] font-semibold text-on-surface mb-1">Inspect Before You Pay</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Open the seal together with counter staff at Station Road store or return instantly on spot.
                </p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Return Policy:</span>
                  <span className="font-semibold text-primary">Instant Counter Exchange</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Tester Guidance:</span>
                  <span className="font-semibold text-primary">Available at Store Mirror</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: FREQUENTLY PACKED TOGETHER */}
        <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-xs border border-outline-variant/25 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-secondary uppercase font-bold tracking-wider block">Counter Bundle Deal</span>
              <h2 className="font-headline-md text-[24px] sm:text-[28px] text-on-surface font-semibold tracking-tight">
                Frequently Packed Together
              </h2>
            </div>
            <div className="bg-primary/5 px-4 py-1.5 rounded-full text-[12px] font-semibold text-primary flex items-center gap-1.5 self-start sm:self-auto">
              <span className="material-symbols-outlined text-[16px]">redeem</span>
              <span>Includes Complimentary Cotton Rounds</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-20 h-24 flex items-center justify-center mb-2">
                  <img src="/images/riddhi-f02dc875d4.jpg" alt="Maybelline Lipstick" className="max-h-full max-w-full object-contain" />
                </div>
                <span className="text-[10px] text-primary uppercase font-bold tracking-wide">Selected Hero</span>
                <h4 className="text-[13px] font-semibold text-on-surface line-clamp-1">Maybelline Matte Ink</h4>
                <span className="text-[15px] font-bold text-primary">₹549</span>
                <span className="text-[11px] text-on-surface-variant">{activeShade.code}</span>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-20 h-24 flex items-center justify-center mb-2">
                  <img src="/images/riddhi-f808590fb6.jpg" alt="Garnier Micellar Water" className="max-h-full max-w-full object-contain" />
                </div>
                <span className="text-[10px] text-secondary uppercase font-bold tracking-wide">Lip Cleanser</span>
                <h4 className="text-[13px] font-semibold text-on-surface line-clamp-1">Garnier Micellar Water</h4>
                <span className="text-[15px] font-bold text-primary">₹175</span>
                <span className="text-[11px] text-on-surface-variant">125ml All-in-One</span>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-20 h-24 flex items-center justify-center mb-2">
                  <img src="/images/riddhi-66af5b338c.jpg" alt="Swiss Beauty Lip Liner" className="max-h-full max-w-full object-contain" />
                </div>
                <span className="text-[10px] text-secondary uppercase font-bold tracking-wide">Lip Outline</span>
                <h4 className="text-[13px] font-semibold text-on-surface line-clamp-1">Swiss Beauty Lip Liner</h4>
                <span className="text-[15px] font-bold text-primary">₹75</span>
                <span className="text-[11px] text-on-surface-variant">Shade Cherry Brown</span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-surface-container-low p-5 rounded-xl flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[12px] font-semibold text-on-surface-variant">Total Bundle Value: ₹799</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-md text-[28px] text-primary font-bold">₹749</span>
                  <span className="bg-secondary-fixed text-on-secondary-fixed text-[11px] px-2 py-0.5 rounded-full font-bold">
                    Extra ₹50 Off
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant pt-1 leading-relaxed">
                  Gentle micellar solution effortlessly removes 16HR ink without tugging delicate lips.
                </p>
              </div>
              <button
                type="button"
                onClick={handlePackBundle}
                className="w-full bg-primary text-on-primary py-3 px-4 rounded-full text-[12px] font-bold flex items-center justify-center gap-2 shadow-xs hover:bg-primary-container transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>Pack This 3-Item Combo</span>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 4: COMPARE SIMILAR MATTE FORMULAS */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] text-secondary uppercase font-bold tracking-wider block">In-Store Comparison</span>
              <h2 className="font-headline-md text-[24px] sm:text-[28px] text-on-surface font-semibold tracking-tight">
                Compare Similar Matte Formulas
              </h2>
            </div>
            <Link href="/catalog?category=lipsticks" className="text-primary text-[12px] font-semibold hover:underline inline-flex items-center gap-1">
              <span>View all 48 lip shades in store</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-surface-container text-on-surface text-[11px] px-2.5 py-0.5 rounded-full font-bold">Budget Friendly</span>
                  <span className="text-[11px] text-outline">Aisle B-1</span>
                </div>
                <div className="w-full h-36 flex items-center justify-center mb-3">
                  <img src="/images/riddhi-718d49a929.jpg" alt="Elle 18 Color Pop Matte" className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="text-[15px] font-bold text-on-surface">Elle 18 Color Pop Matte</h3>
                <p className="text-[12px] text-on-surface-variant mt-1 mb-4">
                  Enriched with cocoa butter, soft everyday comfort matte finish for college &amp; daily wear.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[18px] text-primary font-bold">₹95</span>
                  <span className="text-[10px] text-outline line-through">MRP ₹110</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: "elle-18-color-pop",
                      name: "Elle 18 Color Pop Matte Lipstick",
                      size: "Everyday Comfort Matte • Aisle B-1",
                      price: 95,
                      originalPrice: 110,
                      image: "/images/riddhi-718d49a929.jpg",
                      quantity: 1,
                    })
                  }
                  className="bg-surface-container-low hover:bg-surface-container-high text-on-surface p-2 rounded-full transition-colors"
                  title="Add to Bag"
                >
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-md ring-2 ring-primary flex flex-col justify-between relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] px-3 py-0.5 rounded-full font-bold shadow-xs uppercase tracking-wide whitespace-nowrap">
                Currently Viewing
              </div>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-primary-fixed text-on-primary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-bold">Longest 16HR Wear</span>
                  <span className="text-[11px] text-secondary font-semibold">Shelf A-2</span>
                </div>
                <div className="w-full h-36 flex items-center justify-center mb-3">
                  <img src="/images/riddhi-110480d799.jpg" alt="Maybelline Matte Ink" className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="text-[15px] font-bold text-on-surface">Maybelline SuperStay Matte Ink</h3>
                <p className="text-[12px] text-on-surface-variant mt-1 mb-4">
                  Zero-transfer elastic ink formula that survives meals and humid Indian weather all day.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[18px] text-primary font-bold">₹549</span>
                  <span className="text-[10px] text-outline line-through">MRP ₹699</span>
                </div>
                <span className="bg-primary text-on-primary text-[11px] px-3 py-1 rounded-full font-semibold">In Focus</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-secondary-fixed text-on-secondary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-bold">Luxury Matte</span>
                  <span className="text-[11px] text-outline">Glass Showcase 3</span>
                </div>
                <div className="w-full h-36 flex items-center justify-center mb-3">
                  <img src="/images/riddhi-2c6d539fb0.jpg" alt="Lakmé Absolute Matte Revolution" className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="text-[15px] font-bold text-on-surface">Lakmé Absolute Matte Revolution</h3>
                <p className="text-[12px] text-on-surface-variant mt-1 mb-4">
                  Weightless feather-light velvet touch with raspberry seed oil infusion for festive events.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[18px] text-primary font-bold">₹720</span>
                  <span className="text-[10px] text-outline line-through">MRP ₹800</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: "lakme-matte-revolution",
                      name: "Lakmé Absolute Matte Revolution",
                      size: "Velvet Festive Finish • Showcase 3",
                      price: 720,
                      originalPrice: 800,
                      image: "/images/riddhi-2c6d539fb0.jpg",
                      quantity: 1,
                    })
                  }
                  className="bg-surface-container-low hover:bg-surface-container-high text-on-surface p-2 rounded-full transition-colors"
                  title="Add to Bag"
                >
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: VERIFIED COUNTER TESTIMONIALS */}
        <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-xs border border-outline-variant/25 space-y-5">
          <div>
            <h3 className="font-headline-md text-[22px] sm:text-[26px] text-on-surface font-semibold tracking-tight">
              Verified Counter Testimonials
            </h3>
            <p className="text-[13px] text-on-surface-variant">
              Real feedback from patrons testing lipstick swatches at our Station Road mirror station.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex text-[#d4a373]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-outline">Yesterday</span>
                </div>
                <p className="text-[12px] text-on-surface leading-relaxed">
                  &ldquo;Tried shade 80 Ruler at the store mirror before buying. The staff even gave fresh disposable cotton pads. Genuinely waterproof!&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary text-[11px] flex items-center justify-center font-bold">PS</div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-semibold text-on-surface">Pooja Sharma</span>
                  <span className="text-[10px] text-secondary flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[12px]">verified</span> Verified Counter Pickup
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex text-[#d4a373]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-outline">3 days ago</span>
                </div>
                <p className="text-[12px] text-on-surface leading-relaxed">
                  &ldquo;Price at Riddhi Siddhi is ₹150 lower than other beauty shops on Station Road. Original sealed barcode verified immediately on cash counter.&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary text-[11px] flex items-center justify-center font-bold">AM</div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-semibold text-on-surface">Ananya Mehta</span>
                  <span className="text-[10px] text-secondary flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[12px]">verified</span> In-Store Shopper
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex text-[#d4a373]">
                    {[...Array(4)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                  </div>
                  <span className="text-[10px] text-outline">1 week ago</span>
                </div>
                <p className="text-[12px] text-on-surface leading-relaxed">
                  &ldquo;Reserved through WhatsApp order button. Bag was packed and kept ready when I stepped in after office. Great zero-delay shopping!&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary text-[11px] flex items-center justify-center font-bold">KG</div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-semibold text-on-surface">Kavita Gupta</span>
                  <span className="text-[10px] text-secondary flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[12px]">verified</span> Quick WhatsApp Order
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PickupBookingModal isOpen={isPickupModalOpen} onClose={() => setIsPickupModalOpen(false)} />
      </div>
    </div>
  );
}
