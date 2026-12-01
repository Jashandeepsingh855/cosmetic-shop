import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import SmoothScroll from "@/components/SmoothScroll";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Riddhi Siddhi | Cosmetics & Beauty Store — Authentic Everyday Beauty",
  description:
    "100% genuine creams, shampoos, lip shades, and daily cosmetics at guaranteed below-MRP rates. 15-minute local counter pickup, 10-min Blinkit delivery, and Live AR Shade Try-On.",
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
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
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
