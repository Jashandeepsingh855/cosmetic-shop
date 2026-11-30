#!/usr/bin/env python3
"""
Purevia Botanicals - Website Generator
Extracts and builds cohesive, responsive pages from Stitch project designs
with Lenis smooth scrolling, GSAP ScrollTrigger, shared cart drawer, and mobile ergonomics.
"""

import os
from bs4 import BeautifulSoup

def get_common_head(page_title, active_page="home"):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <meta name="theme-color" content="#1b3720">
  <meta name="description" content="Purevia Botanicals - High-Performance Ayurvedic Skincare & Cosmetics. Clinically formulated, cold-pressed botanicals for cellular radiance. Instant 10-min delivery via Blinkit.">
  <title>{page_title}</title>

  <!-- Typography & Icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="assets/js/tailwind-config.js"></script>

  <!-- Custom Styles & Lenis Architecture -->
  <link rel="stylesheet" href="assets/css/styles.css">

  <!-- Lenis & GSAP Animation Suite -->
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="assets/js/main.js" defer></script>
</head>
<body class="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
"""

def get_common_header(active_page="home"):
    def link_class(page_key):
        if page_key == active_page:
            return "text-primary font-bold border-b-2 border-primary py-1"
        return "hover:text-primary transition-colors py-1"

    return f"""
<!-- Top Announcement Bar -->
<div class="fixed top-0 w-full z-50">
  <div class="w-full bg-[#1b3720] text-[#fbf9f6] py-1.5 px-margin-mobile md:px-margin text-center font-body-sm text-[12px] md:text-[13px] flex items-center justify-center gap-2 font-medium tracking-normal">
    <span class="material-symbols-outlined text-[15px] text-tertiary-fixed">spa</span>
    <span>Festive Store Live Sync Active • Extra 15% on Ayurvedic Combos with code <strong class="font-bold text-tertiary-fixed tracking-wide">BOTANICAL15</strong> • ⚡ 10-Min Delivery via Blinkit</span>
  </div>

  <!-- Primary Desktop & Tablet Navigation -->
  <header class="h-20 w-full bg-surface/95 backdrop-blur-md border-b border-surface-container shadow-sm">
    <div class="max-w-[1360px] h-full mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-4 md:gap-6">
      <!-- Brand Logo -->
      <div class="flex items-center gap-6 lg:gap-8 shrink-0">
        <a href="index.html" class="flex items-center gap-2.5 group">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrC26gfWO5LEWLdX0TTAQ7lMycUa9vtUxaXUnK2MsH9jphih97tWWqdgQ0s8wz5eRoYZYVAVpBNC9qbNkyYeTv_tDzbei8hYgNzamYtn-zDQ_LL-KIQ4-DEwS7Wir7huitzWfzXIt8Eyo6lDw5pOAZsyRcc2-GLMcWdym7hagLtjEJ7cc86CBZ_Rw_XImldJulUgNxb-eFFGPde7WabfQKbhZarhJ47yPDarO-THc3s" alt="Purevia Botanicals Logo" class="h-8 md:h-9 w-auto object-contain">
          <div class="flex flex-col">
            <span class="font-headline-sm text-[18px] sm:text-[21px] text-primary tracking-tight font-bold group-hover:text-primary-container transition-colors leading-tight">Purevia Botanicals</span>
            <span class="text-[10px] tracking-widest text-secondary font-semibold uppercase hidden sm:block">Cellular Alchemy</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center gap-6 xl:gap-7 font-body-md text-[14px] font-medium text-on-surface-variant">
          <a href="index.html" class="{link_class('home')}">Home</a>
          <a href="catalog.html" class="{link_class('shop')}">Shop Catalog</a>
          <a href="product.html" class="{link_class('product')}">Wild Rose Serum</a>
          <a href="festival-ar.html" class="flex items-center gap-1.5 {link_class('ar')}">
            <span class="material-symbols-outlined text-[16px] text-tertiary-fixed">view_in_ar</span>
            <span>Festival & AR Mirror</span>
          </a>
          <a href="admin.html" class="flex items-center gap-1.5 {link_class('admin')}">
            <span>Store & Blinkit Sync</span>
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </a>
        </nav>
      </div>

      <!-- Action Controls -->
      <div class="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
        <!-- Search Input (Desktop) -->
        <div class="hidden xl:flex items-center relative w-52 2xl:w-60">
          <span class="material-symbols-outlined absolute left-3 text-[17px] text-outline pointer-events-none">search</span>
          <input type="text" placeholder="Search botanicals..." class="w-full pl-9 pr-3 py-1.5 bg-surface-container-low rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary transition-all">
        </div>

        <!-- Live Store Indicator -->
        <div class="hidden sm:flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full border border-surface-container-high/40">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span class="font-body-sm text-[12px] text-on-surface font-semibold">Indiranagar • Open</span>
        </div>

        <!-- Wishlist -->
        <a href="catalog.html" aria-label="Wishlist" class="text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none">
          <span class="material-symbols-outlined text-[22px]">favorite</span>
        </a>

        <!-- Cart Trigger Button -->
        <button type="button" aria-label="Shopping Bag" class="cart-open-btn relative text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none">
          <span class="material-symbols-outlined text-[24px]">shopping_bag</span>
          <span class="cart-count-badge absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">2</span>
        </button>

        <!-- Mobile Menu Trigger -->
        <button type="button" id="mobile-menu-btn" aria-label="Toggle Mobile Navigation" class="lg:hidden text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none">
          <span class="material-symbols-outlined text-[26px]">menu</span>
        </button>
      </div>
    </div>
  </header>
