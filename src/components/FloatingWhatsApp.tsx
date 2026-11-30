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
    <aside className="hidden md:flex fixed bottom-4 right-4 z-30">
      <button
        onClick={handleClick}
        disabled={loading}
        aria-label="WhatsApp Concierge"
        className="flex items-center gap-1.5 bg-primary/90 backdrop-blur-md text-on-primary px-3 py-1.5 rounded-full shadow-md hover:bg-primary transition-all hover:-translate-y-0.5 text-[11px] font-medium border border-surface-container-high/40 focus:outline-none"
      >
        <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">chat</span>
        <span>Concierge</span>
      </button>
    </aside>
  );
}
