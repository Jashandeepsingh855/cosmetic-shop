import React from "react";
import { notFound } from "next/navigation";
import { getCachedProduct, getSimilarProducts } from "@/lib/cache";
import ProductDetailClient from "@/components/ProductDetailClient";

export default async function DynamicProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getCachedProduct(id);

  if (!product) {
    notFound();
  }

  const similarProducts = await getSimilarProducts(product.id, product.category, 4);

  return <ProductDetailClient key={product.id} product={product} similarProducts={similarProducts} />;
}
