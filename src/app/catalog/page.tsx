import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import CatalogClient from "@/components/CatalogClient";

export default async function CatalogPage() {
  const products = await getCachedProducts();

  return (
    <div className="w-full bg-surface py-8 md:py-12 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-8">
        {/* Editorial Catalog Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-secondary text-[12px] font-semibold uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span>Apothecary Collection</span>
          </div>
          <h1 className="font-headline-lg text-[32px] md:text-[44px] font-bold text-primary tracking-tight">
            Nectar of the Earth. Crafted for Cellular Radiance.
          </h1>
          <p className="text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
            Wild-harvested herbal potions, cold-pressed facial elixirs, and scalp therapies. Formulated without parabens, silicones, artificial fragrances, or cruelty.
          </p>
        </div>

        {/* Interactive Filter & Product Grid */}
        <CatalogClient initialProducts={products} />
      </div>
    </div>
  );
}
