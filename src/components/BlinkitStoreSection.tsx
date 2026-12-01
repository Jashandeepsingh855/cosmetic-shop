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
    name: "Maybelline SuperStay Matte Ink (#80 Ruler)",
    size: "5ml Longwear • Shelf A-2",
    price: 549,
    originalPrice: 699,
    image: "/images/riddhi-8c25fd1c1f.jpg",
    tag: "Lipsticks",
    badge: "10-Min Delivery",
  },
  {
    id: "blinkit-2",
    name: "Pond's Super Light Gel Oil-Free Moisturizer",
    size: "100g Tub • Shelf B-1",
    price: 240,
    originalPrice: 299,
    image: "/images/riddhi-bb67907513.jpg",
    tag: "Creams",
    badge: "Daily Best Seller",
  },
  {
    id: "blinkit-3",
    name: "Lakmé Eyeconic Deep Black Kajal Twin Pack",
    size: "2 x 0.35g • Shelf A-4",
    price: 280,
    originalPrice: 360,
    image: "/images/riddhi-41be0cd004.jpg",
    tag: "Eye Makeup",
    badge: "Express Drop",
  },
];

export default function BlinkitStoreSection() {
  const [selectedHub, setSelectedHub] = useState<"station" | "civillines">("station");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<BlinkitItem | null>(null);

  const handleOrderClick = (item: BlinkitItem) => {
    setActiveItem(item);
    setModalOpen(true);
  };

  const handleLaunchBlinkit = (item?: BlinkitItem | null) => {
    const query = item ? encodeURIComponent(item.name) : "riddhi%20siddhi%20cosmetics";
    window.open(`https://blinkit.com/s/?q=${query}`, "_blank");
  };

  return (
    <section className="w-full bg-surface-container-low py-7 sm:py-12 border-y border-outline-variant/30" id="blinkit-store">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 space-y-5 sm:space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE100] text-black font-bold text-[10.5px] sm:text-[11px] shadow-xs">
              <span className="material-symbols-outlined text-[14px] sm:text-[15px]">bolt</span>
              <span>10-Minute Doorstep Delivery via Blinkit</span>
            </div>
            <h2 className="font-headline-md text-[22px] sm:text-[32px] font-medium text-primary tracking-tight leading-snug">
              Buy on Blinkit from Our Counter Store
            </h2>
            <p className="text-[12.5px] sm:text-[13px] text-on-surface-variant max-w-2xl leading-relaxed">
              Need an urgent lip shade, shampoo, or moisturizer? Our genuine sealed retail stock is synced with local Blinkit dark stores for 10-minute doorstep delivery.
            </p>
          </div>

          {/* Hub Switcher */}
          <div className="flex items-center gap-1.5 bg-surface-container-lowest p-1.5 rounded-full border border-outline-variant/40 shadow-xs shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setSelectedHub("station")}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                selectedHub === "station"
                  ? "bg-primary-container text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Station Road Hub
            </button>
            <button
              type="button"
              onClick={() => setSelectedHub("civillines")}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                selectedHub === "civillines"
                  ? "bg-primary-container text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Civil Lines Hub
            </button>
          </div>
        </div>

        {/* Live Dispatch Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/40 text-[11px] text-on-surface">
          <p className="leading-snug text-on-surface-variant">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-ping mr-2 align-middle" />
            <span className="font-bold text-primary mr-1">Live Blinkit Counter Sync:</span>
            <span>
              {selectedHub === "station"
                ? "Shop No. 14 Main Market Hub #RS-01 (Station Road, Clock Tower, Market Ward)"
                : "Civil Lines Hub #RS-02 (Civil Lines, C-Scheme, University Enclave)"}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-3 text-secondary font-semibold shrink-0">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">timer</span>
              <span>8–10 Min Drop</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">verified</span>
              <span>Below-MRP Sealed Packs</span>
            </span>
          </div>
        </div>

        {/* Blinkit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {blinkitItems.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest rounded-2xl p-3.5 sm:p-4 border border-outline-variant/30 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5 sm:space-y-3">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#FFE100] text-black font-bold text-[9px] shadow-xs flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[12px]">bolt</span>
                    <span>{item.badge}</span>
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-primary-container text-on-primary text-[9px] font-semibold">
                    {item.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-[14px] text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-on-surface-variant">{item.size}</p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-[17px] font-bold text-primary">₹{item.price.toLocaleString("en-IN")}</span>
                  <span className="text-[12px] line-through text-outline">₹{item.originalPrice.toLocaleString("en-IN")}</span>
                  <span className="text-[10px] font-bold text-secondary ml-auto">
                    Save {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                  </span>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-outline-variant/25 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleOrderClick(item)}
                  className="py-2 px-3 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 font-bold text-[12px] transition-all flex items-center justify-center gap-1 shadow-xs"
                >
                  <span className="material-symbols-outlined text-[15px] text-secondary">bolt</span>
                  <span>Blinkit</span>
                </button>
                <a
                  href={
                    "https://wa.me/919876543210?text=" +
                    encodeURIComponent(`Hello Riddhi Siddhi, I want to order ${item.name} (₹${item.price}) via WhatsApp.`)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-semibold text-[12px] transition-all flex items-center justify-center gap-1 shadow-xs"
                >
                  <span className="material-symbols-outlined text-[15px] text-secondary-fixed">chat</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Store Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFE100] text-black flex items-center justify-center font-bold text-[18px] shrink-0 shadow-xs">
              ⚡
            </div>
            <div>
              <p className="font-bold text-[13px] text-primary">Explore all 140+ daily beauty essentials on Blinkit</p>
              <p className="text-[11px] text-on-surface-variant">Synced live with Riddhi Siddhi Shop No. 14 counter inventory.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleLaunchBlinkit()}
            className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-semibold text-[12px] transition-all flex items-center gap-1.5 shadow-xs shrink-0"
          >
            <span>Explore Blinkit Store</span>
            <span className="material-symbols-outlined text-[15px]">open_in_new</span>
          </button>
        </div>
      </div>

      {/* Blinkit Dispatch Modal */}
      {modalOpen && (
        <>
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-[#1a1c1b]/50 backdrop-blur-xs z-[90]"
          />
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/50 overflow-hidden">
              <div className="p-4 bg-[#FFE100] text-black flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                  <span className="font-bold text-[14px]">10-Minute Blinkit Counter Dispatch</span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>

              <div className="p-5 space-y-4 text-on-surface">
                {activeItem && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-outline-variant/40">
                    <img src={activeItem.image} alt={activeItem.name} className="w-14 h-14 rounded-lg object-contain bg-white p-1" />
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-[13px] text-primary">{activeItem.name}</h4>
                      <p className="text-[11px] text-on-surface-variant">{activeItem.size}</p>
                      <p className="text-[12px] font-bold text-primary">₹{activeItem.price.toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[12px] space-y-1">
                  <p className="font-semibold text-primary flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                    <span>{selectedHub === "station" ? "Station Road Store Hub #RS-01" : "Civil Lines Dark Store #RS-02"}</span>
                  </p>
                  <p className="text-[11px] text-on-surface-variant">Instant sealed handoff • GST tax invoice included</p>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      handleLaunchBlinkit(activeItem);
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-[#FFE100] hover:bg-[#F4C430] text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">bolt</span>
                    <span>Continue on Blinkit</span>
                  </button>

                  <a
                    href="https://wa.me/919876543210?text=Hello%20Riddhi%20Siddhi,%20please%20arrange%2010-min%20delivery%20or%20counter%20pickup."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-surface-container font-semibold text-[12px] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px] text-secondary">chat</span>
                    <span>Order on WhatsApp Counter</span>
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