</div>
"""

def get_common_drawers_and_footer():
    return """
<!-- WhatsApp Store Concierge Floating Pill -->
<aside class="fixed bottom-16 md:bottom-6 right-4 md:right-6 z-40">
  <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 bg-primary text-on-primary px-4 py-2.5 md:px-5 md:py-3 rounded-full shadow-[0_16px_36px_-4px_rgba(36,59,39,0.2)] hover:bg-primary-container transition-all transform hover:-translate-y-0.5 font-label-md text-[13px] font-semibold">
    <span class="material-symbols-outlined text-[19px] text-tertiary-fixed">chat</span>
    <span class="hidden sm:inline">WhatsApp Order / In-Store Check</span>
    <span class="sm:hidden">Concierge</span>
  </a>
</aside>

<!-- Shared Footer -->
<footer class="w-full bg-surface-container-low mt-16 pt-16 pb-24 md:pb-12 shadow-[0_-1px_12px_rgba(0,0,0,0.02)]">
  <div class="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-12">
      <!-- Col 1: Brand & Philosophy -->
      <div class="lg:col-span-2 space-y-space-md">
        <div class="flex items-center gap-space-sm">
          <span class="material-symbols-outlined text-primary text-[28px]">eco</span>
          <span class="font-headline-sm text-headline-sm text-primary font-bold">Purevia Botanicals</span>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant max-w-sm">
          Handcrafted botanical alchemy uniting timeless Ayurvedic cellular wisdom with modern clinical dermatology. Cold-pressed in small batches and protected in biophotonic miron glass.
        </p>
        <div class="flex flex-wrap items-center gap-space-xs pt-space-xs">
          <div class="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
            <span class="material-symbols-outlined text-primary text-[17px]">bolt</span>
            <span class="font-label-sm text-[11px] text-on-surface font-semibold">Instant 10-Min Delivery via Blinkit</span>
          </div>
          <div class="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
            <span class="material-symbols-outlined text-secondary text-[17px]">verified</span>
            <span class="font-label-sm text-[11px] text-on-surface font-semibold">ECOCERT Organic</span>
          </div>
        </div>
      </div>

      <!-- Col 2: Formulations -->
      <div>
        <h3 class="font-headline-sm text-[18px] text-primary mb-space-md font-semibold">Botanical Care</h3>
        <ul class="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
          <li><a href="catalog.html" class="hover:text-primary transition-colors">Face Nectars & Elixirs</a></li>
          <li><a href="catalog.html" class="hover:text-primary transition-colors">Hair Densifying Tonics</a></li>
          <li><a href="catalog.html" class="hover:text-primary transition-colors">Ayurvedic Body Butters</a></li>
          <li><a href="festival-ar.html" class="hover:text-primary transition-colors">Festive Gift Hampers</a></li>
          <li><a href="festival-ar.html" class="hover:text-primary transition-colors">Live AR Shade Match</a></li>
        </ul>
      </div>

      <!-- Col 3: Flagship Boutique -->
      <div>
        <h3 class="font-headline-sm text-[18px] text-primary mb-space-md font-semibold">Flagship Boutique</h3>
        <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-xs">
          <strong>Greenway Sanctuary Store</strong><br>
          42 Greenway Promenade, Civil Lines<br>
          Jaipur, RJ 302006
        </p>
        <p class="font-label-sm text-[11px] text-secondary font-semibold uppercase tracking-wider mb-space-sm">
          Hours: 10:00 AM – 9:00 PM Daily
        </p>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          concierge@pureviabotanicals.com<br>
          +91 (0141) 287-4900
        </p>
      </div>

      <!-- Col 4: Newsletter -->
      <div class="space-y-space-md">
        <h3 class="font-headline-sm text-[18px] text-primary font-semibold">The Botanical Gazette</h3>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Receive seasonal harvest notes, Ayurvedic rituals, and private salon invites with 15% off your first ritual.
        </p>
        <form onsubmit="event.preventDefault(); showToast('Welcome to The Botanical Society! Use code BOTANICAL15 for 15% off.');" class="space-y-space-xs">
          <div class="flex items-center bg-surface-container-lowest rounded-full p-1 shadow-[0_2px_8px_rgba(49,78,53,0.04)] border border-surface-container-high/60">
            <input type="email" required placeholder="Your email address" class="w-full px-4 py-2 bg-transparent font-body-sm text-[13px] text-on-surface placeholder:text-outline focus:outline-none">
            <button type="submit" class="bg-primary text-on-primary px-4 py-2 rounded-full font-label-sm text-[11px] tracking-wider uppercase hover:bg-primary-container transition-colors shrink-0 font-semibold">Join</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Sub-footer -->
    <div class="pt-8 mt-4 border-t border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
      <p>© 2025 Purevia Botanicals Pvt. Ltd. All rights reserved. ECOCERT & Cruelty-Free Certified.</p>
      <div class="flex items-center gap-space-lg font-label-sm text-[12px] uppercase tracking-wider">
        <a href="#" class="hover:text-primary transition-colors">Privacy Policy</a>
        <a href="#" class="hover:text-primary transition-colors">Terms of Ritual</a>
        <a href="admin.html" class="hover:text-primary transition-colors text-primary font-bold">Store Admin</a>
      </div>
    </div>
  </div>
