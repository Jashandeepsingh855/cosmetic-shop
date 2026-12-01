import React, { Suspense } from "react";
import { getCachedProducts } from "@/lib/cache";
import CatalogClient from "@/components/CatalogClient";

export default async function CatalogPage() {
  const products = await getCachedProducts();

  return (
    <div className="w-full bg-surface py-4 sm:py-6 md:py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 space-y-4 sm:space-y-6">
        {/* Top Category Hero Banner & Live Counter Status (Stitch Design) */}
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between pb-3.5 sm:pb-4 gap-3 sm:gap-4 border-b border-outline-variant/30">
          <div className="flex flex-col max-w-2xl">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-[10.5px] sm:text-[11px] font-semibold text-secondary tracking-widest uppercase">
                Verified Counter Stock
              </span>
            </div>
            <h1 className="font-headline-lg text-[25px] sm:text-[38px] text-primary tracking-tight leading-tight">
              Everyday Cosmetics Catalog
            </h1>
            <p className="text-[12.5px] sm:text-[14px] text-on-surface-variant mt-1 leading-relaxed">
              Browse 100% genuine daily cosmetics, haircare, and skincare verified by our local store counter.
            </p>
          </div>

          {/* Live Store Counter Tag */}
          <div className="flex items-center gap-2 bg-surface-container-low px-3 sm:px-4 py-1.5 sm:py-2 rounded-full self-start md:self-auto shadow-xs border border-outline-variant/30 shrink-0">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-700"></span>
            </span>
            <span className="text-[11px] sm:text-[12px] font-semibold text-primary">
              In Stock at Counter (9 AM – 10 PM)
            </span>
            <span className="text-outline-variant hidden sm:inline">•</span>
            <span className="text-[11px] font-medium text-secondary hidden sm:inline">Station Road Main Counter</span>
          </div>
        </div>

        {/* Interactive Filter & Product Grid */}
        <Suspense fallback={<div className="py-12 text-center text-outline text-sm">Loading catalog...</div>}>
          <CatalogClient initialProducts={products} />
        </Suspense>
      </div>
    </div>
  );
}
