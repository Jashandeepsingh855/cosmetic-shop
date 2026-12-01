"use client";

import React, { useState, useEffect } from "react";
import {
  initialSocialReels,
  loadSocialReels,
  type StoreMediaItem,
} from "@/data/socialReels";

function isVideoSrc(url: string) {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url) || url.startsWith("data:video/");
}

export default function InstagramReelsSection() {
  const [items, setItems] = useState<StoreMediaItem[]>(initialSocialReels);
  const [activeItem, setActiveItem] = useState<StoreMediaItem | null>(null);

  useEffect(() => {
    setItems(loadSocialReels());
    const sync = () => setItems(loadSocialReels());
    window.addEventListener("riddhi-reels-updated", sync);
    return () => window.removeEventListener("riddhi-reels-updated", sync);
  }, []);

  return (
    <section className="w-full bg-surface-container-low py-7 sm:py-14 border-b border-outline-variant/30" id="instagram-reels">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 space-y-5 sm:space-y-7">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px] sm:text-[15px]">movie</span>
              <span>Social Feed · @riddhisiddhistore</span>
            </div>
            <h2 className="font-headline-md text-[22px] sm:text-[32px] font-medium text-primary tracking-tight leading-tight">
              Store Reels &amp; Counter Moments
            </h2>
            <p className="text-[12.5px] sm:text-[14px] text-on-surface-variant max-w-2xl">
              Real swatches, newly arrived distributor stock, and 15-minute counter pickups straight from our shop floor.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[11.5px] sm:text-[12px] font-semibold transition-colors inline-flex items-center gap-1.5 shadow-xs self-start md:self-auto shrink-0"
          >
            <span>View on Instagram</span>
            <span className="material-symbols-outlined text-[15px]">open_in_new</span>
          </a>
        </div>

        {/* 4-Column Vertical Reel & Photo Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {items.slice(0, 4).map((item) => {
            const isVideo = isVideoSrc(item.mediaUrl);
            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/35 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {isVideo ? (
                  <video
                    src={item.mediaUrl}
                    muted
                    playsInline
                    loop
                    autoPlay
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#002218]/90 via-black/15 to-transparent" />

                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary text-[10px] font-bold flex items-center gap-1 shadow-xs">
                  <span className="material-symbols-outlined text-[13px] text-secondary">
                    {item.kind === "reel" ? "movie" : "photo_camera"}
                  </span>
                  <span>{item.tag}</span>
                </div>

                {item.kind === "reel" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-11 h-11 rounded-full bg-surface/90 backdrop-blur-xs text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        play_arrow
                      </span>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white space-y-0.5">
                  <h3 className="text-[13px] sm:text-[14px] font-semibold leading-snug line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-2 leading-snug">
                    {item.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer Modal */}
      {activeItem && (
        <>
          <div onClick={() => setActiveItem(null)} className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[90]" />
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/50 overflow-hidden">
              <div className="relative aspect-[4/5] max-h-[60vh] w-full bg-black flex items-center justify-center">
                {isVideoSrc(activeItem.mediaUrl) ? (
                  <video src={activeItem.mediaUrl} controls autoPlay playsInline className="w-full h-full object-contain" />
                ) : (
                  <img src={activeItem.mediaUrl} alt={activeItem.title} className="w-full h-full object-cover" />
                )}
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white hover:bg-black flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
              <div className="p-5 space-y-3">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase inline-block">
                  {activeItem.tag}
                </span>
                <div>
                  <h3 className="font-semibold text-[17px] text-primary">{activeItem.title}</h3>
                  <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">{activeItem.caption}</p>
                </div>
                <a
                  href={activeItem.instagramUrl || "https://instagram.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View on Instagram</span>
                  <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
