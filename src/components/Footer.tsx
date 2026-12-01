"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-container text-on-primary mt-4 md:mt-8 pb-20 md:pb-0">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-5 border-b border-white/10 items-start">
          {/* Column 1: Brand Summary */}
          <div className="space-y-2.5">
            <div className="h-8 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-editorial font-bold text-[13px] border border-secondary-fixed/30 shrink-0">
                RS
              </div>
              <div className="leading-none">
                <span className="text-[15px] font-semibold tracking-tight text-on-primary block">
                  Riddhi Siddhi
                </span>
                <span className="text-[9px] font-semibold text-secondary-fixed uppercase tracking-wider block mt-0.5">
                  Cosmetics &amp; Beauty Store
                </span>
              </div>
            </div>
            <p className="text-[12px] text-outline-variant leading-relaxed max-w-[280px]">
              Distributor-sealed skincare, haircare &amp; makeup at Station Road counter and 10-min Blinkit delivery.
            </p>
          </div>

          {/* Column 2: Store Counter & Contact */}
          <div className="space-y-2.5">
            <div className="h-8 flex items-center">
              <span className="text-[13px] font-semibold text-on-primary tracking-wide">
                Station Road Counter
              </span>
            </div>
            <div className="space-y-1.5 text-[12px] text-outline-variant">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[15px] text-secondary-fixed shrink-0">location_on</span>
                <span>Shop No. 14, Main Market, Opp. Clock Tower</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[15px] text-secondary-fixed shrink-0">schedule</span>
                <span>Open Daily: 9:00 AM – 10:00 PM</span>
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-1.5 text-on-primary hover:text-secondary-fixed transition-colors font-medium"
                >
                  <span className="material-symbols-outlined text-[15px] text-secondary-fixed">call</span>
                  <span>+91 98765 43210</span>
                </a>
                <span className="text-white/25">•</span>
                <a
                  href="https://blinkit.com/s/?q=Riddhi%20Siddhi%20Cosmetics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-secondary-fixed hover:underline font-semibold"
                >
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  <span>Order on Blinkit</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Essential Links */}
          <div className="space-y-2.5">
            <div className="h-8 flex items-center">
              <span className="text-[13px] font-semibold text-on-primary tracking-wide">
                Quick Links
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[12px] text-outline-variant max-w-[240px]">
              <Link href="/" className="hover:text-on-primary transition-colors">
                Home
              </Link>
              <Link href="/catalog" className="hover:text-on-primary transition-colors">
                Store Catalog
              </Link>
              <Link href="/catalog?category=lipsticks" className="hover:text-on-primary transition-colors">
                Lipsticks
              </Link>
              <Link href="/festival-ar" className="hover:text-on-primary transition-colors text-secondary-fixed">
                AR Try-On
              </Link>
            </div>
          </div>
        </div>

        {/* Aligned Bottom Row */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 text-[11px] text-outline-variant items-center">
          <p>© 2026 Riddhi Siddhi Cosmetics &amp; Beauty Store.</p>
          <p>100% Sealed Stockist • 15m Counter Pickup</p>
        </div>
      </div>
    </footer>
  );
}
