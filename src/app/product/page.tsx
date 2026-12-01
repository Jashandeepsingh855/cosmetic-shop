import React from "react";
import { getSimilarProducts } from "@/lib/cache";
import ProductDetailClient from "@/components/ProductDetailClient";

export default async function ProductDetailPage() {
  const similarProducts = await getSimilarProducts(1, "Lipsticks", 4);
  return <ProductDetailClient similarProducts={similarProducts} />;
}
