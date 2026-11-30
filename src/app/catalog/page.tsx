import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import CatalogClient from "@/components/CatalogClient";

export default async function CatalogPage() {
  const products = await getCachedProducts();

  return (
    <div className="w-full bg-surface py-4 md:py-6 min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-5">
        {/* Editorial Catalog Header (Compact & Crisp) */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-secondary text-[11px] font-semibold uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-primary font-bold">Apothecary Collection</span>
          </div>
          <h1 className="text-[24px] sm:text-[30px] font-bold text-primary tracking-tight">
            Nectar of the Earth. Crafted for Cellular Radiance.
          </h1>
          <p className="text-[13px] text-on-surface-variant max-w-2xl leading-relaxed">
            Wild-harvested herbal potions, cold-pressed facial elixirs, and scalp therapies. Formulated without parabens, silicones, artificial fragrances, or cruelty.
          </p>
        </div>

        {/* Interactive Filter & Product Grid */}
        <CatalogClient initialProducts={products} />
      </div>
    </div>
  );
}
