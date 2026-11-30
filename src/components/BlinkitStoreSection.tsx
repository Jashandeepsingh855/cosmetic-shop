"use client";

import React, { useState } from "react";

interface BlinkitItem {
  id: string;
  name: string;
  size: string;
  price: number;
  originalPrice: number;
  image: string;
  tag: string;
  badge: string;
}

const blinkitItems: BlinkitItem[] = [
  {
    id: "blinkit-1",
    name: "Wild Rose & Niacinamide Cellular Serum",
    size: "30ml Glass Pipette",
    price: 849,
    originalPrice: 1099,
    image: "/images/botanical-82f3b6e4e3.jpg",
    tag: "Face Nectars",
    badge: "10-Min Delivery",
  },
  {
    id: "blinkit-2",
    name: "Kumkumadi 24K Royal Ayurvedic Elixir",
    size: "30ml Glass Pipette",
    price: 1850,
    originalPrice: 2200,
    image: "/images/botanical-de1d47be1b.jpg",
    tag: "Face Nectars",
    badge: "Best Seller",
  },
  {
    id: "blinkit-3",
    name: "The Sovereign Festive Radiance Hamper",
    size: "Curated 4-Piece Box",
    price: 2499,
    originalPrice: 3299,
    image: "/images/botanical-3644534024.jpg",
    tag: "Festive Sets",
    badge: "Express Gift",
  },
];

