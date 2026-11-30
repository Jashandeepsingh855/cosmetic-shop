#!/usr/bin/env python3
"""
Full Site Generator for Purevia Botanicals
Generates:
  - index.html (Storefront Landing Page)
  - catalog.html (Shop Catalog & Filters)
  - product.html (Wild Rose Radiance Serum PDP)
  - festival-ar.html (Festival Offer & AR Try-On)
  - admin.html (Store Owner & Blinkit Sync Desk)
"""

from bs4 import BeautifulSoup
import re

def get_head(title, active_page="home"):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <meta name="theme-color" content="#1b3720">
  <meta name="description" content="Purevia Botanicals - High-Performance Ayurvedic Skincare & Cosmetics. Cold-pressed cellular botanicals. Instant 10-min delivery via Blinkit.">
  <title>{title}</title>

  <!-- Google Fonts & Material Symbols -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="assets/js/tailwind-config.js"></script>

  <!-- Custom Styles -->
  <link rel="stylesheet" href="assets/css/styles.css">

  <!-- Lenis Smooth Scroll + GSAP ScrollTrigger -->
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="assets/js/main.js" defer></script>
</head>
<body class="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
"""

def get_header(active_page="home"):
    def link_class(page_key):
        if page_key == active_page:
            return "text-primary font-bold border-b-2 border-primary py-1"
        return "hover:text-primary transition-colors py-1"

    return f"""
<!-- Top Live Announcement Ticker -->
<div class="fixed top-0 w-full z-50">
  <div class="w-full bg-[#1b3720] text-[#fbf9f6] py-1.5 px-margin-mobile md:px-margin text-center font-body-sm text-[12px] md:text-[13px] flex items-center justify-center gap-2 font-medium tracking-normal">
    <span class="material-symbols-outlined text-[15px] text-tertiary-fixed">spa</span>
    <span>Festive Store Live Sync Active • Extra 15% on Ayurvedic Combos with code <strong class="font-bold text-tertiary-fixed tracking-wide">BOTANICAL15</strong> • ⚡ 10-Min Delivery via Blinkit</span>
  </div>

  <!-- Main Navigation Bar -->
  <header class="h-20 w-full bg-surface/95 backdrop-blur-md border-b border-surface-container shadow-sm">
    <div class="max-w-[1360px] h-full mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-4 md:gap-6">
      <!-- Brand Logo -->
      <div class="flex items-center gap-6 lg:gap-8 shrink-0">
        <a href="index.html" class="flex items-center gap-2.5 group">
          <div class="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#1b3720] text-[#fbf9f6] flex items-center justify-center shadow-md shrink-0 border border-tertiary-fixed/30"><span class="material-symbols-outlined text-[22px] md:text-[24px] text-tertiary-fixed">spa</span></div>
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
        <!-- Search Input -->
        <div class="hidden xl:flex items-center relative w-48 2xl:w-56">
          <span class="material-symbols-outlined absolute left-3 text-[17px] text-outline pointer-events-none">search</span>
          <input type="text" onkeydown="if(event.key==='Enter') window.location.href='catalog.html?q='+encodeURIComponent(this.value);" placeholder="Search formulations..." class="w-full pl-9 pr-3 py-1.5 bg-surface-container-low rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary transition-all">
        </div>

        <!-- Store Open Badge -->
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
        <button type="button" id="mobile-menu-btn" aria-label="Toggle Navigation" class="lg:hidden text-on-surface-variant hover:text-primary transition-colors p-2 focus:outline-none">
          <span class="material-symbols-outlined text-[26px]">menu</span>
        </button>
      </div>
    </div>
  </header>
</div>
"""

def get_footer_and_drawers():
    return """
