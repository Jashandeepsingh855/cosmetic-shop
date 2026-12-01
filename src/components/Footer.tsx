"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-container text-on-primary mt-12 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-10 sm:pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          {/* Brand Column */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-editorial font-bold text-[15px] border border-secondary-fixed/30 shrink-0">
                RS
              </div>
              <div className="flex flex-col">
                <span className="text-[18px] font-semibold tracking-tight text-on-primary">Riddhi Siddhi</span>
                <span className="text-[10px] font-semibold text-secondary-fixed -mt-0.5 uppercase tracking-wider">
                  Cosmetics &amp; Beauty Store
                </span>
              </div>
            </div>
            <p className="text-[12px] text-outline-variant leading-relaxed">
              Your trusted neighborhood cosmetics destination providing 100% verified authentic sealed skincare, haircare, and everyday beauty brands at guaranteed competitive rates.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-secondary-fixed">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Licensed Official Retailer</span>
            </div>
          </div>

          {/* Store Counter & Visits */}
          <div className="flex flex-col gap-3">
            <span className="text-[14px] font-semibold text-on-primary tracking-wide">Store Counter &amp; Visits</span>
            <div className="flex flex-col gap-2 text-[12px] text-outline-variant">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[16px] text-secondary-fixed shrink-0 mt-0.5">location_on</span>
                <span>Shop No. 14, Main Market, Station Road, Opp. City Clock Tower</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-secondary-fixed shrink-0">schedule</span>
                <span>Working Hours: 9:00 AM – 10:00 PM (All 7 Days)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-secondary-fixed shrink-0">call</span>
                <span>+91 98765 43210 / WhatsApp Orders</span>
              </div>
            </div>
          </div>

          {/* Quick Catalog */}
          <div className="flex flex-col gap-3">
            <span className="text-[14px] font-semibold text-on-primary tracking-wide">Quick Catalog</span>
            <div className="flex flex-col gap-1 text-[12px] font-medium text-outline-variant">
              <Link href="/catalog?category=creams" className="hover:text-on-primary transition-colors py-0.5">
                Hydrating Face Creams
              </Link>
              <Link href="/catalog?category=haircare" className="hover:text-on-primary transition-colors py-0.5">
                Shampoos &amp; Hair Oils
              </Link>
              <Link href="/catalog?category=lipsticks" className="hover:text-on-primary transition-colors py-0.5">
                Matte &amp; Glossy Lip Shades
              </Link>
              <Link href="/festival-ar" className="hover:text-on-primary transition-colors py-0.5 text-secondary-fixed">
                Live AR Shade Try-On
              </Link>
              <Link href="/product" className="hover:text-on-primary transition-colors py-0.5">
                Shade Tester &amp; Swatches
              </Link>
              <Link href="/admin" className="hover:text-on-primary transition-colors py-0.5">
                Shopkeeper Counter Desk
              </Link>
            </div>
          </div>

          {/* Local Trust Promises */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[14px] font-semibold text-on-primary tracking-wide">Local Trust Promises</span>
            <div className="flex flex-col gap-2">
              <div className="p-2.5 rounded-lg bg-primary/50 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">verified</span>
                <div>
                  <p className="text-[12px] font-semibold text-on-primary">100% Original Sealed</p>
                  <p className="text-[10px] text-outline-variant">Direct from brand distributors</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-primary/50 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">electric_bolt</span>
                <div>
                  <p className="text-[12px] font-semibold text-on-primary">15-Min Counter Pickup &amp; Blinkit</p>
                  <p className="text-[10px] text-outline-variant">Packed ready before you arrive</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-primary/50 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">payments</span>
                <div>
                  <p className="text-[12px] font-semibold text-on-primary">Best Neighborhood Rates</p>
                  <p className="text-[10px] text-outline-variant">Special daily counter discounts</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-outline-variant md:pr-44">
          <p>© 2026 Riddhi Siddhi Cosmetics &amp; Beauty Store. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/catalog" className="hover:text-on-primary transition-colors">Store Catalog</Link>
            <Link href="/festival-ar" className="hover:text-on-primary transition-colors">AR Mirror</Link>
            <Link href="/admin" className="hover:text-on-primary transition-colors">Shopkeeper Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
