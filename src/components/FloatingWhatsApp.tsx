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
    <aside className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40">
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2.5 md:px-5 md:py-3 rounded-full shadow-[0_16px_36px_-4px_rgba(36,59,39,0.2)] hover:bg-primary-container transition-all transform hover:-translate-y-0.5 font-label-md text-[13px] font-semibold focus:outline-none"
      >
        <span className="material-symbols-outlined text-[19px] text-tertiary-fixed">chat</span>
        <span className="hidden sm:inline">WhatsApp Order / In-Store Check</span>
        <span className="sm:hidden">Concierge</span>
      </button>
    </aside>
  );
}