<!-- WhatsApp Store Concierge Floating Button -->
<aside class="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40">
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
          Handcrafted botanical formulations uniting ancient Vedic wisdom with modern clinical dermatology. Ethically sourced, cold-pressed, and consciously preserved in biophotonic miron glass.
        </p>
        <div class="flex flex-wrap items-center gap-space-xs pt-space-xs">
          <div class="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
            <span class="material-symbols-outlined text-primary text-[17px]">bolt</span>
            <span class="font-label-sm text-[11px] text-on-surface font-semibold">Instant 10-Min Delivery via Blinkit</span>
          </div>
          <div class="flex items-center gap-1.5 bg-surface-container-highest px-3 py-1.5 rounded-full">
            <span class="material-symbols-outlined text-secondary text-[17px]">verified</span>
            <span class="font-label-sm text-[11px] text-on-surface font-semibold">ECOCERT Certified</span>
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
          <li><a href="festival-ar.html" class="hover:text-primary transition-colors">Live AR Color Match</a></li>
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
      <p>© 2025 Purevia Botanicals Pvt. Ltd. All rights reserved. Cruelty-free & ECOCERT Certified.</p>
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

  <div class="px-5 md:px-6 py-3.5 bg-surface-container-low border-b border-surface-container-high/40">
    <p id="free-guasha-text" class="font-body-sm text-[12px] text-on-surface-variant mb-2">
      Add <strong>₹351</strong> more for a Free Rose Quartz Gua Sha.
    </p>
    <div class="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
      <div id="free-guasha-bar" class="h-full bg-primary transition-all duration-300" style="width: 85%;"></div>
    </div>
  </div>

  <div class="flex-1 overflow-y-auto p-5 md:p-6" id="cart-items-scroll">
    <div id="cart-empty-state" class="hidden text-center py-16 space-y-3">
      <span class="material-symbols-outlined text-[48px] text-outline">shopping_bag</span>
      <p class="font-headline-sm text-[18px] text-primary">Your ritual bag is empty</p>
      <p class="font-body-sm text-[13px] text-on-surface-variant max-w-xs mx-auto">Discover organic formulations crafted for cellular radiance and holistic wellbeing.</p>
      <a href="catalog.html" class="inline-block mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors">Explore Apothecary</a>
    </div>
    <div id="cart-items-list" class="space-y-1"></div>
  </div>

  <div id="cart-footer" class="p-5 md:p-6 border-t border-surface-container-high/60 bg-surface-container-lowest space-y-4">
    <div class="flex gap-2">
      <input type="text" id="cart-promo-input" placeholder="Coupon (e.g. BOTANICAL15)" class="flex-1 px-4 py-2 bg-surface-container-low rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-outline border border-surface-container-high focus:outline-none focus:border-primary">
      <button id="cart-promo-btn" class="px-4 py-2 rounded-full bg-surface-container-high text-primary font-label-sm text-[12px] font-bold hover:bg-secondary-container transition-colors">Apply</button>
    </div>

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

# --- 1. BUILD index.html ---
print("Building index.html...")
landing_soup = BeautifulSoup(open('stitch_screens/landing.html').read(), 'html.parser')
landing_main = landing_soup.find('main')

# Update links and buttons
for a in landing_main.find_all('a'):
    txt = a.get_text(strip=True)
    if 'Shop The Festive Edit' in txt or 'Experience AR' in txt or 'Festive Hampers' in txt:
        a['href'] = 'festival-ar.html'
    elif 'Facial Elixirs' in txt or 'Active Mists' in txt or 'Scalp Therapies' in txt or 'Shop' in txt or 'Explore' in txt:
        a['href'] = 'catalog.html'
    elif 'Wild Rose' in txt or 'Radiance Serum' in txt:
        a['href'] = 'product.html'

for btn in landing_main.find_all('button'):
    txt = btn.get_text(strip=True)
    if 'Add to Bag' in txt:
        btn['data-quick-add'] = 'true'
        # find closest parent heading for product name
        parent = btn.find_parent('div', class_=lambda c: c and ('rounded' in str(c) or 'shadow' in str(c)))
        h = parent.find(['h2', 'h3', 'h4']) if parent else None
        pname = h.get_text(strip=True) if h else 'Ayurvedic Radiance Formulation'
        btn['data-name'] = pname
        btn['data-price'] = '2499' if 'Box' in pname or 'Hamper' in pname or 'Combos' in pname else '849'
    elif 'Store Pickup' in txt:
        btn['onclick'] = "showToast('Reserved for pickup at Greenway Sanctuary Store!');"

index_html = get_head("Purevia Botanicals | High-Performance Ayurvedic Skincare & Cosmetics", "home")
index_html += get_header("home")
index_html += f'<main class="w-full pt-28 bg-surface min-h-[calc(100vh-16rem)]">{str(landing_main.find("div"))}</main>'
index_html += get_footer_and_drawers()

