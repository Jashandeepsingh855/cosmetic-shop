"use client";

import React, { useState } from "react";
import { logWhatsAppInquiry } from "@/app/actions/bookingActions";

export default function FloatingWhatsApp() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await logWhatsAppInquiry("+91-buy-whatsapp-click", "Website Visitor");
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
      window.open(
        "https://wa.me/911412874900?text=" +
          encodeURIComponent("Hello Purevia Botanicals, I would like to order and buy formulations directly on WhatsApp. Please share the details."),
        "_blank"
      );
    }
  };

  return (
    <aside className="fixed bottom-[70px] md:bottom-5 right-3.5 md:right-5 z-40 print:hidden">
      <button
        onClick={handleClick}
        disabled={loading}
        aria-label="Buy on WhatsApp"
        className="group flex items-center gap-2 bg-[#142918]/95 hover:bg-[#1a3821] text-white px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.22)] border border-white/20 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)] active:translate-y-0 focus:outline-none"
      >
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#25D366] text-white shrink-0 shadow-xs">
          <svg
            className="w-3.5 h-3.5 fill-current text-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.11 7.23C8.94 7.23 8.67 7.29 8.44 7.54C8.21 7.79 7.55 8.41 7.55 9.67C7.55 10.94 8.47 12.16 8.6 12.33C8.73 12.5 10.42 15.11 13 16.23C13.62 16.5 14.1 16.65 14.48 16.78C15.1 16.98 15.67 16.95 16.12 16.88C16.62 16.81 17.65 16.26 17.86 15.66C18.07 15.06 18.07 14.56 18.01 14.45C17.95 14.34 17.78 14.28 17.53 14.15C17.28 14.03 16.05 13.42 15.82 13.34C15.59 13.25 15.42 13.21 15.26 13.46C15.09 13.71 14.61 14.28 14.46 14.45C14.31 14.62 14.16 14.64 13.91 14.52C13.66 14.39 12.85 14.13 11.89 13.27C11.14 12.6 10.64 11.78 10.5 11.53C10.35 11.28 10.48 11.14 10.61 11.02C10.72 10.91 10.86 10.73 10.99 10.58C11.12 10.43 11.16 10.32 11.24 10.15C11.32 9.99 11.28 9.84 11.22 9.72C11.16 9.6 10.68 8.43 10.48 7.95C10.28 7.48 10.08 7.54 9.93 7.53C9.78 7.53 9.61 7.53 9.44 7.53" />
          </svg>
        </span>
        <span className="text-[12px] sm:text-[13px] font-semibold tracking-wide whitespace-nowrap">
          Buy on WhatsApp
        </span>
      </button>
    </aside>
  );
}
