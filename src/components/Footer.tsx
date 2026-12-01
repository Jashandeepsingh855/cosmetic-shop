"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-container text-on-primary mt-8 pb-16 md:pb-0">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-5 border-b border-white/10 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-editorial font-bold text-[13px] border border-secondary-fixed/30 shrink-0">
                RS
              </div>
              <div>
                <span className="text-[16px] font-semibold tracking-tight text-on-primary block leading-tight">
                  Riddhi Siddhi
                </span>
                <span className="text-[10px] font-semibold text-secondary-fixed uppercase tracking-wider block">
                  Cosmetics &amp; Beauty Store
                </span>
              </div>
            </div>
            <p className="text-[12px] text-outline-variant leading-relaxed max-w-xs">
              Genuine distributor-sealed skincare, haircare &amp; makeup at Station Road counter &amp; 10-min Blinkit delivery.
            </p>
          </div>

          {/* Store Address & Direct Order */}
          <div className="md:col-span-5 space-y-1.5 text-[12px] text-outline-variant">
            <span className="text-[12px] font-semibold text-on-primary tracking-wide block mb-1.5">
              Station Road Counter
            </span>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[15px] text-secondary-fixed shrink-0">location_on</span>
              <span>Shop No. 14, Main Market, Station Road • Opp. Clock Tower</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[15px] text-secondary-fixed shrink-0">schedule</span>
              <span>Open Daily: 9:00 AM – 10:00 PM</span>
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-1 text-on-primary hover:text-secondary-fixed transition-colors font-medium"
              >
                <span className="material-symbols-outlined text-[15px] text-secondary-fixed">call</span>
                <span>+91 98765 43210</span>
              </a>
              <span className="text-white/20">•</span>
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

          {/* Essential Store Links */}
          <div className="md:col-span-3 space-y-1.5">
            <span className="text-[12px] font-semibold text-on-primary tracking-wide block mb-1.5">
              Quick Links
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px] text-outline-variant">
              <Link href="/catalog" className="hover:text-on-primary transition-colors">
                Store Catalog
              </Link>
              <Link href="/festival-ar" className="hover:text-on-primary transition-colors text-secondary-fixed">
                AR Try-On
              </Link>
              <Link href="/product" className="hover:text-on-primary transition-colors">
                Shade Tester
              </Link>
              <Link href="/admin" className="hover:text-on-primary transition-colors">
                Counter Desk
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-outline-variant md:pr-44">
          <p>© 2026 Riddhi Siddhi Cosmetics &amp; Beauty Store.</p>
          <span>100% Sealed Stockist • Ready in 15m Counter Pickup</span>
        </div>
      </div>
    </footer>
  );
}
