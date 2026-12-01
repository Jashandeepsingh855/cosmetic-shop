import React from "react";
import { notFound } from "next/navigation";
import { getCachedProduct } from "@/lib/cache";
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

  return <ProductDetailClient product={product} />;
}
