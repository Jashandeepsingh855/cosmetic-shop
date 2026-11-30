import { neon, Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import type { Product, Booking, Order } from "./schema";

// Safe Fallback Sample Products (Used if DATABASE_URL is unset or offline)
export const initialSampleProducts: Product[] = [
  {
    id: 1,
    slug: "wild-rose-radiance-serum-30ml",
    name: "Wild Rose & Niacinamide Botanical Radiance Serum",
    category: "Skincare",
    subcategory: "Face Nectars & Elixirs",
    price: 849,
    originalPrice: 1099,
    volume: "30ml Glass Pipette",
    description: "Cold-pressed Rosa Damascena hydrosol united with 5% pure clinical Niacinamide and wild licorice root for cellular luminosity and barrier fortification.",
    ingredients: "Organic Wild Rose Hydrosol, Niacinamide (Vitamin B3) 5%, Licorice Root Extract, Botanical Saffron, Multi-Weight Hyaluronic Acid",
    benefits: "96% Cellular Hydration in 14 days, 91% Pigmentation fading, Calms active erythema",
    image: "/images/botanical-82f3b6e4e3.jpg",
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewsCount: 142,
    dosha: "Tridoshic",
    concern: "Cellular Radiance",
    createdAt: new Date(),
  },
  {
    id: 2,
    slug: "kumkumadi-24k-royal-elixir",
    name: "Kumkumadi 24K Royal Ayurvedic Elixir",
    category: "Skincare",
    subcategory: "Face Nectars & Elixirs",
    price: 1850,
    originalPrice: 2200,
    volume: "30ml Biophotonic Dropper",
    description: "Authentic 26-herb Classical Taila formulation enriched with Kashmiri Mogra Saffron stigmas and 24K edible gold micro-bhasma.",
    ingredients: "Kashmiri Saffron, Sandalwood, Indian Madder (Manjistha), Lotus Stamen, 24K Elemental Gold Leaf, Sesame Seed Oil",
    benefits: "Intense overnight regeneration, luminous golden glow, restores depleted lipid barrier",
    image: "/images/botanical-de1d47be1b.jpg",
    inStock: true,
    featured: true,
    rating: "5.0",
    reviewsCount: 98,
    dosha: "Vata / Pitta",
    concern: "Deep Radiance",
    createdAt: new Date(),
  },
  {
    id: 3,
    slug: "sovereign-festive-hamper",
    name: "The Sovereign Festive Radiance Hamper",
    category: "Festive",
    subcategory: "Gift Hampers",
    price: 2499,
    originalPrice: 3299,
    volume: "4-Piece Limited Edit",
    description: "Curated celebration collection: Wild Rose Serum (30ml), Kansa Wand Massager, Rose Quartz Face Roller, and Saffron Terracotta Lip Tint.",
    ingredients: "Full formulations of Wild Rose Serum, Pure Copper-Tin Kansa Wand, Natural Rose Quartz, Organic Tint",
    benefits: "Complete festive holistic rejuvenation; lymphatic drainage with traditional metal sculpting",
    image: "/images/botanical-3644534024.jpg",
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewsCount: 64,
    dosha: "Tridoshic",
    concern: "Festive Ritual",
    createdAt: new Date(),
  },
  {
    id: 4,
    slug: "botanical-velvet-lip-tint",
    name: "Botanical Velvet Lip & Cheek Tint (Saffron Terracotta)",
    category: "Apothecary",
    subcategory: "Plant Tint",
    price: 599,
    originalPrice: 750,
    volume: "15ml Glass Pot",
    description: "Pure mineral and botanical stains calibrated for South Asian and global undertones. Enriched with wild beetroot and saffron.",
    ingredients: "Organic Beetroot extract, Kashmiri Saffron, Cold-Pressed Almond Oil, Candelilla Wax, Mineral Oxides",
    benefits: "Buttery matte finish, 8-hour comfortable stain, deeply nourishing with zero synthetic dyes",
    image: "/images/botanical-4b31360c59.jpg",
    inStock: true,
    featured: true,
    rating: "4.8",
    reviewsCount: 86,
    dosha: "Pitta",
    concern: "Cellular Glow",
    createdAt: new Date(),
  },
  {
    id: 5,
    slug: "gotu-kola-eye-nectar",
    name: "Gotu Kola Restorative Eye Nectar",
    category: "Skincare",
    subcategory: "Face Nectars & Elixirs",
    price: 749,
    originalPrice: 950,
    volume: "15ml Cooling Metal Roller",
    description: "Bioactive Centella Asiatica and green tea caffeine to depuff morning contours and smooth periorbital fine lines.",
    ingredients: "Gotu Kola (Centella Asiatica), Caffeine 3%, Marine Algae Peptides, Saffron Hydrosol",
    benefits: "Instant 4°C cooling roller relief, diminishes under-eye shadows, stimulates microcirculation",
    image: "/images/botanical-5defa705a0.jpg",
    inStock: true,
    featured: false,
    rating: "4.7",
    reviewsCount: 42,
    dosha: "Kapha",
    concern: "Dark Circles & Firming",
    createdAt: new Date(),
  },
  {
    id: 6,
    slug: "vetiver-balancing-mist",
    name: "Vetiver & Rose Hydrosol Balancing Mist",
    category: "Skincare",
    subcategory: "Active Mists",
    price: 549,
    originalPrice: 699,
    volume: "100ml Micro-Mist Glass Spray",
    description: "Steam-distilled wild roots of North Indian Khus vetiver and Kannauj roses to regulate sebum and balance skin microbiome.",
    ingredients: "100% Pure Vetiver (Khus) Root Water, Kannauj Damascena Rose Water, Vegetable Glycerin",
    benefits: "Restores optimal 5.5 skin pH, tightens pores naturally, grounding aromatherapy",
    image: "/images/botanical-8b2999f8b2.jpg",
    inStock: true,
    featured: false,
    rating: "4.9",
    reviewsCount: 110,
    dosha: "Pitta",
    concern: "Oil Control & Hydration",
    createdAt: new Date(),
  },
  {
    id: 7,
    slug: "bhringraj-densifying-tonic",
    name: "Ancient Bhringraj & Scalp Densifying Tonic",
    category: "Haircare",
    subcategory: "Scalp Therapies",
    price: 949,
    originalPrice: 1199,
    volume: "100ml Targeted Scalp Dropper",
    description: "Ayurvedic 'King of Hair' Bhringraj brewed with rosemary leaf extract, Amla, and pea sprout peptides to awaken follicles.",
    ingredients: "Bhringraj Extract, Rosemary Essential Oil, Amla, Brahmi, Red Clover, AnaGain Pea Peptide",
    benefits: "Reduces hair shedding by 84% in 60 days, fortifies hair anchorage, lightweight non-greasy base",
    image: "/images/botanical-5048881a72.jpg",
    inStock: true,
    featured: false,
    rating: "4.9",
    reviewsCount: 75,
    dosha: "Vata / Pitta",
    concern: "Hair Density",
    createdAt: new Date(),
  },
  {
    id: 8,
    slug: "saffron-glow-face-cream",
    name: "Saffron & Lotus Radiance Night Cream",
    category: "Skincare",
    subcategory: "Face Nectars & Elixirs",
    price: 1299,
    originalPrice: 1599,
    volume: "50g Biophotonic Jar",
    description: "Velvety night balm melting upon touch, infused with sacred lotus extract and saffron to replenish cell vitality overnight.",
    ingredients: "Saffron Stigma Extract, Sacred Blue Lotus, Shea Butter, Cold-Pressed Jojoba, Vitamin E",
    benefits: "Deep lipid replenishment, wake up to plumper and softer skin texture, non-comedogenic",
    image: "/images/botanical-81deec43d2.jpg",
    inStock: true,
    featured: false,
    rating: "4.8",
    reviewsCount: 53,
    dosha: "Tridoshic",
    concern: "Overnight Barrier Glow",
    createdAt: new Date(),
  }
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
