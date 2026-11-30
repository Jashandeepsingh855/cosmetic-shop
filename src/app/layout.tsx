import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import SmoothScroll from "@/components/SmoothScroll";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Purevia Botanicals | High-Performance Ayurvedic Skincare & Cosmetics",
  description: "Clinically formulated botanical alchemy uniting Vedic wisdom with modern clinical dermatology. Cold-pressed in biophotonic miron glass. Instant 10-min delivery via Blinkit.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
        <CartProvider>
          <SmoothScroll>
            <AppShell>{children}</AppShell>
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