</footer>

<!-- Slide-over Cart Drawer -->
<div id="cart-backdrop" class="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-[90] hidden transition-opacity"></div>
<div id="cart-drawer" class="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-surface-container-lowest z-[100] shadow-[0_16px_36px_-4px_rgba(36,59,39,0.2)] flex flex-col translate-x-full transition-transform duration-300">
  <!-- Cart Header -->
  <div class="p-5 md:p-6 border-b border-surface-container-high/60 flex items-center justify-between bg-surface">
    <div class="flex items-center gap-2.5">
      <span class="material-symbols-outlined text-primary text-[24px]">shopping_bag</span>
      <h3 class="font-headline-sm text-[20px] font-bold text-primary">Your Ritual Bag</h3>
      <span class="cart-count-badge px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[11px] font-bold">2</span>
    </div>
    <button id="cart-close-btn" class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:text-primary transition-colors focus:outline-none" aria-label="Close cart">
      <span class="material-symbols-outlined text-[20px]">close</span>
    </button>
  </div>

  <!-- Free Gua Sha Progress Bar -->
  <div class="px-5 md:px-6 py-3.5 bg-surface-container-low border-b border-surface-container-high/40">
    <p id="free-guasha-text" class="font-body-sm text-[12px] text-on-surface-variant mb-2">
      Add <strong>₹351</strong> more for a Free Rose Quartz Gua Sha.
    </p>
    <div class="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
      <div id="free-guasha-bar" class="h-full bg-primary transition-all duration-300" style="width: 85%;"></div>
    </div>
  </div>

  <!-- Cart Items List (Scrollable) -->
  <div class="flex-1 overflow-y-auto p-5 md:p-6" id="cart-items-scroll">
    <div id="cart-empty-state" class="hidden text-center py-16 space-y-3">
      <span class="material-symbols-outlined text-[48px] text-outline">shopping_bag</span>
      <p class="font-headline-sm text-[18px] text-primary">Your ritual bag is empty</p>
      <p class="font-body-sm text-[13px] text-on-surface-variant max-w-xs mx-auto">Discover organic formulations crafted for cellular radiance and holistic wellbeing.</p>
      <a href="catalog.html" class="inline-block mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors">Explore Apothecary</a>
    </div>
    <div id="cart-items-list" class="space-y-1"></div>
  </div>

  <!-- Cart Footer -->
  <div id="cart-footer" class="p-5 md:p-6 border-t border-surface-container-high/60 bg-surface-container-lowest space-y-4">
    <!-- Promo Code Input -->
    <div class="flex gap-2">
      <input type="text" id="cart-promo-input" placeholder="Coupon (e.g. BOTANICAL15)" class="flex-1 px-4 py-2 bg-surface-container-low rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-outline border border-surface-container-high focus:outline-none focus:border-primary">
      <button id="cart-promo-btn" class="px-4 py-2 rounded-full bg-surface-container-high text-primary font-label-sm text-[12px] font-bold hover:bg-secondary-container transition-colors">Apply</button>
    </div>

    <!-- Calculation Summary -->
    <div class="space-y-1.5 font-body-sm text-[13px]">
      <div class="flex justify-between text-on-surface-variant">
        <span>Subtotal</span>
        <span id="cart-subtotal" class="font-semibold text-on-surface">₹3,348</span>
      </div>
      <div id="cart-discount-row" class="flex justify-between text-secondary hidden">
        <span>Festive Discount</span>
        <span id="cart-discount" class="font-semibold">-₹0</span>
      </div>
      <div class="flex justify-between text-on-surface-variant">
        <span class="flex items-center gap-1">
          <span>⚡ Blinkit 10m Delivery</span>
          <span class="text-[10px] bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded font-bold">FREE</span>
        </span>
        <span class="font-semibold text-primary">₹0</span>
      </div>
      <div class="flex justify-between text-base font-bold text-primary pt-2 border-t border-surface-container-high">
        <span>Total Estimated</span>
        <span id="cart-total" class="text-[18px]">₹3,348</span>
      </div>
    </div>

    <!-- Checkout CTAs -->
    <div class="space-y-2 pt-1">
      <button onclick="showToast('Dispatching 10-Minute Blinkit Express delivery... Order Placed! 🎉'); setTimeout(closeCartDrawer, 1200);" class="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-md text-label-md tracking-wider font-semibold shadow-[0_8px_20px_rgba(27,55,32,0.25)] hover:bg-primary-container transition-all flex items-center justify-center gap-2">
        <span class="material-symbols-outlined text-[18px] text-tertiary-fixed">bolt</span>
        <span>Instant 10-Min Delivery via Blinkit</span>
      </button>
      <button onclick="showToast('In-Store Pickup order scheduled at Greenway Sanctuary Store!'); setTimeout(closeCartDrawer, 1200);" class="w-full py-2.5 px-6 rounded-full border border-primary text-primary font-label-md text-label-md font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2">
        <span class="material-symbols-outlined text-[18px]">storefront</span>
        <span>Reserve for Free In-Store Pickup</span>
      </button>
    </div>
  </div>