with open('index.html', 'w') as f:
    f.write(index_html)
print("index.html created successfully!")

# --- 2. BUILD catalog.html ---
print("Building catalog.html...")
catalog_soup = BeautifulSoup(open('stitch_screens/catalog.html').read(), 'html.parser')
catalog_main = catalog_soup.find('main')

# Wire product card links
for card in catalog_main.find_all('div', class_=lambda c: c and 'group' in str(c)):
    # check for image and title
    title_el = card.find(['h3', 'h4'])
    if title_el:
        tname = title_el.get_text(strip=True)
        img_el = card.find('img')
        img_src = img_el['src'] if img_el else ''
        # Link card title to product.html
        if 'Glow Serum' in tname or 'Wild Rose' in tname or 'Radiance' in tname:
            title_el.wrap(catalog_soup.new_tag('a', href='product.html', **{'class': 'hover:text-primary transition-colors'}))
        
        # Wire Add to Bag button inside card
        add_btn = card.find('button', string=re.compile(r'Add to Bag|shopping_bag', re.I))
        if add_btn:
            add_btn['data-quick-add'] = 'true'
            add_btn['data-name'] = tname
            add_btn['data-price'] = '849' if 'Serum' in tname else ('599' if 'Tint' in tname or 'Toner' in tname else '1299')
            add_btn['data-image'] = img_src

# AR modal trigger links to festival-ar.html
for ar_btn in catalog_main.find_all(string=re.compile(r'Virtual Try-On|Augmented Reality', re.I)):
    p = ar_btn.find_parent('a')
    if p:
        p['href'] = 'festival-ar.html'

catalog_inner = catalog_main.find('div')
catalog_html = get_head("Shop Apothecary & Clinical Formulations | Purevia Botanicals", "shop")
catalog_html += get_header("shop")
catalog_html += f'<main class="w-full pt-28 bg-surface min-h-[calc(100vh-16rem)]">{str(catalog_inner)}</main>'
catalog_html += get_footer_and_drawers()

with open('catalog.html', 'w') as f:
    f.write(catalog_html)
print("catalog.html created successfully!")

# --- 3. BUILD product.html ---
print("Building product.html...")
pdp_soup = BeautifulSoup(open('stitch_screens/product_detail.html').read(), 'html.parser')
pdp_main = pdp_soup.find('main')
pdp_inner = pdp_main.find('div')

# Wire Add to Ritual button
pdp_add_btn = pdp_inner.find('button', string=re.compile(r'Add to Ritual Bag|shopping_bag', re.I))
if pdp_add_btn:
    pdp_add_btn['data-quick-add'] = 'true'
    pdp_add_btn['data-id'] = 'wild-rose-30ml'
    pdp_add_btn['data-name'] = 'Wild Rose & Niacinamide Botanical Radiance Serum'
    pdp_add_btn['data-price'] = '849'
    pdp_add_btn['data-size'] = '30ml Glass Pipette'

# Wire Launch AR button to festival-ar.html
ar_pdp_btn = pdp_inner.find('button', id='open-ar-btn')
if ar_pdp_btn:
    ar_pdp_btn['onclick'] = "window.location.href='festival-ar.html';"

product_html = get_head("Wild Rose & Niacinamide Radiance Serum | Purevia Botanicals", "product")
product_html += get_header("product")
product_html += f'<main class="w-full pt-28 bg-surface min-h-[calc(100vh-16rem)]">{str(pdp_inner)}</main>'

