"use client";

import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import MobileNav from "./MobileNav";
import MobileBottomBar from "./MobileBottomBar";
import FloatingWhatsApp from "./FloatingWhatsApp";
import PickupBookingModal from "./PickupBookingModal";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [pickupModalOpen, setPickupModalOpen] = useState(false);

  return (
    <>
      <Header onOpenMobileNav={() => setMobileNavOpen(true)} />
      <main className="w-full pt-[92px] sm:pt-[96px] md:pt-[84px] pb-16 md:pb-0 bg-surface min-h-[calc(100vh-16rem)]">
        {children}
      </main>
      <Footer />

      {/* Overlays & Drawers */}
      <CartDrawer onOpenPickupModal={() => setPickupModalOpen(true)} />
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onOpenPickupModal={() => setPickupModalOpen(true)}
      />
      <MobileBottomBar />
      <FloatingWhatsApp />
      <PickupBookingModal
        isOpen={pickupModalOpen}
        onClose={() => setPickupModalOpen(false)}
      />
    </>
  );
}