</div>

<!-- Mobile Navigation Drawer -->
<div id="mobile-nav-backdrop" class="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-[90] hidden transition-opacity"></div>
<div id="mobile-nav-drawer" class="fixed top-0 right-0 h-full w-[300px] bg-surface z-[100] shadow-2xl flex flex-col translate-x-full transition-transform duration-300">
  <div class="p-5 border-b border-surface-container flex items-center justify-between">
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-primary text-[24px]">eco</span>
      <span class="font-headline-sm text-[18px] font-bold text-primary">Purevia Botanicals</span>
    </div>
    <button id="mobile-menu-close" class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface" aria-label="Close navigation">
      <span class="material-symbols-outlined text-[20px]">close</span>
    </button>
  </div>
  <div class="flex-1 overflow-y-auto p-5 space-y-4">
    <div class="space-y-1 font-body-md font-medium text-on-surface">
      <a href="index.html" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-low text-primary font-semibold">
        <span class="material-symbols-outlined text-[20px]">home</span>
        <span>Home Storefront</span>
      </a>
      <a href="catalog.html" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-low">
        <span class="material-symbols-outlined text-[20px]">grid_view</span>
        <span>Shop Catalog & Filters</span>
      </a>
      <a href="product.html" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-low">
        <span class="material-symbols-outlined text-[20px]">spa</span>
        <span>Wild Rose Serum (PDP)</span>
      </a>
      <a href="festival-ar.html" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-low">
        <span class="material-symbols-outlined text-[20px] text-tertiary-fixed">view_in_ar</span>
        <span>Festival Offer & AR Try-On</span>
      </a>
      <a href="admin.html" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-container-low">
        <span class="material-symbols-outlined text-[20px]">inventory</span>
        <span>Store & Blinkit Sync Desk</span>
      </a>
    </div>
    <div class="pt-4 border-t border-surface-container space-y-3">
      <div class="p-3.5 bg-surface-container-low rounded-xl border border-surface-container-high/40">
        <div class="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span>Greenway Sanctuary Store</span>
        </div>
        <p class="text-[12px] text-on-surface-variant">Civil Lines, Jaipur • Open until 9:00 PM</p>
      </div>
      <a href="https://wa.me/" target="_blank" class="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold">
        <span class="material-symbols-outlined text-[16px] text-tertiary-fixed">chat</span>
        <span>WhatsApp Store Concierge</span>
      </a>
    </div>
  </div>