# Add PDP interactive script (volume selector, shade selector, tabs)
pdp_script = """
<script>
  function selectThumbnail(index, element) {
    document.querySelectorAll('.thumb-btn').forEach(btn => {
      btn.classList.remove('ring-2', 'ring-primary');
      btn.classList.add('ring-0', 'opacity-80');
    });
    element.classList.remove('ring-0', 'opacity-80');
    element.classList.add('ring-2', 'ring-primary');
    
    const mainImg = document.getElementById('main-product-display');
    if (mainImg) {
      mainImg.style.opacity = '0.7';
      setTimeout(() => { mainImg.style.opacity = '1'; }, 150);
    }
  }

  function setShade(name, element) {
    const el = document.getElementById('current-shade-name');
    if (el) el.textContent = name;
    document.querySelectorAll('.shade-pill').forEach(btn => {
      btn.classList.remove('ring-2', 'ring-primary', 'scale-110');
      btn.innerHTML = '';
    });
    element.classList.add('ring-2', 'ring-primary', 'scale-110');
    element.innerHTML = '<span class=\"material-symbols-outlined text-[14px] text-primary font-bold\">check</span>';
  }

  function switchTab(tabId, element) {
    document.querySelectorAll('.pdp-tab').forEach(tab => {
      tab.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
      tab.classList.add('bg-surface', 'text-on-surface-variant');
    });
    element.classList.remove('bg-surface', 'text-on-surface-variant');
    element.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');

    document.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.add('hidden');
    });
    const target = document.getElementById('tab-' + tabId);
    if(target) target.classList.remove('hidden');
  }

  function setVolume(volume, price, btn) {
    document.querySelectorAll('.volume-selector-btn').forEach(b => {
      b.classList.remove('border-primary', 'bg-surface-container-low');
      b.classList.add('border-surface-container-high');
    });
    btn.classList.add('border-primary', 'bg-surface-container-low');
    const priceDisplay = document.getElementById('product-price-display');
    if (priceDisplay) priceDisplay.textContent = '₹' + price;
  }
</script>
"""

product_html += pdp_script
product_html += get_footer_and_drawers()

with open('product.html', 'w') as f:
    f.write(product_html)
print("product.html created successfully!")

# --- 4. BUILD festival-ar.html ---
print("Building festival-ar.html...")
ar_soup = BeautifulSoup(open('stitch_screens/festival_ar.html').read(), 'html.parser')
ar_main = ar_soup.find('main')
ar_inner = ar_main.find('div')

# Wire coupon copy
ar_html = get_head("Festival Offer & Live Botanical AR Mirror | Purevia Botanicals", "ar")
ar_html += get_header("ar")
ar_html += f'<main class="w-full pt-28 bg-surface min-h-[calc(100vh-16rem)]">{str(ar_inner)}</main>'

