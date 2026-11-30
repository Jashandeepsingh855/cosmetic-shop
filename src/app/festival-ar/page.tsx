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
    <div className="w-full bg-surface py-4 md:py-6 space-y-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[11px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-primary font-bold">Festive Ritual & Virtual Studio</span>
        </div>

        {/* 1. Festive Hero Strip (Compact & High Contrast) */}
        <div className="rounded-xl bg-primary text-on-primary py-2.5 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-wider">
              Festive Offer
            </span>
            <span className="text-[13px] font-medium text-white/90">
              Get 25% off festive sets with code
            </span>
            <div className="flex items-center bg-black/25 rounded-full px-2.5 py-0.5 border border-white/20 gap-2">
              <span className="font-mono text-tertiary-fixed font-bold text-[13px] tracking-wider">
                FESTIVE25
              </span>
              <button
                onClick={handleCopyCode}
                className="px-2 py-0.5 rounded-full bg-white text-primary text-[10px] font-bold hover:bg-white/90 transition-colors"
              >
                {copiedCode ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div className="text-[11px] text-white/80 hidden md:block">
            Complimentary Rose Quartz Gua Sha on orders &gt; ₹2,499
          </div>
        </div>

        {/* 2. Live Botanical Color Try-On Studio (Immediate Viewport Focus) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                Virtual Studio Mirror
              </span>
              <h1 className="text-[22px] sm:text-[28px] font-bold text-primary tracking-tight">
                Live Botanical Color Try-On
              </h1>
              <p className="text-[12px] sm:text-[13px] text-on-surface-variant max-w-xl">
                Experience cold-pressed organic mineral tints calibrated for South Asian and global undertones. Drag the comparison slider to view results.
              </p>
            </div>

            {/* Split / Full view toggle */}
            <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-full border border-surface-container-high/60 self-start sm:self-auto shrink-0">
              <button
                onClick={() => setViewMode("split")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                  viewMode === "split" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Split View
              </button>
              <button
                onClick={() => setViewMode("full")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                  viewMode === "full" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Full Applied
              </button>
            </div>
          </div>

          {/* Interactive AR Viewport & Control Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Viewport Frame (Restrained Max Height) */}
            <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs border border-surface-container-high/80 relative">
              {/* Reset to Bare button */}
              <div className="absolute top-2.5 right-2.5 z-30 pointer-events-auto">
                <button
                  onClick={() => {
                    setViewMode("split");
                    setSliderPercent(100);
                  }}
                  className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary text-[10px] font-bold hover:bg-white border border-surface-container-high/60 shadow-xs"
                >
                  Reset Bare
                </button>
              </div>

              {/* Viewport Container */}
              <div
                ref={containerRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchMove={handleTouchMove}
                className="relative w-full aspect-[4/3] md:aspect-[16/10] max-h-[380px] lg:max-h-[420px] overflow-hidden select-none bg-surface-container cursor-ew-resize"
              >
                {/* Natural Bare Baseline Layer */}
                <img
                  src="/images/botanical-21a6e1bd73.jpg"
                  alt="Natural Baseline Complexion"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlaid Applied Tint Layer (Right side of slider) */}
                <div
                  className="absolute inset-y-0 right-0 overflow-hidden transition-[width] duration-75"
                  style={{ width: viewMode === "full" ? "100%" : `${100 - sliderPercent}%` }}
                >
                  <div
                    className="relative w-full h-full"
                    style={{ width: "100%", minWidth: "600px" }}
                  >
                    <img
                      src="/images/botanical-21a6e1bd73.jpg"
                      alt="Applied Botanical Tint"
                      className="w-full h-full object-cover"
                    />
                    {/* Dynamic Pigment Blend Overlay */}
                    <div
                      className="absolute inset-0 mix-blend-color opacity-60 pointer-events-none transition-colors duration-300"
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
                    <div className="w-0.5 h-full bg-white shadow-md" />
                    <div className="absolute w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center text-primary border border-surface-container-high">
                      <span className="material-symbols-outlined text-[15px]">swap_horiz</span>
                    </div>
                  </div>
                )}

                {/* Labels */}
                <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold">
                    Bare Skin
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 z-20 pointer-events-none">
                  <span className="px-2 py-0.5 rounded-md bg-primary/80 backdrop-blur-md text-white text-[10px] font-semibold">
                    {activeShade.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Shade Selector Controls */}
            <div className="lg:col-span-4 bg-surface-container-low p-4 sm:p-5 rounded-2xl border border-surface-container-high/60 space-y-4">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setActiveCategory("lip")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "lip" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Lip Tint
                </button>
                <button
                  onClick={() => setActiveCategory("blush")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "blush" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Cheek Dew
                </button>
                <button
                  onClick={() => setActiveCategory("kajal")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "kajal" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Kajal
                </button>
              </div>

              {/* Swatch Buttons */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  Select Botanical Pigment
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {swatches.map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setActiveShade(swatch)}
                      className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                        activeShade.name === swatch.name
                          ? "border-primary bg-surface-container-lowest shadow-xs ring-1 ring-primary/20"
                          : "border-surface-container-high bg-surface-container-lowest/60 hover:bg-surface-container-lowest"
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-[11px] text-primary truncate">{swatch.name}</div>
                        <div className="text-[10px] text-on-surface-variant">₹{swatch.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Shade Summary Card */}
              <div className="p-3 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary text-[13px]">{activeShade.name}</h4>
                  <span className="font-bold text-primary text-[14px]">₹{activeShade.price}</span>
                </div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">{activeShade.desc}</p>
                <div className="text-[10px] text-emerald-800 font-bold flex items-center gap-1 pt-0.5">
                  <span className="material-symbols-outlined text-[12px]">check_circle</span>
                  <span>100% Edible Organic Pigment Base</span>
                </div>
              </div>

              {/* Add Look to Ritual Bag */}
              <button
                onClick={handleAddLookToBag}
                className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary font-bold text-[12px] hover:bg-primary-container transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                <span>Add Look to Bag • ₹{activeShade.price}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Limited Edition Gift Hampers */}
        <section className="space-y-6 pt-4 border-t border-surface-container">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[11px] font-semibold text-secondary uppercase tracking-widest block">
              Heirloom Gift Boxes
            </span>
            <h2 className="font-editorial text-[26px] sm:text-[34px] font-medium text-primary">
              Limited Edition Gift Hampers & Combo Boxes
            </h2>
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant">
              Heirloom gift boxes crafted with recycled handmade paper and sealed with pure Vedic beeswax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-3644534024.jpg" alt="Shubh Sandhya Hamper" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-primary">Shubh Sandhya Radiance Hamper</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">Wild Rose Serum + Kansa Massager + Terracotta Lip Tint</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹2,799</span>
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
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-semibold hover:bg-primary-container shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-de1d47be1b.jpg" alt="Ubtan & Chandan Bridal Glow" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-primary">Ubtan & Chandan Bridal Glow Box</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">Kumkumadi 24K Taila + Mysore Sandalwood Ubtan + Rose Mist</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹3,450</span>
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
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-semibold hover:bg-primary-container shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-4b31360c59.jpg" alt="Vedic Color Triad" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-primary">Vedic Color Triad Palette</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">3 Botanical Plant Tints (Gulab, Terracotta, Beetroot)</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹1,850</span>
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
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-semibold hover:bg-primary-container shadow-xs"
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
