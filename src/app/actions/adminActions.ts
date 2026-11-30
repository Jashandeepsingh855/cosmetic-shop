"use server";

import { cookies } from "next/headers";
import { insertProduct, updateProductStock, deleteProductById } from "@/db";
import { invalidateProductsCache } from "@/lib/cache";
import type { NewProduct } from "@/db/schema";

const ADMIN_COOKIE_NAME = "purevia_admin_session";
const DEFAULT_ADMIN_PASSWORD = "botanical2025";

export async function verifyAdminPassword(password: string): Promise<{ success: boolean; error?: string }> {
  const expectedPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  if (password === expectedPassword) {
    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return { success: true };
  }
  return { success: false, error: "Invalid admin password" };
}

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);
  return session?.value === "authenticated";
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function toggleProductStockAction(id: number, inStock: boolean) {
  const isAuthenticated = await checkAdminAuth();
  if (!isAuthenticated) throw new Error("Unauthorized");

  const success = await updateProductStock(id, inStock);
  await invalidateProductsCache();
  return { success };
}

export async function deleteProductAction(id: number) {
  const isAuthenticated = await checkAdminAuth();
  if (!isAuthenticated) throw new Error("Unauthorized");

  const success = await deleteProductById(id);
  await invalidateProductsCache();
  return { success };
}

export async function addProductAction(productData: NewProduct) {
  const isAuthenticated = await checkAdminAuth();
  if (!isAuthenticated) throw new Error("Unauthorized");

  const newProduct = await insertProduct(productData);
  await invalidateProductsCache();
  return { success: true, product: newProduct };
}
