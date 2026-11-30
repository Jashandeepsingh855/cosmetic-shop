"use client";

import React, { useState } from "react";
import { initialShopImages, type ShopImage } from "@/data/shopGallery";
import PickupBookingModal from "./PickupBookingModal";

export default function ShopBoutiqueShowcase() {
  const [images] = useState<ShopImage[]>(initialShopImages);
  const [selectedImage, setSelectedImage] = useState<ShopImage | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <section className="w-full bg-surface py-10 sm:py-14 border-b border-surface-container" id="flagship-sanctuary">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px] text-primary">store</span>
              <span>Our Physical Flagship Sanctuary · Civil Lines, Jaipur</span>
            </div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-medium text-primary tracking-tight leading-tight">
              Inside Our Living Boutique & Apothecary
            </h2>
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant max-w-2xl leading-relaxed">
              We are not just a digital store. Step into our brick-and-mortar dispensary in Jaipur where slow Ayurvedic herbalism, live floral copper distillation, and bespoke botanical compounding come alive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-semibold text-[12px] transition-all flex items-center gap-2 shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">calendar_today</span>
              <span>Book Store Visit Slot</span>
            </button>
            <a
              href="https://maps.google.com/?q=Civil+Lines+Jaipur+Rajasthan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full border border-surface-container-high bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-[12px] transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">directions</span>
              <span>Google Maps</span>
            </a>
          </div>
        </div>

        {/* Physical Shop Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Main Feature Shot: Oak Apothecary Wall */}
          <div
            onClick={() => setSelectedImage(images[0])}
            className="sm:col-span-2 lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden group cursor-pointer border border-surface-container-high/80 shadow-xs bg-surface-container"
          >
            <img
              src={images[0].image}
              alt={images[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary font-bold text-[10px]">
              {images[0].tag}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <h3 className="font-bold text-[16px] sm:text-[18px] text-white leading-snug">
                {images[0].title}
              </h3>
              <p className="text-[12px] text-white/80 line-clamp-2 leading-relaxed">
                {images[0].description}
              </p>
            </div>
          </div>

          {/* Secondary Feature Shot: Skin Diagnostic Desk */}
          <div
            onClick={() => setSelectedImage(images[1])}
            className="sm:col-span-1 lg:col-span-5 relative aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden group cursor-pointer border border-surface-container-high/80 shadow-xs bg-surface-container"
          >
            <img
              src={images[1].image}
              alt={images[1].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary font-bold text-[10px]">
              {images[1].tag}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <h3 className="font-bold text-[15px] sm:text-[16px] text-white leading-snug">
                {images[1].title}
              </h3>
              <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed">
                {images[1].description}
              </p>
            </div>
          </div>

          {/* Tertiary Row: 3 Smaller Shop Zones */}
          {images.slice(2).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="sm:col-span-1 lg:col-span-4 relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer border border-surface-container-high/80 shadow-xs bg-surface-container"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary font-bold text-[9px]">
                {item.tag}
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                <h4 className="font-bold text-[13px] text-white leading-snug">
                  {item.title}
                </h4>
                <p className="text-[10px] text-white/80 line-clamp-1 leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4 In-Store Experience Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
          <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high/70 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">psychology</span>
            </div>
            <h4 className="font-bold text-[13px] text-primary">Dosha Skin Diagnosis</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Complimentary 10-minute diagnostic session with Dr. Sharma to identify Vata, Pitta, or Kapha skin imbalances.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high/70 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">science</span>
            </div>
            <h4 className="font-bold text-[13px] text-primary">Live Copper Distillation</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Witness steam-extraction of organic Kannauj rose petals and Himalayan cedarwood in authentic copper alembic stills.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high/70 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">timer</span>
            </div>
            <h4 className="font-bold text-[13px] text-primary">30-Min Click & Collect</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Order directly on this website, and pick up your personalized fresh batch at our boutique counter with zero shipping cost.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high/70 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">local_cafe</span>
            </div>
            <h4 className="font-bold text-[13px] text-primary">Herbal Tisane Bar</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Sip warm saffron, tulsi, and vetiver botanical infusions while sampling hand-compounded body butters and facial elixirs.
            </p>
          </div>
        </div>

        {/* Boutique Location & Timings Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/80 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
              <span className="font-bold text-[12px] text-emerald-800 uppercase tracking-wider">
                Flagship Boutique Open Today
              </span>
            </div>
            <p className="font-bold text-[15px] sm:text-[16px] text-primary">
              Greenway Sanctuary · 42 Greenway Promenade, Civil Lines, Jaipur
            </p>
            <p className="text-[12px] text-on-surface-variant">
              Hours: Mon – Sun: 9:30 AM – 9:30 PM IST • Direct Desk: +91 (0141) 287-4900
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 md:pr-12 lg:pr-16">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[12px] hover:bg-primary-container transition-all flex items-center gap-1.5 shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">storefront</span>
              <span>Book Store Pickup / Visit</span>
            </button>
            <a
              href="https://maps.google.com/?q=Civil+Lines+Jaipur+Rajasthan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full border border-surface-container-high bg-surface-container-low text-primary font-semibold text-[12px] hover:bg-surface-container transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">navigation</span>
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full View */}
      {selectedImage && (
        <>
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[90] transition-opacity"
          />
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-surface-container-high overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
              <div className="p-5 space-y-1.5">
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">
                  {selectedImage.tag}
                </span>
                <h3 className="font-bold text-[18px] text-primary">{selectedImage.title}</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* In-Store Pickup & Visit Booking Modal */}
      <PickupBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </section>
  );
}
