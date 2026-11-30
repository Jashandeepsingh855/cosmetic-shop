import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import CatalogClient from "@/components/CatalogClient";

export default async function CatalogPage() {
  const products = await getCachedProducts();

  return (
    <div className="w-full bg-surface py-8 md:py-12 min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Editorial Catalog Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-secondary text-[12px] font-medium uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span>Apothecary Collection</span>
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[38px] font-medium text-primary tracking-tight">
            Nectar of the Earth. Crafted for Cellular Radiance.
          </h1>
          <p className="text-[14px] sm:text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
            Wild-harvested herbal potions, cold-pressed facial elixirs, and scalp therapies. Formulated without parabens, silicones, artificial fragrances, or cruelty.
          </p>
        </div>

        {/* Interactive Filter & Product Grid */}
        <CatalogClient initialProducts={products} />
      </div>
    </div>
  );
}
