"use client";

import React, { useState } from "react";
import { createStorePickupBooking } from "@/app/actions/bookingActions";

export default function PickupBookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [formulation, setFormulation] = useState("Wild Rose Radiance Serum (30ml)");
  const [date, setDate] = useState("2026-12-05");
  const [timeSlot, setTimeSlot] = useState("11:00 AM – 12:00 PM");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg("");

    const res = await createStorePickupBooking({
      customerName,
      phone,
      email,
      formulation,
      date,
      timeSlot,
      storeLocation: "Greenway Sanctuary Store, Jaipur",
      notes,
    });

    setIsSubmitting(false);
    if (res.success) {
      setSuccessMsg("✓ Reservation confirmed! Saved to Neon Database. We have reserved your formulation at the Greenway Sanctuary boutique counter.");
      setTimeout(() => {
        setSuccessMsg("");
        onClose();
      }, 3500);
    }
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#30312f]/50 backdrop-blur-sm z-[95] transition-opacity"
      />
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl border border-surface-container-high/60 overflow-hidden">
          {/* Modal Header */}
          <div className="p-6 bg-surface border-b border-surface-container-high/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[24px]">storefront</span>
              <div>
                <h3 className="font-headline-sm text-[19px] font-bold text-primary">
                  Reserve for In-Store Pickup
                </h3>
                <p className="text-[12px] text-on-surface-variant">Greenway Sanctuary Store • Civil Lines, Jaipur</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Modal Body / Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {successMsg ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-[13px] font-medium leading-relaxed">
                {successMsg}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-on-surface mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ananya Mehra"
                      className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-on-surface mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-on-surface mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-on-surface mb-1">Formulation / Consultation</label>
                  <select
                    value={formulation}
                    onChange={(e) => setFormulation(e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  >
                    <option value="Wild Rose Radiance Serum (30ml)">Wild Rose & Niacinamide Radiance Serum (30ml)</option>
                    <option value="Kumkumadi 24K Royal Ayurvedic Elixir">Kumkumadi 24K Royal Ayurvedic Elixir (30ml)</option>
                    <option value="The Sovereign Festive Radiance Hamper">The Sovereign Festive Radiance Hamper (4-Piece)</option>
                    <option value="Botanical Velvet Lip & Cheek Tint">Botanical Velvet Lip & Cheek Tint</option>
                    <option value="Ayurvedic Skin Diagnostic Consultation">Ayurvedic Skin Diagnostic Consultation (Complimentary)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-on-surface mb-1">Pickup Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-on-surface mb-1">Preferred Time Window</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                    >
                      <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                      <option value="2:00 PM – 4:00 PM">2:00 PM – 4:00 PM</option>
                      <option value="5:00 PM – 7:00 PM">5:00 PM – 7:00 PM</option>
                      <option value="7:00 PM – 9:00 PM">7:00 PM – 9:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-on-surface mb-1">Special Notes / Skin Concerns</label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Gift wrapping needed, sensitive skin"
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    {isSubmitting ? (
                      <span>Saving to Neon DB...</span>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[18px]">verified</span>
                        <span>Confirm In-Store Reservation (Pay at Store)</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
