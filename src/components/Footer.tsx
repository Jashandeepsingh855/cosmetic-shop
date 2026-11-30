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
    <footer className="w-full bg-surface-container-low mt-16 pt-14 pb-24 md:pb-12 border-t border-surface-container-high/60">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12">
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[24px]">eco</span>
              <span className="text-[18px] text-primary font-semibold">Purevia Botanicals</span>
            </div>
            <p className="text-[13px] text-on-surface-variant max-w-sm leading-relaxed">
              Handcrafted botanical formulations uniting ancient Vedic cellular wisdom with modern clinical dermatology. Ethically sourced, cold-pressed, and consciously preserved in biophotonic miron glass.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-on-surface font-medium">
              <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-primary text-[15px]">bolt</span>
                <span>10-Min Delivery via Blinkit</span>
              </div>
              <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-secondary text-[15px]">verified</span>
                <span>ECOCERT Organic</span>
              </div>
            </div>
          </div>

          {/* Col 2: Formulations */}
          <div className="space-y-3">
            <h3 className="text-[14px] text-primary font-semibold uppercase tracking-wider">Botanical Care</h3>
            <ul className="space-y-2 text-[13px] text-on-surface-variant">
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Face Nectars & Elixirs</Link></li>
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Hair Densifying Tonics</Link></li>
              <li><Link href="/catalog" className="hover:text-primary transition-colors">Ayurvedic Body Butters</Link></li>
              <li><Link href="/festival-ar" className="hover:text-primary transition-colors">Festive Gift Hampers</Link></li>
              <li><Link href="/festival-ar" className="hover:text-primary transition-colors">Live AR Color Match</Link></li>
            </ul>
          </div>

          {/* Col 3: Flagship Boutique */}
          <div className="space-y-3">
            <h3 className="text-[14px] text-primary font-semibold uppercase tracking-wider">Flagship Boutique</h3>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              <strong className="text-primary font-medium">Greenway Sanctuary Store</strong><br />
              42 Greenway Promenade, Civil Lines<br />
              Jaipur, RJ 302006
            </p>
            <p className="text-[11px] text-secondary font-medium">
              Open Daily 10:00 AM – 9:00 PM
            </p>
            <p className="text-[12px] text-on-surface-variant">
              concierge@pureviabotanicals.com<br />
              +91 (0141) 287-4900
            </p>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h3 className="text-[14px] text-primary font-semibold uppercase tracking-wider">The Botanical Gazette</h3>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Receive seasonal harvest notes, Ayurvedic rituals, and private salon invites with 15% off your first ritual.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center bg-surface-container-lowest rounded-full p-1 border border-surface-container-high/60">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-3 py-1.5 bg-transparent text-[13px] text-on-surface placeholder:text-outline focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-3.5 py-1.5 rounded-full text-[11px] font-semibold hover:bg-primary-container transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
              {newsletterMsg && (
                <p className="text-[12px] text-emerald-800 font-medium mt-1">{newsletterMsg}</p>
              )}
            </form>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-6 border-t border-surface-container-high/60 flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant text-[12px]">
          <p>© 2025 Purevia Botanicals Pvt. Ltd. All rights reserved. ECOCERT & Cruelty-Free Certified.</p>
          <div className="flex items-center gap-4 text-[12px]">
            <Link href="/catalog" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/catalog" className="hover:text-primary transition-colors">Terms of Ritual</Link>
            <Link href="/admin" className="hover:text-primary transition-colors text-primary font-medium">Store Admin Console</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
