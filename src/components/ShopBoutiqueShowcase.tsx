"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import imageCompression from "browser-image-compression";
import { initialShopImages, type ShopImage } from "@/data/shopGallery";
import PickupBookingModal from "./PickupBookingModal";

const SHOPFRONT_PHOTO_KEY = "riddhi_actual_shopfront_photo_v1";

export default function ShopBoutiqueShowcase() {
  const [images] = useState<ShopImage[]>(initialShopImages);
  const [selectedImage, setSelectedImage] = useState<ShopImage | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [shopfrontPhoto, setShopfrontPhoto] = useState<string | null>(null);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SHOPFRONT_PHOTO_KEY);
      if (saved) setShopfrontPhoto(saved);
    } catch {
      // ignore
    }
  }, []);

  const handleShopfrontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingPhoto(true);
    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.35,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      });
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setShopfrontPhoto(result);
        try {
          localStorage.setItem(SHOPFRONT_PHOTO_KEY, result);
        } catch {
          // ignore quota errors
        }
        setIsUploadingPhoto(false);
      };
      reader.readAsDataURL(compressed);
    } catch {
      setIsUploadingPhoto(false);
    }
  };

  const handleRemoveShopfront = () => {
    setShopfrontPhoto(null);
    try {
      localStorage.removeItem(SHOPFRONT_PHOTO_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section className="w-full bg-surface py-7 sm:py-14 border-b border-outline-variant/30" id="flagship-sanctuary">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 space-y-5 sm:space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
          <div className="space-y-1.5 sm:space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px] sm:text-[15px]">storefront</span>
              <span>Physical Beauty Store · Shop No. 14, Station Road Market</span>
            </div>
            <h2 className="font-headline-md text-[24px] sm:text-[34px] font-medium text-primary tracking-tight leading-tight">
              Inside Riddhi Siddhi Cosmetics Store
            </h2>
            <p className="text-[12.5px] sm:text-[14px] text-on-surface-variant max-w-2xl leading-relaxed">
              Visit our physical shop counter on Station Road for sanitized lipstick tester mirrors, barcode authenticity checks before paying, and 15-minute click-and-collect pickup.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="px-3 sm:px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-semibold text-[11.5px] sm:text-[12px] transition-all flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px]">calendar_today</span>
              <span>Reserve Pickup</span>
            </button>
            <Link
              href="/festival-ar"
              className="px-3 sm:px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-primary font-semibold text-[11.5px] sm:text-[12px] transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-secondary">view_in_ar</span>
              <span>AR Mirror</span>
            </Link>
          </div>
        </div>

        {/* Store Photos + Google Maps Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Physical Shop Gallery (Compact 1+2 Collage on Mobile & Desktop) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <div
              onClick={() => setSelectedImage(images[0])}
              className="col-span-2 relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer border border-outline-variant/40 shadow-xs bg-surface-container"
            >
              <img
                src={images[0].image}
                alt={images[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 text-primary font-bold text-[9.5px] sm:text-[10px]">
                {images[0].tag}
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="font-semibold text-[13.5px] sm:text-[15px]">{images[0].title}</h3>
                <p className="text-[10.5px] sm:text-[11px] text-white/80 line-clamp-1">{images[0].description}</p>
              </div>
            </div>

            {images.slice(1, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer border border-outline-variant/40 shadow-xs bg-surface-container"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 text-primary font-bold text-[8.5px] sm:text-[9px]">
                  {item.tag}
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <h4 className="font-semibold text-[11.5px] sm:text-[13px] leading-snug line-clamp-2">{item.title}</h4>
                  <p className="hidden sm:block text-[10px] text-white/80 line-clamp-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Google Maps, Actual Shop Photo & Counter Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-surface-container-lowest rounded-2xl p-3.5 sm:p-5 border border-outline-variant/40 shadow-xs gap-3.5 sm:gap-4">
            <div className="relative w-full h-[195px] sm:h-[235px] rounded-xl overflow-hidden border border-outline-variant/40 bg-surface-container">
              <iframe
                src="https://maps.google.com/maps?q=Station+Road+Market+Jaipur&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Riddhi Siddhi Cosmetics Store Google Maps Location"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-2.5 left-2.5 bg-surface/95 backdrop-blur-xs px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-outline-variant/40 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="text-[10px] font-bold text-primary">Counter Open (9AM–10PM)</span>
              </div>
            </div>

            {/* Actual Shop Photo Upload / Preview Slot */}
            {shopfrontPhoto ? (
              <div className="relative w-full h-[175px] sm:h-[190px] rounded-xl overflow-hidden border border-outline-variant/40 bg-surface-container group">
                <img
                  src={shopfrontPhoto}
                  alt="Actual Riddhi Siddhi Shopfront"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-surface/95 text-primary text-[10px] font-bold shadow-xs">
                  Actual Shopfront
                </span>
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                  <label className="px-2.5 py-1 rounded-full bg-surface/95 hover:bg-white text-primary text-[10px] font-semibold cursor-pointer shadow-xs transition-colors">
                    Change
                    <input type="file" accept="image/*" onChange={handleShopfrontUpload} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveShopfront}
                    className="w-6 h-6 rounded-full bg-black/60 hover:bg-rose-700 text-white flex items-center justify-center transition-colors"
                    title="Remove photo"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </div>
                <p className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-white">
                  Shop No. 14 Exterior View • Station Road Market
                </p>
              </div>
            ) : (
              <label className="w-full h-[175px] sm:h-[190px] rounded-xl border-2 border-dashed border-outline-variant/70 hover:border-primary-container bg-surface-container-low/70 hover:bg-surface-container-low transition-all cursor-pointer flex flex-col items-center justify-center text-center p-4 gap-2 group">
                <div className="w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant/50 flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">add_a_photo</span>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[13px] font-semibold text-primary">
                    {isUploadingPhoto ? "Uploading Shop Photo..." : "Add Actual Shopfront Photo"}
                  </p>
                  <p className="text-[11px] text-on-surface-variant max-w-xs">
                    Upload a real photo of your Station Road storefront so customers spot your counter easily.
                  </p>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold group-hover:bg-primary transition-colors">
                  Choose Shop Photo
                </span>
                <input type="file" accept="image/*" onChange={handleShopfrontUpload} className="hidden" />
              </label>
            )}

            <div className="space-y-2 text-[12px]">
              <h3 className="font-semibold text-[16px] text-primary">
                Shop No. 14, Main Market, Station Road
              </h3>
              <p className="text-on-surface-variant text-[12px] leading-relaxed">
                Opposite City Clock Tower • Inspect batch seal &amp; GST invoice directly at our cash counter before paying.
              </p>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 pt-1 md:pr-8">
                <a
                  href="https://maps.google.com/?q=Station+Road+Market+Jaipur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">directions</span>
                  <span>Google Maps Directions</span>
                </a>
                <a
                  href="tel:+919876543210"
                  className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-low hover:bg-surface-container text-primary text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">call</span>
                  <span>Call Counter</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <>
          <div onClick={() => setSelectedImage(null)} className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[90]" />
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-black">
                <img src={selectedImage.image} alt={selectedImage.title} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
              <div className="p-5 space-y-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase">
                  {selectedImage.tag}
                </span>
                <h3 className="font-semibold text-[18px] text-primary">{selectedImage.title}</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </>
      )}

      <PickupBookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
}