</div>

<!-- Mobile Bottom Quick Navigation Bar -->
<nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-surface-container-high px-4 py-2 flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
  <a href="index.html" class="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary">
    <span class="material-symbols-outlined text-[22px]">home</span>
    <span class="text-[10px] font-medium">Home</span>
  </a>
  <a href="catalog.html" class="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary">
    <span class="material-symbols-outlined text-[22px]">grid_view</span>
    <span class="text-[10px] font-medium">Shop</span>
  </a>
  <a href="festival-ar.html" class="flex flex-col items-center gap-0.5 text-primary">
    <span class="material-symbols-outlined text-[22px] text-tertiary-fixed">view_in_ar</span>
    <span class="text-[10px] font-bold">AR Mirror</span>
  </a>
  <button class="cart-open-btn relative flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary">
    <span class="material-symbols-outlined text-[22px]">shopping_bag</span>
    <span class="cart-count-badge absolute -top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-on-primary">2</span>
    <span class="text-[10px] font-medium">Bag</span>
  </button>
  <a href="admin.html" class="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary">
    <span class="material-symbols-outlined text-[22px]">inventory</span>
    <span class="text-[10px] font-medium">Desk</span>
  </a>
</nav>
</body>
</html>
"""

print("Helper functions defined successfully!")
