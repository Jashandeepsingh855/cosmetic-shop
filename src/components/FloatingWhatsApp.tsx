"use client";

import React, { useState } from "react";
import { logWhatsAppInquiry } from "@/app/actions/bookingActions";

export default function FloatingWhatsApp() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await logWhatsAppInquiry("+91-concierge-click", "Website Visitor");
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
      window.open(
        "https://wa.me/911412874900?text=" +
          encodeURIComponent("Hello Purevia Botanicals, I would like to inquire about formulations & in-store stock."),
        "_blank"
      );
    }
  };

  return (
    <aside className="hidden md:flex fixed bottom-5 right-5 z-40">
      <button
        onClick={handleClick}
        disabled={loading}
        aria-label="WhatsApp Concierge"
        className="flex items-center gap-2 bg-primary/95 backdrop-blur-md text-on-primary px-3.5 py-2 rounded-full shadow-md hover:bg-primary transition-all hover:-translate-y-0.5 text-[12px] font-medium border border-surface-container-high/40 focus:outline-none"
      >
        <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">chat</span>
        <span>Concierge</span>
      </button>
    </aside>
  );
}