# Add AR Try-on interactivity script (Slider dragging, shade swatches, split/full toggle)
ar_script = """
<script>
  // Coupon Copy Interaction
  const copyBtn = document.getElementById('copyCodeBtn');
  const promoText = document.getElementById('promoCodeText');
  const copyStatus = document.getElementById('copyStatus');
  const copyIcon = document.getElementById('copyIcon');

  if (copyBtn && promoText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(promoText.innerText).then(() => {
        if(copyStatus) copyStatus.innerText = 'Copied!';
        if(copyIcon) copyIcon.innerText = 'done';
        showToast('Coupon FESTIVE25 copied to clipboard! Enjoy 25% off.');
        setTimeout(() => {
          if(copyStatus) copyStatus.innerText = 'Copy';
          if(copyIcon) copyIcon.innerText = 'content_copy';
        }, 2200);
      }).catch(() => {
        showToast('Coupon FESTIVE25 copied!');
      });
    });
  }

  // Interactive AR Shade Try-On & Comparison Slider
  const container = document.querySelector('.aspect-\\\\[4\\\\/3\\\\], .aspect-\\\\[16\\\\/10\\\\]') || document.getElementById('appliedShadeContainer')?.parentElement;
  const appliedContainer = document.getElementById('appliedShadeContainer');
  const sliderHandle = document.getElementById('sliderHandle');
  const tintOverlay = document.getElementById('tintOverlay');

  let isDragging = false;

  function updateSliderPosition(clientX) {
    if (!container || !appliedContainer || !sliderHandle) return;
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = (x / rect.width) * 100;
    appliedContainer.style.width = percent + '%';
    sliderHandle.style.left = percent + '%';
  }

  if (container) {
    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSliderPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updateSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch support for mobile devices
    container.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) updateSliderPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches[0]) return;
      updateSliderPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // Split / Full View Buttons
  const toggleSplitBtn = document.getElementById('toggleSplitBtn');
  const toggleFullBtn = document.getElementById('toggleFullBtn');

  if (toggleSplitBtn && toggleFullBtn) {
    toggleSplitBtn.addEventListener('click', () => {
      toggleSplitBtn.classList.add('bg-primary', 'text-on-primary');
      toggleSplitBtn.classList.remove('hover:text-primary');
      toggleFullBtn.classList.remove('bg-primary', 'text-on-primary');
      toggleFullBtn.classList.add('hover:text-primary');
      if (appliedContainer) appliedContainer.style.width = '50%';
      if (sliderHandle) {
        sliderHandle.style.left = '50%';
        sliderHandle.classList.remove('hidden');
      }
    });

    toggleFullBtn.addEventListener('click', () => {
      toggleFullBtn.classList.add('bg-primary', 'text-on-primary');
      toggleFullBtn.classList.remove('hover:text-primary');
      toggleSplitBtn.classList.remove('bg-primary', 'text-on-primary');
      toggleSplitBtn.classList.add('hover:text-primary');
      if (appliedContainer) appliedContainer.style.width = '100%';
      if (sliderHandle) sliderHandle.classList.add('hidden');
    });
  }

  // Shade Buttons Switching
  const shadeBtns = document.querySelectorAll('.shade-btn');
  const shadeTitle = document.getElementById('currentShadeTitle');
  const shadeDesc = document.getElementById('currentShadeDesc');
  const shadePrice = document.getElementById('currentShadePrice');

  shadeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      shadeBtns.forEach(b => {
        b.classList.remove('active-shade');
        const wrap = b.querySelector('div');
        if (wrap) {
          wrap.classList.remove('bg-tertiary-fixed', 'shadow-md');
          wrap.classList.add('bg-transparent');
        }
        const span = b.querySelector('span');
        if (span) {
          span.classList.remove('text-tertiary-fixed', 'font-bold');
          span.classList.add('text-inverse-on-surface');
        }
      });

      btn.classList.add('active-shade');
      const wrap = btn.querySelector('div');
      if (wrap) {
        wrap.classList.remove('bg-transparent');
        wrap.classList.add('bg-tertiary-fixed', 'shadow-md');
      }
      const span = btn.querySelector('span');
      if (span) {
        span.classList.add('text-tertiary-fixed', 'font-bold');
        span.classList.remove('text-inverse-on-surface');
      }

      const hex = btn.getAttribute('data-hex') || '#C85A32';
      const name = btn.getAttribute('data-shade-name') || '02 Saffron Terracotta';
      const desc = btn.getAttribute('data-desc') || 'Organic Beetroot & Saffron';
      const price = btn.getAttribute('data-price') || '₹599';

      if (tintOverlay) tintOverlay.style.backgroundColor = hex;
      if (shadeTitle) shadeTitle.innerText = name;
      if (shadeDesc) shadeDesc.innerText = desc;
      if (shadePrice) shadePrice.innerText = price;
    });
  });

  // Reset Look Button
  const resetARBtn = document.getElementById('resetARBtn');
  if (resetARBtn) {
    resetARBtn.addEventListener('click', () => {
      if (appliedContainer) appliedContainer.style.width = '0%';
      if (sliderHandle) sliderHandle.style.left = '0%';
      showToast('Simulation reset to Natural Baseline');
    });
  }

  // Add Shade to Ritual Bag
  const addShadeBtn = document.getElementById('addShadeToBagBtn') || document.getElementById('addShadeText')?.parentElement;
  if (addShadeBtn) {
    addShadeBtn.addEventListener('click', () => {
      const activeBtn = document.querySelector('.shade-btn.active-shade') || document.querySelector('.shade-btn');
      const name = activeBtn ? activeBtn.getAttribute('data-shade-name') : 'Saffron Terracotta Tint';
      const price = activeBtn ? activeBtn.getAttribute('data-price').replace('₹', '') : '599';
      addToCart({
        id: 'tint-' + name.toLowerCase().replace(/\\s+/g, '-'),
        name: 'Botanical Velvet Lip & Cheek Tint (' + name + ')',
        size: '15ml Glass Pot',
        price: Number(price) || 599,
        quantity: 1,
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDa91uX1qI4Z1y5G37W11l6Qo3H5F7a-jA9q_C00qJ6P6oYJ7lQyN90oYdK_HkM-0wEwz_pQY6K1uA7wN3gC8e0aYd6M6t9KqA0xLqO5'
      });
    });
  }
</script>
"""

