"use client";

import React, { useState, useEffect } from "react";
import imageCompression from "browser-image-compression";
import {
  initialSocialReels,
  loadSocialReels,
  saveSocialReels,
  type StoreMediaItem,
} from "@/data/socialReels";

function isVideoSrc(url: string) {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url) || url.startsWith("data:video/");
}

export default function InstagramReelsSection() {
  const [items, setItems] = useState<StoreMediaItem[]>(initialSocialReels);
  const [activeItem, setActiveItem] = useState<StoreMediaItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Add Reel/Photo form state
  const [kind, setKind] = useState<"reel" | "photo">("reel");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [mediaPreview, setMediaPreview] = useState("/images/riddhi-f13e5a8593.jpg");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setItems(loadSocialReels());
    const sync = () => setItems(loadSocialReels());
    window.addEventListener("riddhi-reels-updated", sync);
    return () => window.removeEventListener("riddhi-reels-updated", sync);
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      if (file.type.startsWith("video/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setKind("reel");
          setMediaPreview(reader.result as string);
          setIsProcessing(false);
        };
        reader.readAsDataURL(file);
        return;
      }

      const compressed = await imageCompression(file, {
        maxSizeMB: 0.35,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      });
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaPreview(reader.result as string);
        setIsProcessing(false);
      };
      reader.readAsDataURL(compressed);
    } catch {
      setIsProcessing(false);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: StoreMediaItem = {
      id: `media-${Date.now()}`,
      title: title.trim(),
      caption: caption.trim() || "Live from Riddhi Siddhi Cosmetics Store, Station Road.",
      kind,
      mediaUrl: mediaPreview,
      thumbnailUrl: mediaPreview,
      instagramUrl: instagramUrl.trim() || "https://instagram.com",
      tag: kind === "reel" ? "Store Reel" : "Store Photo",
    };

    const updated = [newItem, ...items];
    setItems(updated);
    saveSocialReels(updated);
    setIsAddOpen(false);
    setTitle("");
    setCaption("");
    setInstagramUrl("");
  };

  const handleDelete = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    const next = updated.length > 0 ? updated : initialSocialReels;
    setItems(next);
    saveSocialReels(next);
    setActiveItem(null);
  };

  return (
    <section className="w-full bg-surface-container-low py-10 sm:py-14 border-b border-outline-variant/30" id="instagram-reels">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 space-y-7">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[15px]">movie</span>
              <span>Social Feed · @riddhisiddhistore</span>
            </div>
            <h2 className="font-headline-md text-[26px] sm:text-[32px] font-medium text-primary tracking-tight leading-tight">
              Store Reels &amp; Counter Moments
            </h2>
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant max-w-2xl">
              Real swatches, newly arrived distributor stock, and 15-minute counter pickups straight from our shop floor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[12px] font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">add_a_photo</span>
              <span>Add Store Reel / Photo</span>
            </button>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-primary text-[12px] font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Follow on Instagram</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>
        </div>

        {/* 4-Column Vertical Reel & Photo Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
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

                {/* Top Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary text-[10px] font-bold flex items-center gap-1 shadow-xs">
                  <span className="material-symbols-outlined text-[13px] text-secondary">
                    {item.kind === "reel" ? "movie" : "photo_camera"}
                  </span>
                  <span>{item.tag}</span>
                </div>

                {/* Play Overlay for Reels */}
                {item.kind === "reel" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-11 h-11 rounded-full bg-surface/90 backdrop-blur-xs text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        play_arrow
                      </span>
                    </div>
                  </div>
                )}

                {/* Bottom Caption */}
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
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase">
                    {activeItem.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(activeItem.id)}
                    className="text-[11px] text-error hover:underline font-semibold flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[14px]">delete</span>
                    <span>Remove</span>
                  </button>
                </div>
                <div>
                  <h3 className="font-semibold text-[17px] text-primary">{activeItem.title}</h3>
                  <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">{activeItem.caption}</p>
                </div>
                {activeItem.instagramUrl && (
                  <a
                    href={activeItem.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>View on Instagram</span>
                    <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Owner Add Store Reel / Photo Modal */}
      {isAddOpen && (
        <>
          <div onClick={() => setIsAddOpen(false)} className="fixed inset-0 bg-[#1a1c1b]/55 backdrop-blur-xs z-[95]" />
          <div className="fixed inset-0 z-[105] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/50 overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-5 bg-surface border-b border-outline-variant/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">add_a_photo</span>
                  <h3 className="font-semibold text-[16px] text-primary">Add Store Reel or Photo</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="p-5 space-y-3.5 overflow-y-auto">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setKind("reel")}
                    className={`flex-1 py-2 rounded-full text-[12px] font-semibold transition-all ${
                      kind === "reel" ? "bg-primary-container text-on-primary" : "bg-surface-container-low text-on-surface"
                    }`}
                  >
                    Instagram Reel / Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setKind("photo")}
                    className={`flex-1 py-2 rounded-full text-[12px] font-semibold transition-all ${
                      kind === "photo" ? "bg-primary-container text-on-primary" : "bg-surface-container-low text-on-surface"
                    }`}
                  >
                    Store Photo
                  </button>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-2">
                  <label className="block text-[11px] font-semibold text-primary">
                    Upload Store Image / Short Video Reel
                  </label>
                  <div className="flex items-center gap-3">
                    {isVideoSrc(mediaPreview) ? (
                      <video src={mediaPreview} className="w-14 h-16 rounded-lg object-cover bg-black shrink-0" muted />
                    ) : (
                      <img src={mediaPreview} alt="Preview" className="w-14 h-16 rounded-lg object-cover shrink-0" />
                    )}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="text-[11px] text-on-surface file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-primary-container file:text-on-primary"
                    />
                  </div>
                  {isProcessing && <p className="text-[10px] text-secondary font-semibold">Processing media...</p>}
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. New Maybelline Shades Unboxed"
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-outline-variant/50 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Caption</label>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Short caption from your counter..."
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-outline-variant/50 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">
                    Instagram Reel / Video Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    placeholder="https://instagram.com/reel/..."
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-outline-variant/50 focus:outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-2.5 px-5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-[12px] font-semibold shadow-xs transition-colors"
                >
                  Publish to Homepage Gallery
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
