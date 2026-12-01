import { unstable_cache } from "next/cache";
import { revalidateTag } from "next/cache";
import { getAllProducts, getProductBySlugOrId } from "@/db";
import type { Product } from "@/db/schema";

export const getCachedProducts = unstable_cache(
  async (): Promise<Product[]> => {
    return await getAllProducts();
  },
  ["all-products-cache-riddhi-v2"],
  {
    revalidate: 3600, // 1 hour background revalidation
    tags: ["products"],
  }
);

export const getCachedProduct = unstable_cache(
  async (slugOrId: string): Promise<Product | null> => {
    return await getProductBySlugOrId(slugOrId);
  },
  ["single-product-cache-riddhi-v2"],
  {
    revalidate: 3600,
    tags: ["products"],
  }
);

export async function getSimilarProducts(
  currentId: number | null,
  category: string,
  limit = 4
): Promise<Product[]> {
  const all = await getCachedProducts();
  const others = all.filter((p) => p.id !== currentId);
  const sameCategory = others.filter((p) => p.category === category);
  const fallback = others.filter((p) => p.category !== category);
  return [...sameCategory, ...fallback].slice(0, limit);
}

export async function invalidateProductsCache() {
  try {
    revalidateTag("products");
  } catch (err) {
    console.warn("revalidateTag called outside server action or request context:", err);
  }
}
