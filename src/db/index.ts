import { neon, Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import type { Product, Booking, Order } from "./schema";

// Safe Fallback Sample Products (Used if DATABASE_URL is unset or offline)
// shortcut: reuses `dosha` column for physical store shelf code & `subcategory` for brand name to avoid DB schema migration
export const initialSampleProducts: Product[] = [
  {
    id: 1,
    slug: "maybelline-superstay-matte-ink-ruler",
    name: "Maybelline SuperStay Matte Ink Liquid Lipstick",
    category: "Lipsticks",
    subcategory: "Maybelline",
    price: 549,
    originalPrice: 699,
    volume: "Shade #80 Ruler • 5ml Longwear",
    description: "Up to 16HR intense saturation wear • No transfer • Food-proof smooth matte finish with precision arrow wand.",
    ingredients: "Dimethicone, Trimethylsiloxysilicate, Isododecane, High-Intensity Matte Pigments",
    benefits: "16-hour transferproof wear, sanitized tester available at Mirror Desk #1",
    image: "/images/riddhi-8c25fd1c1f.jpg",
    inStock: true,
    featured: true,
    rating: "4.8",
    reviewsCount: 1420,
    dosha: "Shelf A-2",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 2,
    slug: "loreal-total-repair-5-shampoo-650ml",
    name: "L'Oréal Paris Total Repair 5 Shampoo",
    category: "Haircare",
    subcategory: "L'Oréal",
    price: 449,
    originalPrice: 599,
    volume: "650ml Family Pack • Ceramide-Cement",
    description: "Combats the 5 signs of damaged hair: hair fall, dryness, roughness, dullness, and split ends with Pro-Keratin & Ceramide.",
    ingredients: "Pro-Keratin, Ceramide-Cement, Nourishing Cleansing Actives",
    benefits: "Strengthens hair fiber, reduces breakage, salon smooth shine",
    image: "/images/riddhi-1e6d12daa7.jpg",
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewsCount: 890,
    dosha: "Bay D-1",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 3,
    slug: "ponds-super-light-gel-100g",
    name: "Pond's Super Light Gel Oil-Free Moisturizer",
    category: "Creams",
    subcategory: "Ponds",
    price: 240,
    originalPrice: 299,
    volume: "100g Tub • Hyaluronic Acid + Vit E",
    description: "24-hour hydration lock oil-free water gel enriched with Hyaluronic Acid and Vitamin E for non-sticky everyday glow.",
    ingredients: "Hyaluronic Acid, Vitamin E, Glycerin, Aqua",
    benefits: "Instant weightless absorption, zero oiliness in humid weather",
    image: "/images/riddhi-bb67907513.jpg",
    inStock: true,
    featured: true,
    rating: "4.7",
    reviewsCount: 2110,
    dosha: "Shelf B-1",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 4,
    slug: "lakme-eyeconic-kajal-twin-pack",
    name: "Lakmé Eyeconic Deep Black Kajal",
    category: "Kajal",
    subcategory: "Lakmé",
    price: 280,
    originalPrice: 360,
    volume: "Twin Pack (2 x 0.35g) • 24hr Wear",
    description: "Dermatologically tested 24-hour smudge-proof and waterproof matte black kajal suitable for everyday eyes & lens wearers.",
    ingredients: "Mineral Black Pigments, soothing Castor Seed Oil, Vitamin E",
    benefits: "One-stroke deep matte pigment, waterproof, gentle for sensitive eyes",
    image: "/images/riddhi-41be0cd004.jpg",
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewsCount: 3650,
    dosha: "Shelf A-4",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 5,
    slug: "tresemme-keratin-smooth-conditioner-300ml",
    name: "TRESemmé Keratin Smooth Conditioner",
    category: "Haircare",
    subcategory: "Tresemmé",
    price: 295,
    originalPrice: 375,
    volume: "300ml Dispenser • Moroccan Argan Oil",
    description: "Lower-sulfate salon conditioning formula infused with Keratin & Moroccan Argan Oil for up to 72-hour frizz control.",
    ingredients: "Hydrolyzed Keratin, Moroccan Argan Oil, Smoothing Lipids",
    benefits: "Controls frizz, detangles effortlessly, salon softness at home",
    image: "/images/riddhi-4c573b689e.jpg",
    inStock: true,
    featured: true,
    rating: "4.7",
    reviewsCount: 940,
    dosha: "Bay D-3",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 6,
    slug: "nivea-soft-light-moisturizing-cream-200ml",
    name: "Nivea Soft Light Moisturizing Cream",
    category: "Creams",
    subcategory: "Nivea",
    price: 260,
    originalPrice: 330,
    volume: "200ml Jar • Jojoba Oil & Vitamin E",
    description: "Refreshing everyday moisturizing cream for face, hands, and body that absorbs quickly for soft, supple skin.",
    ingredients: "Jojoba Oil, Vitamin E, Glycerin",
    benefits: "Quick-absorbing non-greasy hydration for all skin types",
    image: "/images/riddhi-55f6df0c6a.jpg",
    inStock: true,
    featured: false,
    rating: "4.8",
    reviewsCount: 176,
    dosha: "Shelf B-2",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 7,
    slug: "sugar-smudge-me-not-liquid-lipstick",
    name: "Sugar Smudge Me Not Liquid Lipstick",
    category: "Lipsticks",
    subcategory: "Sugar",
    price: 399,
    originalPrice: 499,
    volume: "08 Wine Shade • Transferproof Matte",
    description: "Ultra-pigmented opaque liquid lip color that sets to a velvety matte finish and stays put without feathering.",
    ingredients: "Vitamin E, Mineral Wine Pigments, Matte Conditioning Esters",
    benefits: "One-coat bold pigment, coffee-proof & transferproof",
    image: "/images/riddhi-8bf2813e76.jpg",
    inStock: true,
    featured: false,
    rating: "4.6",
    reviewsCount: 68,
    dosha: "Shelf A-1",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
  {
    id: 8,
    slug: "garnier-color-naturals-dark-brown",
    name: "Garnier Color Naturals Creme",
    category: "Hair Colors",
    subcategory: "Garnier",
    price: 180,
    originalPrice: 215,
    volume: "Dark Brown Shade 3 • No Ammonia",
    description: "Nourishing permanent hair color creme enriched with Olive, Almond, and Avocado oils for 100% grey coverage and rich shine.",
    ingredients: "Olive Oil, Sweet Almond Oil, Avocado Oil",
    benefits: "No ammonia fragrance, 8 weeks of rich radiant color",
    image: "/images/riddhi-4df72ff27f.jpg",
    inStock: true,
    featured: false,
    rating: "4.7",
    reviewsCount: 112,
    dosha: "Rack C-2",
    concern: "Distributor Sealed",
    createdAt: new Date(),
  },
];

// Fallback in-memory state for development when DATABASE_URL is not set
let inMemoryProducts = [...initialSampleProducts];
let inMemoryBookings: Booking[] = [
  {
    id: 1,
    customerName: "Meera Singhania",
    phone: "+91 98290 12345",
    email: "meera.s@example.com",
    formulation: "Ayurvedic Skin Diagnostic Consultation",
    date: "2026-12-05",
    timeSlot: "11:00 AM – 12:00 PM",
    storeLocation: "Greenway Sanctuary Store, Jaipur",
    notes: "Dry skin concern in winter",
    status: "Confirmed",
    createdAt: new Date(),
  }
];
let inMemoryOrders: Order[] = [
  {
    id: 1,
    orderNumber: "PB-8942",
    customerName: "Aarav K.",
    items: JSON.stringify([{ name: "Wild Rose Radiance Serum", quantity: 1, price: 849 }]),
    total: 849,
    fulfillmentMode: "Blinkit 10m",
    status: "Packing",
    createdAt: new Date(),
  },
  {
    id: 2,
    orderNumber: "PB-8941",
    customerName: "Meera Singhania",
    items: JSON.stringify([{ name: "The Sovereign Festive Hamper", quantity: 1, price: 2499 }]),
    total: 2499,
    fulfillmentMode: "In-Store Pickup (BOPIS)",
    status: "Ready on Counter",
    createdAt: new Date(),
  }
];

// Initialize Drizzle ORM client with Neon
const databaseUrl = process.env.DATABASE_URL;

let dbInstance: ReturnType<typeof drizzle> | null = null;
if (databaseUrl && databaseUrl.trim().length > 0) {
  try {
    const sql = neon(databaseUrl);
    dbInstance = drizzle(sql, { schema });
  } catch (err) {
    console.warn("Neon DB connection failed, using in-memory fallback:", err);
  }
}

export const db = dbInstance;
export { schema };

// --- Data Access Helpers with Safe Fallback ---
export async function getAllProducts(): Promise<Product[]> {
  if (db) {
    try {
      const res = await db.select().from(schema.products);
      if (res && res.length > 0) return res;
    } catch (err) {
      console.warn("Error fetching products from DB, using fallback:", err);
    }
  }
  return inMemoryProducts;
}

export async function getProductBySlugOrId(identifier: string): Promise<Product | null> {
  const productsList = await getAllProducts();
  const idNum = Number(identifier);
  const found = productsList.find((p) => p.slug === identifier || (!isNaN(idNum) && p.id === idNum));
  return found || null;
}

export async function insertProduct(productData: schema.NewProduct): Promise<Product> {
  if (db) {
    try {
      const inserted = await db.insert(schema.products).values(productData).returning();
      if (inserted && inserted[0]) return inserted[0];
    } catch (err) {
      console.warn("Failed to insert into Neon DB, updating in-memory:", err);
    }
  }
  const newProduct: Product = {
    id: inMemoryProducts.length > 0 ? Math.max(...inMemoryProducts.map((p) => p.id)) + 1 : 1,
    slug: productData.slug || `product-${Date.now()}`,
    name: productData.name,
    category: productData.category || "Skincare",
    subcategory: productData.subcategory || "Face Nectars & Elixirs",
    price: productData.price,
    originalPrice: productData.originalPrice || null,
    volume: productData.volume || "30ml Full Size",
    description: productData.description,
    ingredients: productData.ingredients || "Botanical Formulation",
    benefits: productData.benefits || "Cellular radiance",
    image: productData.image,
    inStock: productData.inStock ?? true,
    featured: productData.featured ?? false,
    rating: productData.rating || "5.0",
    reviewsCount: productData.reviewsCount || 1,
    dosha: productData.dosha || "Tridoshic",
    concern: productData.concern || "Radiance",
    createdAt: new Date(),
  };
  inMemoryProducts.unshift(newProduct);
  return newProduct;
}

export async function updateProductStock(id: number, inStock: boolean): Promise<boolean> {
  if (db) {
    try {
      await db.update(schema.products).set({ inStock }).where(require("drizzle-orm").eq(schema.products.id, id));
      return true;
    } catch (err) {
      console.warn("Error updating product stock in DB, using fallback:", err);
    }
  }
  const item = inMemoryProducts.find((p) => p.id === id);
  if (item) {
    item.inStock = inStock;
    return true;
  }
  return false;
}

export async function deleteProductById(id: number): Promise<boolean> {
  if (db) {
    try {
      await db.delete(schema.products).where(require("drizzle-orm").eq(schema.products.id, id));
      return true;
    } catch (err) {
      console.warn("Error deleting product from DB, using fallback:", err);
    }
  }
  inMemoryProducts = inMemoryProducts.filter((p) => p.id !== id);
  return true;
}

export async function insertBooking(bookingData: schema.NewBooking): Promise<Booking> {
  if (db) {
    try {
      const inserted = await db.insert(schema.bookings).values(bookingData).returning();
      if (inserted && inserted[0]) return inserted[0];
    } catch (err) {
      console.warn("Error inserting booking into DB, using fallback:", err);
    }
  }
  const newBooking: Booking = {
    id: inMemoryBookings.length + 1,
    customerName: bookingData.customerName,
    phone: bookingData.phone,
    email: bookingData.email || null,
    formulation: bookingData.formulation || "Ayurvedic Skin Diagnostic Consultation",
    date: bookingData.date,
    timeSlot: bookingData.timeSlot || "11:00 AM – 12:00 PM",
    storeLocation: bookingData.storeLocation || "Greenway Sanctuary Store, Jaipur",
    notes: bookingData.notes || null,
    status: bookingData.status || "Confirmed",
    createdAt: new Date(),
  };
  inMemoryBookings.unshift(newBooking);
  return newBooking;
}

export async function getAllBookings(): Promise<Booking[]> {
  if (db) {
    try {
      const res = await db.select().from(schema.bookings);
      if (res && res.length > 0) return res;
    } catch (err) {
      console.warn("Error fetching bookings from DB:", err);
    }
  }
  return inMemoryBookings;
}

export async function getAllOrders(): Promise<Order[]> {
  if (db) {
    try {
      const res = await db.select().from(schema.orders);
      if (res && res.length > 0) return res;
    } catch (err) {
      console.warn("Error fetching orders from DB:", err);
    }
  }
  return inMemoryOrders;
}
