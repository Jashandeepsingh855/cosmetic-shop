"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNewsletterMsg("Welcome to The Botanical Society! Use code BOTANICAL15 for 15% off.");
    setEmail("");
    setTimeout(() => setNewsletterMsg(""), 5000);
  };

  return (
    <footer className="w-full bg-surface-container-low mt-8 sm:mt-12 pt-8 pb-20 md:pb-8 border-t border-surface-container-high/60">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pb-6">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">spa</span>
              </div>
              <span className="text-[16px] text-primary font-bold tracking-tight">Purevia Botanicals</span>
            </div>
            <p className="text-[12px] text-on-surface-variant max-w-sm leading-relaxed">
              Cold-pressed Ayurvedic bio-actives and cellular botanicals, preserved in biophotonic miron glass.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[10px] text-on-surface font-medium">
              <span className="bg-surface-container px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-[13px]">bolt</span>
                <span>10-Min Blinkit</span>
              </span>
              <span className="bg-surface-container px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-secondary text-[13px]">verified</span>
                <span>ECOCERT Organic</span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation & Flagship */}
          <div className="space-y-2">
            <h3 className="text-[11px] text-secondary font-bold uppercase tracking-wider">Apothecary & Sanctuary</h3>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[12px] text-on-surface-variant">
              <Link href="/catalog" className="hover:text-primary transition-colors">Shop Catalog</Link>
              <Link href="/product" className="hover:text-primary transition-colors">Wild Rose Serum</Link>
              <Link href="/festival-ar" className="hover:text-primary transition-colors">Virtual AR Mirror</Link>
              <Link href="/admin" className="hover:text-primary transition-colors">Store Admin</Link>
            </div>
            <p className="text-[11px] text-on-surface-variant pt-1 leading-snug">
              <strong className="text-primary font-semibold">Jaipur Boutique:</strong> 42 Greenway Promenade, Civil Lines (10 AM – 9 PM)
            </p>
          </div>

          {/* Col 3: Newsletter & Concierge */}
          <div className="space-y-2">
            <h3 className="text-[11px] text-secondary font-bold uppercase tracking-wider">The Botanical Gazette</h3>
            <p className="text-[11px] text-on-surface-variant leading-snug">
              Get harvest notes &amp; 15% off with code <strong className="text-primary font-semibold">BOTANICAL15</strong>.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-1.5">
              <div className="flex items-center bg-surface-container-lowest rounded-full p-0.5 border border-surface-container-high/60 max-w-sm">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-3 py-1 bg-transparent text-[12px] text-on-surface placeholder:text-outline focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-3 py-1 rounded-full text-[11px] font-semibold hover:bg-primary-container transition-colors shrink-0 shadow-xs"
                >
                  Join
                </button>
              </div>
              {newsletterMsg && (
                <p className="text-[11px] text-emerald-800 font-medium">{newsletterMsg}</p>
              )}
            </form>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-4 border-t border-surface-container-high/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-on-surface-variant text-[11px] pb-4 md:pb-0 md:pr-28">
          <p>© 2025 Purevia Botanicals Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/catalog" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/catalog" className="hover:text-primary transition-colors">Terms of Ritual</Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-primary transition-colors text-primary font-semibold">Store Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
