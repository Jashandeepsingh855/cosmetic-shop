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
    <footer className="w-full bg-surface-container-low mt-16 pt-16 pb-28 md:pb-12 shadow-[0_-1px_12px_rgba(0,0,0,0.02)]">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-12">
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-space-md">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-primary text-[28px]">eco</span>
              <span className="font-headline-sm text-headline-sm text-primary font-bold">Purevia Botanicals</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Handcrafted botanical formulations uniting ancient Vedic cellular wisdom with modern clinical dermatology. Ethically sourced, cold-pressed, and consciously preserved in biophotonic miron glass.
            </p>
            <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
              <div className="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
                <span className="material-symbols-outlined text-primary text-[17px]">bolt</span>
                <span className="font-label-sm text-[11px] text-on-surface font-semibold">Instant 10-Min Delivery via Blinkit</span>
              </div>
              <div className="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
                <span className="material-symbols-outlined text-secondary text-[17px]">verified</span>
                <span className="font-label-sm text-[11px] text-on-surface font-semibold">ECOCERT Organic</span>
              </div>
            </div>
          </div>

          {/* Col 2: Formulations */}
          <div>
            <h3 className="font-headline-sm text-[18px] text-primary mb-space-md font-semibold">Botanical Care</h3>
            <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Face Nectars & Elixirs</Link></li>
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Hair Densifying Tonics</Link></li>
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Ayurvedic Body Butters</Link></li>
              <li><Link href="/festival-ar" className="hover:text-primary transition-colors">Festive Gift Hampers</Link></li>
              <li><Link href="/festival-ar" className="hover:text-primary transition-colors">Live AR Color Match</Link></li>
            </ul>
          </div>

          {/* Col 3: Flagship Boutique */}
          <div>
            <h3 className="font-headline-sm text-[18px] text-primary mb-space-md font-semibold">Flagship Boutique</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-xs">
              <strong>Greenway Sanctuary Store</strong><br />
              42 Greenway Promenade, Civil Lines<br />
              Jaipur, RJ 302006
            </p>
            <p className="font-label-sm text-[11px] text-secondary font-semibold uppercase tracking-wider mb-space-sm">
              Hours: 10:00 AM – 9:00 PM Daily
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              concierge@pureviabotanicals.com<br />
              +91 (0141) 287-4900
            </p>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-space-md">
            <h3 className="font-headline-sm text-[18px] text-primary font-semibold">The Botanical Gazette</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Receive seasonal harvest notes, Ayurvedic rituals, and private salon invites with 15% off your first ritual.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-space-xs">
              <div className="flex items-center bg-surface-container-lowest rounded-full p-1 shadow-[0_2px_8px_rgba(49,78,53,0.04)] border border-surface-container-high/60">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-2 bg-transparent font-body-sm text-[13px] text-on-surface placeholder:text-outline focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-4 py-2 rounded-full font-label-sm text-[11px] tracking-wider uppercase hover:bg-primary-container transition-colors shrink-0 font-semibold"
                >
                  Join
                </button>
              </div>
              {newsletterMsg && (
                <p className="text-[12px] text-emerald-800 font-semibold mt-1.5">{newsletterMsg}</p>
              )}
            </form>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-8 mt-4 border-t border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
          <p>© 2025 Purevia Botanicals Pvt. Ltd. All rights reserved. ECOCERT & Cruelty-Free Certified.</p>
          <div className="flex items-center gap-space-lg font-label-sm text-[12px] uppercase tracking-wider">
            <Link href="/catalog" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/catalog" className="hover:text-primary transition-colors">Terms of Ritual</Link>
            <Link href="/admin" className="hover:text-primary transition-colors text-primary font-bold">Store Admin Console</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
