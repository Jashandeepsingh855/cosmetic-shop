import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import ComboCard from "@/components/ComboCard";
import BlinkitStoreSection from "@/components/BlinkitStoreSection";
import ShopBoutiqueShowcase from "@/components/ShopBoutiqueShowcase";

export default async function HomePage() {
  const products = await getCachedProducts();
  const featuredCombos = products.filter((p) => p.featured || p.category === "Festive");

  return (
    <div className="flex flex-col w-full">
      {/* 1. Grand Editorial Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface py-8 sm:py-12 lg:py-16 border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Hero Content: Editorial & Value Prop */}
            <div className="lg:col-span-6 flex flex-col items-start z-10 space-y-4">
              <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full shadow-xs">
                <span className="material-symbols-outlined text-[16px] text-primary">eco</span>
                <span className="text-[11px] uppercase tracking-wider font-semibold">Vedic Science Meets Clinical Efficacy</span>
              </div>

              <h1 className="font-editorial text-[38px] sm:text-[50px] lg:text-[56px] text-primary tracking-tight leading-[1.08] mb-1">
                Pure Beauty <br />
                <span className="italic font-normal text-secondary">From Nature</span>
              </h1>

              <p className="text-[14px] sm:text-[15px] text-on-surface-variant max-w-xl leading-relaxed">
                Handcrafted clean botanicals, clinically formulated for radiant resilience. Visit our flagship sanctuary in Jaipur or enjoy lightning-fast 10-minute delivery via Blinkit.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/catalog"
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all shadow-md flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <span>Explore Festive Catalog</span>
                  <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                </Link>

                <Link
                  href="/festival-ar"
                  className="px-5 py-3 rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-[13px] transition-all shadow-xs flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[17px] text-tertiary">view_in_ar</span>
                  <span>Virtual AR Mirror</span>
                </Link>
              </div>

              {/* Quick Commerce & Boutique Quick-Links Strip */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#blinkit-store"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFE100] hover:bg-[#F4C430] text-black font-bold text-[12px] shadow-xs transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">bolt</span>
                  <span>Order on Blinkit (10-Min Delivery)</span>
                </a>
                <a
                  href="#flagship-sanctuary"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-high/70 hover:bg-surface-container-high text-primary font-medium text-[12px] transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">storefront</span>
                  <span>Visit Jaipur Sanctuary</span>
                </a>
              </div>

              {/* Trust Badges Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-surface-container-high/60 w-full text-center">
                <div className="flex flex-col items-center p-2 rounded-xl bg-surface-container-low/70">
                  <span className="material-symbols-outlined text-primary text-[22px] mb-0.5">spa</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-on-surface">Clean Actives</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-surface-container-low/70">
                  <span className="material-symbols-outlined text-primary text-[22px] mb-0.5">cruelty_free</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-on-surface">Cruelty-Free</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-surface-container-low/70">
                  <span className="material-symbols-outlined text-primary text-[22px] mb-0.5">science</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-on-surface">Paraben Free</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-surface-container-low/70">
                  <span className="material-symbols-outlined text-primary text-[22px] mb-0.5">water_drop</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-on-surface">Sulfate Free</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Artisan Product Tableau */}
            <div className="lg:col-span-6 relative">
              <div className="relative w-full aspect-[4/3] sm:aspect-[5/4] max-h-[380px] lg:max-h-[440px] rounded-2xl overflow-hidden shadow-xl border border-surface-container-high/80 bg-surface-container">
                <img
                  src="/images/botanical-4bf94aa5c1.jpg"
                  alt="Artisanal glass cosmetic bottles and luxury amber apothecary dropper serums"
                  className="w-full h-full object-cover"
                />
                {/* Floating Feature Pill Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-surface-container-lowest/90 backdrop-blur-md p-3 sm:p-3.5 rounded-xl shadow-lg border border-surface-container-high/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                  </div>
                  <div>
                    <p className="font-bold text-[12px] text-primary">Saffron &amp; Kumkumadi Glow Nectar</p>
                    <p className="text-[10px] text-on-surface-variant">Cold-pressed harvest batch № 48 · 99.4% Active Pure Botanicals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Marquee Ticker */}
      <section className="w-full bg-surface-container-low py-2.5 border-b border-surface-container-high/60 overflow-hidden">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee text-[12px] font-medium text-primary">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-primary">bolt</span>
            <span>10-Minute Delivery via Blinkit in Select Hubs</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-secondary">storefront</span>
            <span>Visit our Physical Flagship Boutique in Civil Lines, Jaipur</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
            <span>100% Certified ECOCERT Organic Botanical Extraction</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-secondary">spa</span>
            <span>In-Store Ayurvedic Consultations &amp; Quick 30-Min Pickup</span>
          </div>
        </div>
      </section>

      {/* 3. Blinkit 10-Minute Store Dispatch Section */}
      <BlinkitStoreSection />

      {/* 4. Inside Our Physical Sanctuary & Flagship Boutique Showcase */}
      <ShopBoutiqueShowcase />

      {/* 3. Explore by Category */}
      <section className="w-full bg-surface py-6 md:py-8 border-b border-surface-container">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-0.5">
              <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest block">Apothecary Collection</span>
              <h2 className="text-[20px] sm:text-[24px] font-bold text-primary tracking-tight">
                Explore by Category
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-primary font-semibold text-[12px] hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View All Formulations</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Category Card 1 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-2.5 sm:p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-1.5"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] max-h-[110px] sm:max-h-[130px] rounded-lg overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-de1d47be1b.jpg"
                  alt="Facial Elixirs"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[13px] sm:text-[14px] font-bold text-primary group-hover:text-primary-container transition-colors truncate">
                  Facial Elixirs & Nectars
                </h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Cellular repair, lipid barrier & saffron glow.</p>
              </div>
            </Link>

            {/* Category Card 2 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-2.5 sm:p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-1.5"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] max-h-[110px] sm:max-h-[130px] rounded-lg overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-8b2999f8b2.jpg"
                  alt="Active Mists"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[13px] sm:text-[14px] font-bold text-primary group-hover:text-primary-container transition-colors truncate">
                  Active Hydrosol Mists
                </h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Steam-distilled roots & Kannauj rose water.</p>
              </div>
            </Link>

            {/* Category Card 3 */}
            <Link
              href="/catalog?category=Haircare"
              className="group p-2.5 sm:p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-1.5"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] max-h-[110px] sm:max-h-[130px] rounded-lg overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-5048881a72.jpg"
                  alt="Scalp Therapies"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[13px] sm:text-[14px] font-bold text-primary group-hover:text-primary-container transition-colors truncate">
                  Scalp & Hair Therapies
                </h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Ancient Bhringraj & AnaGain tonics.</p>
              </div>
            </Link>

            {/* Category Card 4 */}
            <Link
              href="/festival-ar"
              className="group p-2.5 sm:p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-1.5"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] max-h-[110px] sm:max-h-[130px] rounded-lg overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-3644534024.jpg"
                  alt="Festive Hampers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[13px] sm:text-[14px] font-bold text-primary group-hover:text-primary-container transition-colors truncate">
                  Festive Edits & Gift Boxes
                </h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Heirloom sets & mineral plant tints.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Curated Festive Combos & Bundles */}
      <section id="combos" className="w-full bg-surface-container-low py-6 md:py-8 border-b border-surface-container">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-4 sm:space-y-5">
          <div className="text-center max-w-xl mx-auto space-y-0.5">
            <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest block">
              Limited Harvest Editions
            </span>
            <h2 className="text-[20px] sm:text-[24px] font-bold text-primary tracking-tight">
              Curated Festive Combos & Bundles
            </h2>
            <p className="text-[12px] sm:text-[13px] text-on-surface-variant">
              Holistic ritual boxes calibrated for immediate radiance. Extra 15% off with code <strong className="text-primary font-bold">BOTANICAL15</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
            {featuredCombos.slice(0, 3).map((combo) => (
              <ComboCard key={combo.id} product={combo} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Founder & Formulator Spotlight */}
      <section className="w-full bg-surface py-6 md:py-8 border-b border-surface-container">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-5 max-w-[240px] sm:max-w-[260px] mx-auto lg:mx-0 aspect-[4/5] rounded-xl overflow-hidden shadow-xs border border-surface-container-high/60">
              <img
                src="/images/botanical-21a6e1bd73.jpg"
                alt="Dr. Ananya Sharma, Ayurvedic Biochemist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary-container/80 text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">
                Ethical Alchemy
              </span>
              <h2 className="text-[20px] sm:text-[24px] font-bold text-primary tracking-tight leading-snug">
                Vedic Bio-Actives Powered by Modern Dermatology
              </h2>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                "Our ancestors understood that cellular rejuvenation requires living botanicals, not synthetic fillers. We wild-harvest each herb at peak potency during the lunar cycle, cold-pressing them within hours into ultraviolet-filtering miron glass."
              </p>
              <div className="pt-0.5">
                <div className="text-[14px] font-bold text-primary">Dr. Ananya Sharma</div>
                <div className="text-[11px] text-on-surface-variant">Ayurvedic Biochemist & Cosmetic Scientist, Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews & Clinical Proof */}
      <section className="w-full bg-surface py-8 sm:py-12 border-b border-surface-container">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider block">
              Verified Communal Experiences
            </span>
            <h2 className="font-editorial text-[26px] sm:text-[32px] font-medium text-primary tracking-tight">
              Stories of Holistic Transformation
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-1 text-tertiary text-center">
              <div className="flex text-amber-600">
                <span className="material-symbols-outlined text-[17px]">star</span>
                <span className="material-symbols-outlined text-[17px]">star</span>
                <span className="material-symbols-outlined text-[17px]">star</span>
                <span className="material-symbols-outlined text-[17px]">star</span>
                <span className="material-symbols-outlined text-[17px]">star</span>
              </div>
              <span className="text-[13px] text-primary font-bold whitespace-nowrap">4.92 / 5</span>
              <span className="text-[12px] text-on-surface-variant whitespace-nowrap">(4,800+ Verified Rituals)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {/* Review 1 */}
            <div className="bg-surface-container-low rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-surface-container-high/60 shadow-xs hover-lift transition-all">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-600">
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                  </div>
                  <span className="bg-surface-container-lowest text-primary text-[10px] font-semibold px-2 py-0.5 rounded-full border border-surface-container-high/60">
                    Sensitive &amp; Reactive
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-primary leading-snug">
                  "Calmed my hormonal redness within 10 days"
                </h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  "The Kumkumadi Radiance Nectar is completely non-sticky. My barrier was compromised from synthetic peels, and this restored my natural dewiness without clogging pores."
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-surface-container-high/60 flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-primary">Meera Sengupta</p>
                  <p className="text-[10px] text-on-surface-variant">Verified Buyer · Jaipur Store</p>
                </div>
                <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-surface-container-low rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-surface-container-high/60 shadow-xs hover-lift transition-all">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-600">
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                  </div>
                  <span className="bg-surface-container-lowest text-primary text-[10px] font-semibold px-2 py-0.5 rounded-full border border-surface-container-high/60">
                    Acne-Prone
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-primary leading-snug">
                  "Delivered via Blinkit in literally 8 minutes!"
                </h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  "Needed the Clarifying Neem wash before traveling for a wedding. Placed an order and it was at my doorstep in minutes. Efficacy is unmatched—so soothing and fresh."
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-surface-container-high/60 flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-primary">Rohan Kapadia</p>
                  <p className="text-[10px] text-on-surface-variant">Verified Buyer · Express Delivery</p>
                </div>
                <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-surface-container-low rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-surface-container-high/60 shadow-xs hover-lift transition-all">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-600">
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                    <span className="material-symbols-outlined text-[16px]">star</span>
                  </div>
                  <span className="bg-surface-container-lowest text-primary text-[10px] font-semibold px-2 py-0.5 rounded-full border border-surface-container-high/60">
                    Mature / Dry Skin
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-primary leading-snug">
                  "The festive bridal bundle is worth every rupee"
                </h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  "Gifted this to my sister and ended up buying one for myself. The dark biophotonic violet miron glass bottles keep the natural extracts so fresh, fragrant, and active."
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-surface-container-high/60 flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-primary">Sunita Nair</p>
                  <p className="text-[10px] text-on-surface-variant">Verified Buyer · Store Pickup</p>
                </div>
                <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Instagram & Community Photos and Videos Gallery */}
      <section className="w-full bg-surface-container-low py-8 sm:py-12 border-b border-surface-container">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary block">
                Join The Botanical Circle
              </span>
              <h2 className="font-editorial text-[24px] sm:text-[30px] font-medium text-primary tracking-tight mt-0.5">
                @pureviabotanicals on Instagram
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Follow Ritual Stories</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Post 1: Video Reel */}
            <div className="relative aspect-square rounded-xl overflow-hidden group shadow-xs bg-surface-container border border-surface-container-high/60">
              <img
                src="/images/botanical-5ca09820b9.jpg"
                alt="Woman gently applying facial elixir in sunset glow"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1 p-2">
                <span className="material-symbols-outlined text-[32px]">play_circle</span>
                <span className="text-[11px] font-semibold">Sunset Glow Reel</span>
              </div>
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px]">movie</span>
                <span>Reel</span>
              </div>
            </div>

            {/* Post 2: Photo */}
            <div className="relative aspect-square rounded-xl overflow-hidden group shadow-xs bg-surface-container border border-surface-container-high/60">
              <img
                src="/images/botanical-646b7b48fd.jpg"
                alt="Unboxing sustainable festive ritual package"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1 p-2">
                <span className="material-symbols-outlined text-[30px]">favorite</span>
                <span className="text-[11px] font-semibold">4.8k Likes</span>
              </div>
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px]">photo</span>
                <span>Post</span>
              </div>
            </div>

            {/* Post 3: Photo */}
            <div className="relative aspect-square rounded-xl overflow-hidden group shadow-xs bg-surface-container border border-surface-container-high/60">
              <img
                src="/images/botanical-1b09be274c.jpg"
                alt="Fresh organic saffron and turmeric root cold extraction"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1 p-2">
                <span className="material-symbols-outlined text-[30px]">photo_camera</span>
                <span className="text-[11px] font-semibold">Harvest № 48</span>
              </div>
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px]">photo</span>
                <span>Post</span>
              </div>
            </div>

            {/* Post 4: Video Reel */}
            <div className="relative aspect-square rounded-xl overflow-hidden group shadow-xs bg-surface-container border border-surface-container-high/60">
              <img
                src="/images/botanical-6ad64d5ebc.jpg"
                alt="Apothecary interior skin consultation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1 p-2">
                <span className="material-symbols-outlined text-[32px]">play_circle</span>
                <span className="text-[11px] font-semibold">Boutique Tour</span>
              </div>
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px]">movie</span>
                <span>Reel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Store Locator & Interactive Google Maps Section */}
      <section className="w-full bg-surface py-8 sm:py-12" id="store-locator">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="bg-surface-container-lowest rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xs border border-surface-container-high/80 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Store Information & Direct Contacts */}
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[15px] text-primary">store</span>
                  <span>Flagship Sanctuary Dispensary</span>
                </div>

                <h3 className="font-editorial text-[24px] sm:text-[30px] text-primary tracking-tight font-medium leading-snug">
                  Visit Greenway Sanctuary Store
                </h3>

                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  Step in for sensory botanical testing, complimentary skin Dosha diagnosis, and immediate 30-minute click-and-collect fulfillment.
                </p>

                <div className="space-y-2.5 pt-1 text-[12px] text-on-surface">
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">location_on</span>
                    <div>
                      <p className="font-bold">42 Greenway Promenade, Civil Lines</p>
                      <p className="text-on-surface-variant text-[11px]">Jaipur, RJ 302006 · Also in Indiranagar, Bangalore</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">schedule</span>
                    <div>
                      <p className="font-bold">Daily: 9:30 AM – 9:30 PM IST</p>
                      <p className="text-emerald-800 font-semibold text-[11px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                        <span>Store Open Now · Curbside Pickup Ready</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">call</span>
                    <div>
                      <p className="font-bold">+91 (0141) 287-4900 / +91 (80) 4122-8900</p>
                      <p className="text-on-surface-variant text-[11px]">Direct Apothecary Concierge</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href="https://maps.google.com/?q=Civil+Lines+Jaipur+Rajasthan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-full text-[12px] font-semibold transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[16px]">directions</span>
                    <span>Get Directions on Google Maps</span>
                  </a>

                  <a
                    href="tel:+911412874900"
                    className="bg-surface-container hover:bg-surface-container-high text-primary px-4 py-2 rounded-full text-[12px] font-semibold transition-all flex items-center gap-1.5 border border-surface-container-high"
                  >
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    <span>Call Store</span>
                  </a>
                </div>
              </div>

              {/* Interactive Google Map Embed */}
              <div className="lg:col-span-7 relative">
                <div className="relative w-full h-[280px] sm:h-[320px] md:h-[360px] rounded-2xl overflow-hidden border border-surface-container-high shadow-xs">
                  <iframe
                    src="https://maps.google.com/maps?q=Civil+Lines+Jaipur+Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    title="Greenway Sanctuary Store Google Maps Location"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Floating Live Pill */}
                  <div className="absolute top-3 right-3 bg-surface/95 backdrop-blur-md px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-surface-container-high pointer-events-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-primary">Live Dispensary Open (Ready in 30 Mins)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