export default function BlinkitStoreSection() {
  const [selectedHub, setSelectedHub] = useState<"jaipur" | "bangalore">("jaipur");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<BlinkitItem | null>(null);

  const handleOrderClick = (item: BlinkitItem) => {
    setActiveItem(item);
    setModalOpen(true);
  };

  const handleLaunchBlinkit = (item?: BlinkitItem | null) => {
    const query = item ? encodeURIComponent(`purevia botanicals ${item.name}`) : "purevia%20botanicals";
    window.open(`https://blinkit.com/s/?q=${query}`, "_blank");
  };

  return (
    <section className="w-full bg-[#FAF5E6] py-8 sm:py-12 border-y border-[#EADBBD]" id="blinkit-store">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE100] text-black font-bold text-[11px] shadow-xs">
              <span className="material-symbols-outlined text-[15px]">bolt</span>
              <span>10-Minute Doorstep Delivery</span>
            </div>
            <h2 className="font-editorial text-[26px] sm:text-[32px] font-medium text-primary tracking-tight">
              Order via Blinkit from Our Flagship Store
            </h2>
            <p className="text-[13px] text-on-surface-variant max-w-2xl leading-relaxed">
              Ran out of your daily ritual or need an urgent festive gift? Our fresh formulations are pre-stocked at local cold-storage Blinkit hubs for instant 10-minute doorstep drop.
            </p>
          </div>

          {/* Hub Switcher */}
          <div className="flex items-center gap-2 bg-surface-container-lowest p-1.5 rounded-full border border-surface-container-high/80 shadow-xs shrink-0">
            <button
              onClick={() => setSelectedHub("jaipur")}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                selectedHub === "jaipur"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Jaipur (Civil Lines Hub)
            </button>
            <button
              onClick={() => setSelectedHub("bangalore")}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                selectedHub === "bangalore"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Bangalore (Indiranagar Hub)
            </button>
          </div>
        </div>

        {/* Live Dispatch SLA Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-surface-container-lowest rounded-xl border border-surface-container-high/70 text-[11px] text-on-surface">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
            <span className="font-bold text-primary">Live Dispatch Active:</span>
            <span className="text-on-surface-variant">
              {selectedHub === "jaipur"
                ? "Jaipur Hub #JPR-014 (Civil Lines, C-Scheme, Bapu Nagar, Malviya Nagar)"
                : "Bangalore Hub #BLR-082 (Indiranagar, Koramangala, Domlur, HAL)"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-secondary font-semibold">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-amber-600">timer</span>
              <span>Average Drop: 8–10 Mins</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-primary">ac_unit</span>
              <span>18°C Cold Storage</span>
            </span>
          </div>
        </div>

        {/* Blinkit Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blinkitItems.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest rounded-2xl p-4 border border-[#EADBBD] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Product Image & Badges */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#FFE100] text-black font-bold text-[9px] shadow-xs flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">bolt</span>
                      <span>{item.badge}</span>
                    </span>
                  </div>
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold">
                    {item.tag}
                  </span>
                </div>

                {/* Details */}
                <div>
                  <h3 className="font-bold text-[14px] text-primary group-hover:text-primary-container transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-on-surface-variant">{item.size}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-[17px] font-bold text-primary">₹{item.price.toLocaleString("en-IN")}</span>
                  <span className="text-[12px] line-through text-outline">₹{item.originalPrice.toLocaleString("en-IN")}</span>
                  <span className="text-[10px] font-bold text-secondary">
                    Save {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 mt-3 border-t border-surface-container-high/60 space-y-1.5">
                <button
                  onClick={() => handleOrderClick(item)}
                  className="w-full py-2.5 px-3 rounded-full bg-[#FFE100] hover:bg-[#F4C430] text-black font-bold text-[12px] transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                  <span>Buy on Blinkit (10-Min Drop)</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global Blinkit Store Launcher Footer Strip */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-[#EADBBD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFE100] text-black flex items-center justify-center font-bold text-[18px] shrink-0 shadow-xs">
              ⚡
            </div>
            <div>
              <p className="font-bold text-[13px] text-primary">Looking for the full apothecary line on Blinkit?</p>
              <p className="text-[11px] text-on-surface-variant">Over 18 formulations, face mists, and luxury hampers in stock now.</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => handleLaunchBlinkit()}
              className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-semibold text-[12px] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <span>Explore Blinkit Brand Store</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Blinkit Order Modal */}
      {modalOpen && (
        <>
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-[#202020]/50 backdrop-blur-xs z-[90] transition-opacity"
          />
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-surface-container-high/80 overflow-hidden">
              {/* Modal Header */}
              <div className="p-4 bg-[#FFE100] text-black flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                  <span className="font-bold text-[14px]">10-Minute Blinkit Store Dispatch</span>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-5 space-y-4 text-on-surface">
                {activeItem && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-surface-container-high/60">
                    <img
                      src={activeItem.image}
                      alt={activeItem.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-[13px] text-primary">{activeItem.name}</h4>
                      <p className="text-[11px] text-on-surface-variant">{activeItem.size}</p>
                      <p className="text-[12px] font-bold text-primary">₹{activeItem.price.toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-[12px]">
                  <p className="font-bold text-primary">Fast Dispatch Hub:</p>
                  <div className="p-3 rounded-xl bg-surface-container-lowest border border-surface-container-high/80 space-y-1">
                    <p className="font-semibold text-emerald-800 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                      <span>{selectedHub === "jaipur" ? "Jaipur Civil Lines Dark Store #JPR-014" : "Bangalore Indiranagar Dark Store #BLR-082"}</span>
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      Delivery Pin Codes: {selectedHub === "jaipur" ? "302006, 302001, 302015, 302017" : "560038, 560095, 560001, 560008"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => {
                      setModalOpen(false);
                      handleLaunchBlinkit(activeItem);
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-[#FFE100] hover:bg-[#F4C430] text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">bolt</span>
                    <span>Continue on Blinkit App</span>
                  </button>

                  <a
                    href="https://wa.me/911412874900?text=Hello%20Purevia,%20I%20want%20to%20order%20instant%20dispatch%20via%20Blinkit%20Store."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-full border border-surface-container-high bg-surface-container-low text-primary hover:bg-surface-container font-semibold text-[12px] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px] text-tertiary">chat</span>
                    <span>Order via WhatsApp Store Concierge</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
