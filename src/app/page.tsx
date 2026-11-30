import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import ComboCard from "@/components/ComboCard";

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
                Handcrafted clean botanicals, clinically formulated for radiant resilience. Enjoy same-day store pickup in 30 minutes and lightning-fast local doorstep delivery.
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
            <span className="material-symbols-outlined text-[15px] text-secondary">spa</span>
            <span>Complimentary Rose Quartz Gua Sha on orders above ₹2,499</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
            <span>100% Certified ECOCERT Organic Botanical Extraction</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-secondary">storefront</span>
            <span>In-Store Ayurvedic Consultations & Quick Pickup</span>
          </div>
        </div>
      </section>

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

      {/* 6. Greenway Sanctuary Storefront & Omnichannel Pickup */}
      <section className="w-full bg-surface-container-low py-6 md:py-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="p-4 sm:p-6 rounded-xl bg-surface-container-lowest border border-surface-container-high/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            <div className="lg:col-span-8 space-y-1.5">
              <div className="flex items-center gap-2 text-primary text-[10px] font-semibold uppercase tracking-wider">
                <span>Sanctuary Experience</span>
              </div>
              <h2 className="text-[19px] sm:text-[22px] font-bold text-primary">
                Visit the Greenway Sanctuary Store
              </h2>
              <p className="text-[12px] sm:text-[13px] text-on-surface-variant max-w-2xl leading-relaxed">
                Experience our Ayurvedic Skin Diagnostic Consultation Bar at Civil Lines, Jaipur. Try fresh small-batch formulations, bespoke botanical blending, and free in-store pickup within 30 minutes.
              </p>
              <div className="pt-0.5 flex flex-wrap gap-3.5 text-[11px] text-on-surface-variant font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[15px]">location_on</span>
                  <span>42 Greenway Promenade, Civil Lines, Jaipur</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[15px]">schedule</span>
                  <span>Open Daily 10:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2">
              <Link
                href="/admin"
                className="w-full py-2 px-3.5 rounded-full bg-primary text-on-primary font-semibold text-[11px] text-center hover:bg-primary-container transition-all shadow-xs"
              >
                Store & Stock Desk →
              </Link>
              <Link
                href="/festival-ar"
                className="w-full py-1.5 px-3.5 rounded-full border border-surface-container-high text-primary font-medium text-[11px] text-center hover:bg-surface-container-low transition-colors"
              >
                Try AR Color Mirror First
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