ar_html += ar_script
ar_html += get_footer_and_drawers()

with open('festival-ar.html', 'w') as f:
    f.write(ar_html)
print("festival-ar.html created successfully!")

# --- 5. BUILD admin.html ---
print("Building admin.html...")
admin_html = get_head("Store Owner & Omnichannel Dispatch Desk | Purevia Botanicals", "admin")
admin_html += get_header("admin")

admin_main_content = """
<main class="w-full pt-28 pb-16 bg-surface min-h-[calc(100vh-16rem)]">
  <div class="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-8">
    
    <!-- Admin Hero & Hub Status Banner -->
    <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl border border-surface-container-high/80 shadow-[0_4px_20px_-2px_rgba(49,78,53,0.04)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div class="space-y-2">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-[11px] font-bold uppercase tracking-wider">Omnichannel Sync Desk</span>
          <span class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-label-sm text-[12px] font-semibold border border-emerald-200">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Blinkit Indiranagar Hub #BLR-082 • Live (42ms)</span>
          </span>
        </div>
        <h1 class="font-headline-lg text-[28px] md:text-[34px] font-bold text-primary tracking-tight">Greenway Sanctuary Store & Dark Store Console</h1>
        <p class="font-body-md text-on-surface-variant max-w-2xl text-[14px] md:text-[15px]">
          Live order fulfillment, SKU safety thresholds, BOPIS (Buy Online, Pick Up In Store) queue, and automated Blinkit 10-minute dispatch syncing.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <button onclick="showToast('Catalog & inventory synced across Blinkit & Instamart! ⚡');" class="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-[13px] font-semibold hover:bg-primary-container transition-all flex items-center gap-2 shadow-sm">
          <span class="material-symbols-outlined text-[18px]">sync</span>
          <span>Sync Stock Now</span>
        </button>
        <button onclick="showToast('Dispatch manifest generated and sent to thermal printer!');" class="px-4 py-2.5 rounded-full border border-surface-container-high bg-surface-container-low text-on-surface font-label-md text-[13px] font-semibold hover:bg-surface-container-high transition-colors flex items-center gap-1.5">
          <span class="material-symbols-outlined text-[18px]">print</span>
          <span>Print Manifest</span>
        </button>
      </div>
    </div>

    <!-- 4 Key Performance Metrics -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <div class="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-md text-[12px] font-bold uppercase tracking-wider">Today's Revenue</span>
          <span class="p-2 rounded-full bg-primary/10 text-primary">
            <span class="material-symbols-outlined text-[20px]">payments</span>
          </span>
        </div>
        <div class="font-headline-lg text-[30px] font-bold text-primary">₹1,48,250</div>
        <div class="flex items-center gap-1 text-[12px] font-semibold text-emerald-700">
          <span class="material-symbols-outlined text-[16px]">trending_up</span>
          <span>+24.8% Festive Surge</span>
        </div>
      </div>

      <div class="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-md text-[12px] font-bold uppercase tracking-wider">Active Order Queue</span>
          <span class="p-2 rounded-full bg-secondary-container text-on-secondary-container">
            <span class="material-symbols-outlined text-[20px]">local_shipping</span>
          </span>
        </div>
        <div class="font-headline-lg text-[30px] font-bold text-primary">18 Orders</div>
        <div class="flex items-center gap-2 text-[12px] text-on-surface-variant font-medium">
          <span class="text-primary font-bold">11 Blinkit 10m</span> • <span>7 In-Store BOPIS</span>
        </div>
      </div>

      <div class="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-md text-[12px] font-bold uppercase tracking-wider">Avg Pack & Dispatch</span>
          <span class="p-2 rounded-full bg-amber-50 text-amber-800">
            <span class="material-symbols-outlined text-[20px]">timer</span>
          </span>
        </div>
        <div class="font-headline-lg text-[30px] font-bold text-primary">6.4 Mins</div>
        <div class="flex items-center gap-1 text-[12px] font-semibold text-emerald-700">
          <span class="material-symbols-outlined text-[16px]">check_circle</span>
          <span>SLA Met (< 10 mins target)</span>
        </div>
      </div>

      <div class="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-md text-[12px] font-bold uppercase tracking-wider">Inventory Health</span>
          <span class="p-2 rounded-full bg-rose-50 text-rose-800">
            <span class="material-symbols-outlined text-[20px]">warning</span>
          </span>
        </div>
        <div class="font-headline-lg text-[30px] font-bold text-primary">3 Alerts</div>
        <div class="flex items-center gap-1 text-[12px] font-semibold text-rose-700">
          <span>Kumkumadi Elixir Low (4 units left)</span>
        </div>
      </div>
    </div>

    <!-- Active Orders Queue Table -->
    <div class="bg-surface-container-lowest rounded-2xl border border-surface-container-high/80 overflow-hidden shadow-sm">
      <div class="p-5 md:p-6 border-b border-surface-container-high/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="font-headline-sm text-[20px] font-bold text-primary">Live Fulfillment Queue</h2>
          <p class="font-body-sm text-[13px] text-on-surface-variant">Incoming orders mapped between Greenway Sanctuary boutique shelf and Blinkit hub.</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[12px] font-semibold">Auto-Refresh 15s</span>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left font-body-sm text-[13px]">
          <thead class="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
            <tr>
              <th class="py-3 px-6">Order ID</th>
              <th class="py-3 px-6">Customer & Channel</th>
              <th class="py-3 px-6">Items Ordered</th>
              <th class="py-3 px-6">Total Amount</th>
              <th class="py-3 px-6">Fulfillment Mode</th>
              <th class="py-3 px-6">Status</th>
              <th class="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container-high/50 text-on-surface">
            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-bold text-primary">#PB-8942</td>
              <td class="py-4 px-6">
                <div class="font-semibold text-on-surface">Aarav K.</div>
                <div class="text-[11px] text-on-surface-variant">Blinkit Express App</div>
              </td>
              <td class="py-4 px-6">
                <div>Wild Rose Radiance Serum (30ml) × 1</div>
                <div class="text-[11px] text-on-surface-variant">Rose Quartz Gua Sha × 1</div>
              </td>
              <td class="py-4 px-6 font-bold text-primary">₹849</td>
              <td class="py-4 px-6">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold text-[11px]">
                  <span class="material-symbols-outlined text-[13px]">bolt</span>
                  Blinkit 10m
                </span>
              </td>
              <td class="py-4 px-6">
                <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px]">Packing (3m elapsed)</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="this.textContent='Dispatched!'; this.className='px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-bold'; showToast('Order #PB-8942 handed to Blinkit Rider!');" class="px-3 py-1 rounded-full bg-primary text-on-primary hover:bg-primary-container text-[12px] font-semibold transition-colors">
                  Hand to Rider
                </button>
              </td>
            </tr>

            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-bold text-primary">#PB-8941</td>
              <td class="py-4 px-6">
                <div class="font-semibold text-on-surface">Meera Singhania</div>
                <div class="text-[11px] text-on-surface-variant">Online Web Store</div>
              </td>
              <td class="py-4 px-6">
                <div>The Sovereign Festive Hamper × 1</div>
                <div class="text-[11px] text-on-surface-variant">Vedic Kajal Black × 1</div>
              </td>
              <td class="py-4 px-6 font-bold text-primary">₹3,098</td>
              <td class="py-4 px-6">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
                  <span class="material-symbols-outlined text-[13px]">storefront</span>
                  In-Store Pickup (BOPIS)
                </span>
              </td>
              <td class="py-4 px-6">
                <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">Ready on Counter</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="showToast('SMS & WhatsApp notification sent to customer!');" class="px-3 py-1 rounded-full border border-surface-container-high hover:bg-surface-container-high text-[12px] font-semibold transition-colors">
                  Notify Meera
                </button>
              </td>
            </tr>

            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-bold text-primary">#PB-8940</td>
              <td class="py-4 px-6">
                <div class="font-semibold text-on-surface">Pooja Deshmukh</div>
                <div class="text-[11px] text-on-surface-variant">Blinkit Express App</div>
              </td>
              <td class="py-4 px-6">
                <div>Saffron Radiance Night Elixir × 1</div>
                <div class="text-[11px] text-on-surface-variant">Gotu Kola Eye Nectar × 1</div>
              </td>
              <td class="py-4 px-6 font-bold text-primary">₹2,148</td>
              <td class="py-4 px-6">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold text-[11px]">
                  <span class="material-symbols-outlined text-[13px]">bolt</span>
                  Blinkit 10m
                </span>
              </td>
              <td class="py-4 px-6">
                <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">Delivered (7m)</span>
              </td>
              <td class="py-4 px-6 text-right">
                <span class="text-on-surface-variant text-[12px]">Completed</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Live SKU Inventory & Quick Commerce Stock Matrix -->
    <div class="bg-surface-container-lowest rounded-2xl border border-surface-container-high/80 overflow-hidden shadow-sm">
      <div class="p-5 md:p-6 border-b border-surface-container-high/60 flex items-center justify-between">
        <div>
          <h2 class="font-headline-sm text-[20px] font-bold text-primary">SKU Inventory & Dark Store Stock Matrix</h2>
          <p class="font-body-sm text-[13px] text-on-surface-variant">Live stock synced with Blinkit dark store inventory and Greenway boutique shelves.</p>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left font-body-sm text-[13px]">
          <thead class="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
            <tr>
              <th class="py-3 px-6">SKU Formulation</th>
              <th class="py-3 px-6">Blinkit Dark Store Stock</th>
              <th class="py-3 px-6">Boutique Shelf Stock</th>
              <th class="py-3 px-6">Safety Threshold</th>
              <th class="py-3 px-6">Live Blinkit Channel Sync</th>
              <th class="py-3 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container-high/50 text-on-surface">
            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-semibold text-primary">
                Wild Rose & Niacinamide Radiance Serum (30ml)
              </td>
              <td class="py-4 px-6 font-bold text-emerald-700">42 Units</td>
              <td class="py-4 px-6">18 Units</td>
              <td class="py-4 px-6 text-on-surface-variant">10 Units</td>
              <td class="py-4 px-6">
                <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">ACTIVE SYNC</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="showToast('Restock order placed with Jaipur Laboratory!');" class="text-primary hover:underline font-bold text-[12px]">Restock</button>
              </td>
            </tr>

            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-semibold text-primary">
                Kumkumadi 24K Royal Elixir (30ml)
              </td>
              <td class="py-4 px-6 font-bold text-rose-700">4 Units (Critical)</td>
              <td class="py-4 px-6">3 Units</td>
              <td class="py-4 px-6 text-on-surface-variant">10 Units</td>
              <td class="py-4 px-6">
                <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[11px] font-bold">LOW STOCK BUFFER</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="showToast('Urgent restock batch requested from Jaipur Lab!');" class="text-rose-700 hover:underline font-bold text-[12px]">Emergency Restock</button>
              </td>
            </tr>

            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-semibold text-primary">
                The Sovereign Festive Radiance Hamper
              </td>
              <td class="py-4 px-6 font-bold text-emerald-700">26 Units</td>
              <td class="py-4 px-6">14 Units</td>
              <td class="py-4 px-6 text-on-surface-variant">5 Units</td>
              <td class="py-4 px-6">
                <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">ACTIVE SYNC</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="showToast('Stock count verified.');" class="text-primary hover:underline font-bold text-[12px]">Audit</button>
              </td>
            </tr>

            <tr class="hover:bg-surface-container-low/50 transition-colors">
              <td class="py-4 px-6 font-semibold text-primary">
                Botanical Velvet Lip & Cheek Tint (Saffron Terracotta)
              </td>
              <td class="py-4 px-6 font-bold text-emerald-700">38 Units</td>
              <td class="py-4 px-6">22 Units</td>
              <td class="py-4 px-6 text-on-surface-variant">8 Units</td>
              <td class="py-4 px-6">
                <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">ACTIVE SYNC</span>
              </td>
              <td class="py-4 px-6 text-right">
                <button onclick="showToast('Stock count verified.');" class="text-primary hover:underline font-bold text-[12px]">Audit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</main>
"""

admin_html += admin_main_content
admin_html += get_footer_and_drawers()

with open('admin.html', 'w') as f:
    f.write(admin_html)
print("admin.html created successfully!")

print("All 5 website pages created and linked successfully!")
