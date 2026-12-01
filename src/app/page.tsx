import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import ComboCard from "@/components/ComboCard";
import BlinkitStoreSection from "@/components/BlinkitStoreSection";
import ShopBoutiqueShowcase from "@/components/ShopBoutiqueShowcase";
import InstagramReelsSection from "@/components/InstagramReelsSection";

const CATEGORY_CIRCLES = [
  { href: "/catalog?category=creams", bg: "bg-[#fde8e4]", icon: "spa", label: "Creams & Lotions" },
  { href: "/catalog?category=haircare", bg: "bg-[#e3efe7]", icon: "shower", label: "Shampoos & Rinses" },
  { href: "/catalog?category=lipsticks", bg: "bg-[#fce4ec]", icon: "brush", label: "Lipsticks & Gloss" },
  { href: "/catalog?category=kajal", bg: "bg-[#e1f0fa]", icon: "visibility", label: "Kajal & Eye Makeup" },
  { href: "/catalog?category=haircare", bg: "bg-[#faedd9]", icon: "water_drop", label: "Hair Oils & Serums" },
  { href: "/festival-ar", bg: "bg-[#f4ebe1]", icon: "view_in_ar", label: "AR Shade Try-On" },
  { href: "/catalog", bg: "bg-surface-container-high", icon: "grid_view", label: "All Categories" },
];

