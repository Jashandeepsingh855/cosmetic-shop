"use server";

import { insertBooking, db, schema } from "@/db";
import type { NewBooking } from "@/db/schema";

export async function createStorePickupBooking(bookingData: NewBooking) {
  try {
    const booking = await insertBooking(bookingData);
    return { success: true, booking };
  } catch (err: any) {
    console.error("Booking creation failed:", err);
    return { success: false, error: err.message || "Failed to create booking" };
  }
}

export async function logWhatsAppInquiry(phone: string, customerName?: string) {
  try {
    if (db) {
      await db.insert(schema.inquiries).values({
        channel: "WhatsApp",
        phone: phone || "Direct Link Click",
        customerName: customerName || "Website Visitor",
        message: "Customer initiated WhatsApp concierge chat from floating button.",
      });
    }
    return { success: true };
  } catch (err) {
    console.warn("Could not log inquiry to DB:", err);
    return { success: true }; // non-blocking
  }
}
