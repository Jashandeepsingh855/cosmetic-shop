import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull().default("Skincare"),
  subcategory: text("subcategory").default("Face Nectars & Elixirs"),
  price: integer("price").notNull(),
  originalPrice: integer("original_price"),
  volume: text("volume").default("30ml Glass Pipette"),
  description: text("description").notNull(),
  ingredients: text("ingredients").default("Cold-Pressed Wild Rose, Niacinamide 5%, Licorice Root, Saffron Extract"),
  benefits: text("benefits").default("Cellular radiance, Barrier reinforcement, Hyperpigmentation reduction"),
  image: text("image").notNull(),
  inStock: boolean("in_stock").notNull().default(true),
  featured: boolean("featured").default(false),
  rating: text("rating").default("4.9"),
  reviewsCount: integer("reviews_count").default(128),
  dosha: text("dosha").default("Tridoshic"),
  concern: text("concern").default("Cellular Radiance"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  formulation: text("formulation").notNull().default("Ayurvedic Skin Diagnostic Consultation"),
  date: text("date").notNull(),
  timeSlot: text("time_slot").notNull().default("11:00 AM – 12:00 PM"),
  storeLocation: text("store_location").notNull().default("Greenway Sanctuary Store, Jaipur"),
  notes: text("notes"),
  status: text("status").notNull().default("Confirmed"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  channel: text("channel").notNull().default("WhatsApp"),
  customerName: text("customer_name"),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  items: text("items").notNull(), // JSON stringified items
  total: integer("total").notNull(),
  fulfillmentMode: text("fulfillment_mode").notNull().default("Blinkit 10m"),
  status: text("status").notNull().default("Packing"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type Order = typeof orders.$inferSelect;
