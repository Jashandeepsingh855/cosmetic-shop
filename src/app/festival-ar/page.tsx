"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function FestivalARPage() {
  const { addToCart } = useCart();
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"lip" | "blush" | "kajal">("lip");
  const [sliderPercent, setSliderPercent] = useState(52);
  const [viewMode, setViewMode] = useState<"split" | "full">("split");
  const [activeShade, setActiveShade] = useState({
    name: "02 Saffron Terracotta",
    hex: "#C85A32",
    desc: "Organic Beetroot, Saffron & Rosehip Extract",
    price: 599,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const swatches = [
    {
      name: "01 Gulab Petal",
      hex: "#BE3455",
      desc: "Fresh Wild Rose & Manjistha Root Extract",
      price: 599,
    },
    {
      name: "02 Saffron Terracotta",
      hex: "#C85A32",
      desc: "Organic Beetroot, Saffron & Rosehip Extract",
      price: 599,
    },
    {
      name: "03 Raw Beetroot",
      hex: "#8A2232",
      desc: "Deep Ruby Bio-Stain with Cold-Pressed Castor Oil",
      price: 599,
    },
    {
      name: "04 Wild Plum Dew",
      hex: "#6B1D2F",
      desc: "Himalayan Wild Plum & Black Grape Antioxidants",
      price: 649,
    },
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText("FESTIVE25").then(() => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    });
  };

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPercent(percent);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    handleSliderMove(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleAddLookToBag = () => {
    addToCart({
      id: `shade-${activeShade.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: `Botanical Velvet Tint (${activeShade.name})`,
      size: "15ml Glass Pot • Live Swatch Pick",
      price: activeShade.price,
      originalPrice: 750,
      image: "/images/botanical-4b31360c59.jpg",
      quantity: 1,
    });
  };

  return (
    <div className="w-full bg-surface py-8 md:py-12 space-y-12">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-12">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[12px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span>Festive Ritual & Virtual Studio</span>
        </div>

        {/* 1. Festive Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-primary text-on-primary p-8 md:p-14 border border-tertiary-fixed/30 shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 text-tertiary-fixed font-label-sm text-[12px] font-bold uppercase tracking-wider border border-tertiary-fixed/30">
              <span className="material-symbols-outlined text-[16px]">celebration</span>
              <span>The Sovereign Radiance Ritual</span>
            </div>

            <h1 className="font-headline-lg text-[34px] sm:text-[46px] font-bold leading-tight tracking-tight">
              Honoring Sacred Light & Ayurvedic Radiance
            </h1>

            <p className="text-[15px] sm:text-[16px] text-white/80 leading-relaxed">
              Curated festive gift boxes, 24K gold elixirs, and bespoke plant tints. Enjoy 25% off all festive hampers and virtual try-on sets with code below.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center bg-black/30 backdrop-blur-md rounded-full px-4 py-2 border border-tertiary-fixed/40">
                <span className="font-mono text-tertiary-fixed font-bold text-[16px] tracking-widest mr-3">
                  FESTIVE25
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 rounded-full bg-tertiary-fixed text-primary text-[11px] font-bold hover:bg-white transition-colors"
                >
                  {copiedCode ? "Copied!" : "Copy Code"}
                </button>
              </div>

              <div className="flex items-center gap-2 text-[13px] text-white/80">
                <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">timer</span>
                <span>Offer ends in 4 days • Free Gua Sha gift</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Live Botanical Color Try-On Studio */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1 text-secondary font-bold text-[12px] uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                <span>Virtual Cosmetic Mirror</span>
              </div>
              <h2 className="font-headline-lg text-[28px] md:text-[38px] font-bold text-primary">
                Live Botanical Color Try-On
              </h2>
              <p className="text-[14px] text-on-surface-variant max-w-xl">
                Experience cold-pressed organic mineral tints calibrated for South Asian and global undertones. Drag the comparison slider to view results.
              </p>
            </div>

            {/* Split / Full view toggle */}
            <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-full border border-surface-container-high/60">
              <button
                onClick={() => setViewMode("split")}
                className={`px-3.5 py-1 rounded-full text-[12px] font-bold transition-all ${
                  viewMode === "split" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Split Comparison
              </button>
              <button
                onClick={() => setViewMode("full")}
                className={`px-3.5 py-1 rounded-full text-[12px] font-bold transition-all ${
                  viewMode === "full" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Full Applied
              </button>
            </div>
          </div>

          {/* Interactive AR Viewport & Control Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Viewport Frame */}
            <div className="lg:col-span-8 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-surface-container-high/60 relative">
              {/* HUD Header */}
              <div className="absolute top-4 inset-x-4 z-30 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/80 backdrop-blur-md text-on-primary text-[11px] font-semibold pointer-events-auto">
                  <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">sensors</span>
                  <span>Face Centered • 60 FPS Real-Time Simulation</span>
                </div>
                <button
                  onClick={() => setSliderPercent(0)}
                  className="px-3 py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-primary text-[11px] font-bold pointer-events-auto hover:bg-white shadow-xs"
                >
                  Reset to Bare
                </button>
              </div>

              {/* Viewport Container */}
              <div
                ref={containerRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchMove={handleTouchMove}
                className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden select-none bg-surface-container cursor-ew-resize"
              >
                {/* Natural Bare Baseline Layer */}
                <img
                  src="/images/botanical-e76ad89248.jpg"
                  alt="Natural Baseline Complexion"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlaid Applied Tint Layer (Clipped by slider) */}
                <div
                  className="absolute inset-0 h-full overflow-hidden transition-[width] duration-75"
                  style={{ width: viewMode === "full" ? "100%" : `${sliderPercent}%` }}
                >
                  <div className="relative w-full h-full" style={{ width: "100%", minWidth: "700px" }}>
                    <img
                      src="/images/botanical-481b83833b.jpg"
                      alt="Applied Botanical Tint"
                      className="w-full h-full object-cover"
                    />
                    {/* Dynamic Pigment Blend Overlay */}
                    <div
                      className="absolute inset-0 mix-blend-multiply opacity-25 pointer-events-none transition-colors duration-300"
                      style={{ backgroundColor: activeShade.hex }}
                    />
                  </div>
                </div>

                {/* Vertical Divider Slider Handle */}
                {viewMode === "split" && (
                  <div
                    className="absolute top-0 bottom-0 z-20 flex items-center justify-center cursor-ew-resize pointer-events-none"
                    style={{ left: `${sliderPercent}%` }}
                  >
                    <div className="w-0.5 h-full bg-white shadow-lg" />
                    <div className="absolute w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-primary border border-surface-container-high">
                      <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
                    </div>
                  </div>
                )}

                {/* Labels */}
                <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
                  <span className="px-3 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold">
                    Bare Skin
                  </span>
                </div>
                <div className="absolute bottom-6 right-6 z-20 pointer-events-none">
                  <span className="px-3 py-1 rounded-md bg-primary/80 backdrop-blur-md text-white text-[11px] font-semibold">
                    {activeShade.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Shade Selector Controls */}
            <div className="lg:col-span-4 bg-surface-container-low p-6 rounded-3xl border border-surface-container-high/60 space-y-6">
              {/* Category Pills */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveCategory("lip")}
                  className={`flex-1 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                    activeCategory === "lip" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Lip Tint
                </button>
                <button
                  onClick={() => setActiveCategory("blush")}
                  className={`flex-1 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                    activeCategory === "blush" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Cheek Dew
                </button>
                <button
                  onClick={() => setActiveCategory("kajal")}
                  className={`flex-1 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                    activeCategory === "kajal" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Kajal
                </button>
              </div>

              {/* Swatch Buttons */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                  Select Botanical Pigment:
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {swatches.map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setActiveShade(swatch)}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                        activeShade.name === swatch.name
                          ? "border-primary bg-surface shadow-xs ring-2 ring-primary/20"
                          : "border-surface-container-high bg-surface-container hover:bg-surface"
                      }`}
                    >
                      <div
                        className="w-7 h-7 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-[12px] text-primary truncate">{swatch.name}</div>
                        <div className="text-[11px] text-on-surface-variant">₹{swatch.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Shade Summary Card */}
              <div className="p-4 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary text-[14px]">{activeShade.name}</h4>
                  <span className="font-bold text-primary text-[15px]">₹{activeShade.price}</span>
                </div>
                <p className="text-[12px] text-on-surface-variant">{activeShade.desc}</p>
                <div className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1 pt-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  <span>100% Edible Organic Pigment Base</span>
                </div>
              </div>

              {/* Add Look to Ritual Bag */}
              <button
                onClick={handleAddLookToBag}
                className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>Add Look to Ritual Bag • ₹{activeShade.price}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Limited Edition Gift Hampers */}
        <section className="space-y-6 pt-4 border-t border-surface-container">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="font-headline-lg text-[28px] md:text-[34px] font-bold text-primary">
              Limited Edition Gift Hampers & Combo Boxes
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Heirloom gift boxes crafted with recycled handmade paper and sealed with pure Vedic beeswax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-surface-container-low rounded-3xl border border-surface-container-high/60 space-y-4 hover-lift">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-3644534024.jpg" alt="Shubh Sandhya Hamper" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline-sm text-[18px] font-bold text-primary">Shubh Sandhya Radiance Hamper</h3>
                <p className="text-[13px] text-on-surface-variant">Wild Rose Serum + Kansa Massager + Terracotta Lip Tint</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high">
                <span className="font-bold text-[18px] text-primary">₹2,799</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "shubh-sandhya-hamper",
                      name: "Shubh Sandhya Radiance Hamper",
                      size: "Curated 3-Piece Festive Box",
                      price: 2799,
                      image: "/images/botanical-3644534024.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[12px] font-bold hover:bg-primary-container"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-6 bg-surface-container-low rounded-3xl border border-surface-container-high/60 space-y-4 hover-lift">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-de1d47be1b.jpg" alt="Ubtan & Chandan Bridal Glow" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline-sm text-[18px] font-bold text-primary">Ubtan & Chandan Bridal Glow Box</h3>
                <p className="text-[13px] text-on-surface-variant">Kumkumadi 24K Taila + Mysore Sandalwood Ubtan + Rose Mist</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high">
                <span className="font-bold text-[18px] text-primary">₹3,450</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "bridal-glow-box",
                      name: "Ubtan & Chandan Bridal Glow Box",
                      size: "Heirloom 3-Piece Gold Edit",
                      price: 3450,
                      image: "/images/botanical-de1d47be1b.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[12px] font-bold hover:bg-primary-container"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-6 bg-surface-container-low rounded-3xl border border-surface-container-high/60 space-y-4 hover-lift">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-4b31360c59.jpg" alt="Vedic Color Triad" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline-sm text-[18px] font-bold text-primary">Vedic Color Triad Palette</h3>
                <p className="text-[13px] text-on-surface-variant">3 Botanical Plant Tints (Gulab, Terracotta, Beetroot)</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high">
                <span className="font-bold text-[18px] text-primary">₹1,850</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "color-triad-palette",
                      name: "Vedic Color Triad Palette",
                      size: "Set of 3 Organic Tints",
                      price: 1850,
                      image: "/images/botanical-4b31360c59.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[12px] font-bold hover:bg-primary-container"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