export default async function HomePage() {
  const products = await getCachedProducts();
  const topPicks = products.slice(0, 5);

  return (
    <div className="flex flex-col w-full bg-surface">
      {/* 1. HERO SECTION: Warm Editorial Organic Minimalist (Stitch Design) */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 pt-3 sm:pt-8 pb-5 sm:pb-8">
        <div className="relative w-full overflow-hidden bg-surface-container-low rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-14 border border-outline-variant/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            {/* Left Content Column (Text below image on mobile, left on desktop) */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start gap-3 sm:gap-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase">
                <span className="material-symbols-outlined text-[14px] sm:text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  local_offer
                </span>
                <span>FESTIVE RETAIL DEALS LIVE</span>
              </div>

              <h1 className="font-headline-display text-[30px] sm:text-[48px] lg:text-[56px] font-medium text-primary leading-[1.1] tracking-[-0.02em]">
                Everyday Beauty &amp; Care,{" "}
                <span className="italic font-normal">at Your Counter</span>
              </h1>

              <p className="text-[13.5px] sm:text-[17px] text-on-surface-variant max-w-xl leading-relaxed">
                100% genuine creams, shampoos, lip shades, and daily cosmetics at guaranteed below-MRP rates. Fast 15-minute counter pickup, 10-min Blinkit delivery, or live AR shade testing.
              </p>

              {/* CTA Action Buttons: Clean 2-Row Mobile Grid -> Inline Desktop Row */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1 w-full sm:w-auto">
                <Link
                  href="/catalog"
                  className="col-span-2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary-container text-on-primary text-[13px] font-semibold shadow-md hover:bg-primary transition-all"
                >
                  <span>Explore Catalog</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>

                <Link
                  href="/festival-ar"
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-surface-container-lowest text-primary-container text-[11.5px] sm:text-[13px] font-semibold shadow-xs border border-outline-variant/40 hover:bg-surface-variant transition-colors"
                >
                  <span className="material-symbols-outlined text-secondary text-[17px] sm:text-[19px]">view_in_ar</span>
                  <span className="sm:hidden">AR Mirror</span>
                  <span className="hidden sm:inline">Live AR Shade Mirror</span>
                </Link>

                <a
                  href="#blinkit-store"
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#FFE100] hover:bg-[#F4C430] text-black text-[11.5px] sm:text-[12px] font-bold shadow-xs transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                  <span>Blinkit 10-Min</span>
                </a>
              </div>

              {/* Trust Badges Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-5 pt-2.5 sm:pt-3 w-full max-w-lg border-t border-outline-variant/30">
                <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[20px] shrink-0 mt-0.5 sm:mt-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface leading-tight">100% Original</span>
                    <span className="text-[9.5px] sm:text-[10px] font-medium text-outline leading-tight">Sealed Packs</span>
                  </div>
                </div>

                <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[20px] shrink-0 mt-0.5 sm:mt-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                    sell
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface leading-tight">Below MRP</span>
                    <span className="text-[9.5px] sm:text-[10px] font-medium text-outline leading-tight">Local Best Rate</span>
                  </div>
                </div>

                <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[20px] shrink-0 mt-0.5 sm:mt-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                    bolt
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] sm:text-[12px] font-semibold text-on-surface leading-tight">15-Min Ready</span>
                    <span className="text-[9.5px] sm:text-[10px] font-medium text-outline leading-tight">Counter Pickup</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column (Image on top on mobile, right on desktop) */}
            <div className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center">
              <div className="relative w-full max-w-md h-[230px] sm:h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden bg-surface-container-lowest shadow-[0_20px_40px_-15px_rgba(15,56,44,0.08)] flex items-center justify-center p-2 sm:p-3">
                {/* Floating Seasonal Discount Pill */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-primary-container text-on-primary px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-xl flex flex-col items-center">
                  <span className="text-[8px] sm:text-[9px] font-bold tracking-widest uppercase text-secondary-fixed">Special</span>
                  <span className="text-[14px] sm:text-[17px] font-bold leading-tight">UP TO 35%</span>
                  <span className="text-[8px] sm:text-[9px] font-semibold text-outline-variant">OFF MRP</span>
                </div>
                <img
                  src="/images/riddhi-1bb3377fb0.jpg"
                  alt="Curated everyday beauty essentials including cream jar, shampoo, lipstick, and serum"
                  className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY CIRCLE NAVIGATION (Balanced 2-Row Centered Mobile Wrap, Horizontal Desktop Row) */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 py-3 sm:py-6">
        <div className="flex flex-wrap justify-center sm:flex-nowrap sm:justify-between gap-x-2.5 gap-y-3 sm:gap-6 pb-2 pt-1">
          {CATEGORY_CIRCLES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group flex flex-col items-center gap-1.5 sm:gap-2 w-[78px] sm:w-auto sm:min-w-[84px] shrink-0"
            >
              <div
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${cat.bg} flex items-center justify-center text-primary-container shadow-xs group-hover:scale-105 group-hover:shadow-md transition-all duration-200`}
              >
                <span className="material-symbols-outlined text-[21px] sm:text-[26px]">{cat.icon}</span>
              </div>
              <span className="text-[10.5px] sm:text-[12px] font-semibold text-on-surface group-hover:text-primary transition-colors text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. TOP PICKS AT STORE COUNTER: 2-Column Mobile Grid -> 5-Column Desktop Grid */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 py-5 sm:py-8" id="store-picks">
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-1.5 min-w-0">
            <h2 className="font-headline-md text-[20px] sm:text-[28px] font-semibold text-primary tracking-tight leading-tight">
              Top Picks at Store Counter
            </h2>
            <span className="material-symbols-outlined text-secondary text-[18px] sm:text-[22px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1 text-[11.5px] sm:text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors shrink-0 whitespace-nowrap"
          >
            <span>See All</span>
            <span className="hidden sm:inline">Products</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-5">
          {topPicks.map((product) => (
            <ComboCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. 3-CARD PROMOTIONAL FEATURE BANNERS (Shade Bar & AR, 15-Min Pickup, Festival Hampers) */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 py-4 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
          {/* Card 1: Shade Bar + Virtual AR Mirror */}
          <div className="relative bg-surface-container-low rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-shadow group min-h-[160px] sm:min-h-[200px] border border-outline-variant/25">
            <div className="z-10 flex flex-col gap-1 max-w-[68%] sm:max-w-[66%]">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">In-Store &amp; Virtual AR</span>
              <h3 className="text-[17px] sm:text-[19px] font-semibold text-primary">Lipstick &amp; Shade Bar</h3>
              <p className="text-[11.5px] sm:text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">
                Test lip &amp; kajal shades live in our Virtual AR Mirror or at our sanitized counter mirror.
              </p>
              <Link
                href="/festival-ar"
                className="inline-flex items-center gap-1 text-[12px] font-bold text-primary mt-2 sm:mt-3 group-hover:translate-x-1 transition-transform"
              >
                <span>Open AR Shade Mirror</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
            <div className="absolute -right-2 -bottom-2 sm:-right-3 sm:-bottom-3 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden opacity-90 group-hover:scale-105 transition-transform duration-300">
              <img src="/images/riddhi-f13e5a8593.jpg" alt="Lipstick shade bar" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Card 2: Fast Pickup */}
          <div className="relative bg-[#e9f1ed] rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-shadow group min-h-[160px] sm:min-h-[200px]">
            <div className="z-10 flex flex-col gap-1 max-w-[68%] sm:max-w-[66%]">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Express Counter</span>
              <h3 className="text-[17px] sm:text-[19px] font-semibold text-primary">15-Min Quick Pickup</h3>
              <p className="text-[11.5px] sm:text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">
                Send a picture of your empty bottle or shopping list; we keep it packed ready.
              </p>
              <a
                href={
                  "https://wa.me/919876543210?text=" +
                  encodeURIComponent("Hello Riddhi Siddhi, here is my shopping list for 15-minute counter pickup.")
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-bold text-primary mt-2 sm:mt-3 group-hover:translate-x-1 transition-transform"
              >
                <span>Send List on WhatsApp</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
            <div className="absolute -right-2 -bottom-2 sm:-right-3 sm:-bottom-3 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden opacity-90 group-hover:scale-105 transition-transform duration-300">
              <img src="/images/riddhi-f7f1548118.jpg" alt="Quick pickup bag" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Card 3: Festival Beauty Hampers */}
          <div className="relative bg-[#faeedf] rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-shadow group min-h-[160px] sm:min-h-[200px]">
            <div className="z-10 flex flex-col gap-1 max-w-[68%] sm:max-w-[66%]">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Festive &amp; Bridal</span>
              <h3 className="text-[17px] sm:text-[19px] font-semibold text-primary">Festival Beauty Hampers</h3>
              <p className="text-[11.5px] sm:text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">
                Custom gift kits with everyday skincare &amp; cosmetics at wholesale discount rates.
              </p>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1 text-[12px] font-bold text-primary mt-2 sm:mt-3 group-hover:translate-x-1 transition-transform"
              >
                <span>View Hampers</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
            <div className="absolute -right-2 -bottom-2 sm:-right-3 sm:-bottom-3 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden opacity-90 group-hover:scale-105 transition-transform duration-300">
              <img src="/images/riddhi-9bacf8635e.jpg" alt="Festival hampers" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. BLINKIT 10-MINUTE DELIVERY FROM STORE */}
      <BlinkitStoreSection />

      {/* 6. PHYSICAL STORE GALLERY & GOOGLE MAPS LOCATOR */}
      <ShopBoutiqueShowcase />

      {/* 7. SOCIAL MEDIA INSTAGRAM REELS & STORE MOMENTS */}
      <InstagramReelsSection />

      {/* 8. LOVED BY NEIGHBORHOOD FAMILIES (3-Column Testimonials) */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 py-6 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2">
            <h2 className="font-headline-md text-[21px] sm:text-[28px] font-semibold text-primary tracking-tight">
              Loved by Neighborhood Families
            </h2>
            <span className="material-symbols-outlined text-secondary text-[19px] sm:text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              favorite
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface">
            <span className="font-bold whitespace-nowrap">4.9 / 5</span>
            <div className="flex text-secondary">
              {[...Array(5)].map((_, idx) => (
                <span key={idx} className="material-symbols-outlined text-[15px] sm:text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
            <span className="text-outline text-[11px] font-normal whitespace-nowrap">(520+ Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
          {/* Testimonial 1 */}
          <div className="bg-surface-container-lowest p-4 sm:p-6 rounded-2xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-3 sm:gap-4">
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant italic leading-relaxed">
              &ldquo;I used to doubt online stores for duplicate cosmetics. Riddhi Siddhi has been on Station Road for years. Every bottle and lipstick is 100% genuine sealed, and counter rates are cheaper than large supermarkets.&rdquo;
            </p>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container overflow-hidden shrink-0">
                <img src="/images/riddhi-480dab419e.jpg" alt="Sarah Mukherjee" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Sarah Mukherjee</span>
                  <span className="material-symbols-outlined text-secondary text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <span className="text-[11px] text-outline">Resident, Civil Lines</span>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-surface-container-lowest p-4 sm:p-6 rounded-2xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-3 sm:gap-4">
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant italic leading-relaxed">
              &ldquo;Their 15-minute WhatsApp pickup is a lifesaver! I simply send a snapshot of my shampoo and kajal before leaving college, and the packed bag with bill is ready at the billing counter when I reach.&rdquo;
            </p>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container overflow-hidden shrink-0">
                <img src="/images/riddhi-59a2456e83.jpg" alt="Priya Kapoor" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Priya Kapoor</span>
                  <span className="material-symbols-outlined text-secondary text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <span className="text-[11px] text-outline">Regular Shopper &amp; Student</span>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-surface-container-lowest p-4 sm:p-6 rounded-2xl shadow-xs border border-outline-variant/25 flex flex-col justify-between gap-3 sm:gap-4">
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant italic leading-relaxed">
              &ldquo;I source my bridal makeup and bulk parlor supplies exclusively from here. Genuine salon-grade products, fresh batch numbers, and always respectable pricing for regular beauty specialists.&rdquo;
            </p>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container overflow-hidden shrink-0">
                <img src="/images/riddhi-d24c3cfe97.jpg" alt="Anita Sharma" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Anita Sharma</span>
                  <span className="material-symbols-outlined text-secondary text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <span className="text-[11px] text-outline">Owner, Glamour Beauty Parlor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STORE COUNTER & WHATSAPP ACTION STRIP */}
      <section className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 md:px-10 pb-5 sm:pb-8">
        <div className="w-full bg-primary-container text-on-primary rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-5 shadow-lg">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary flex items-center justify-center text-secondary-fixed shrink-0">
              <span className="material-symbols-outlined text-[24px] sm:text-[30px]">store</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] sm:text-[20px] font-semibold text-on-primary">
                Shop No. 14, Station Road Market
              </span>
              <span className="text-[12px] sm:text-[14px] text-outline-variant">
                Open All 7 Days: 9:00 AM – 10:00 PM • Instant WhatsApp Dispatch
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0 w-full lg:w-auto">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-secondary-fixed">
              <span className="material-symbols-outlined text-[18px] sm:text-[19px]">phone_in_talk</span>
              <span>Helpline: +91 98765 43210</span>
            </div>
            <a
              href={
                "https://wa.me/919876543210?text=" +
                encodeURIComponent("Hello Riddhi Siddhi Cosmetics Store, I want to place an instant WhatsApp order.")
              }
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-surface text-primary text-[13px] font-semibold hover:bg-surface-variant transition-colors shadow-md"
            >
              <span className="material-symbols-outlined text-secondary text-[19px]">send</span>
              <span>Order Instantly on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
