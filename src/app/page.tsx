import React from "react";
import Link from "next/link";
import { getCachedProducts } from "@/lib/cache";
import ComboCard from "@/components/ComboCard";

export default async function HomePage() {
  const products = await getCachedProducts();
  const featuredCombos = products.filter((p) => p.featured || p.category === "Festive");

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative w-full bg-surface py-12 md:py-20 lg:py-24 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/70 text-on-secondary-container text-[12px] font-medium tracking-wide">
                <span>Autumn Solstice Harvest Edit</span>
              </div>

              <h1 className="font-editorial text-[36px] sm:text-[50px] lg:text-[58px] font-medium text-primary tracking-tight leading-[1.12]">
                Pure Beauty, <br />
                <span className="italic font-normal text-secondary">Sourced From Nature.</span>
              </h1>

              <p className="text-[16px] sm:text-[17px] text-on-surface-variant max-w-xl leading-relaxed">
                Clinically formulated botanical alchemy. Wild-harvested Himalayan herbs united with cellular peptide science and cold-pressed in biophotonic miron glass.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/festival-ar"
                  className="px-6 py-3.5 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all shadow-xs flex items-center gap-2"
                >
                  <span>Shop The Festive Edit</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>

                <Link
                  href="/festival-ar"
                  className="px-5 py-3.5 rounded-full border border-surface-container-high text-primary font-semibold text-[13px] hover:bg-surface-container-low transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                  <span>Try AR Mirror</span>
                </Link>
              </div>

              {/* Express Credentials - Clean single row */}
              <div className="pt-6 border-t border-surface-container-high/60 flex flex-wrap items-center gap-y-2 gap-x-6 text-[12px] text-on-surface-variant font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">bolt</span>
                  <span>10-Min Blinkit Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                  <span>100% Cold-Pressed Organic</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">cruelty_free</span>
                  <span>ECOCERT Certified</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[380px] bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container-high/80 shadow-sm">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                  <img
                    src="/images/botanical-82f3b6e4e3.jpg"
                    alt="Wild Rose & Niacinamide Radiance Serum"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider block">
                    Featured Formulation
                  </span>
                  <h3 className="text-[16px] font-semibold text-primary leading-snug">
                    Wild Rose & Niacinamide Cellular Serum
                  </h3>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[16px] font-bold text-primary">₹849 <span className="text-[12px] line-through text-outline font-normal">₹1,099</span></span>
                    <Link
                      href="/product"
                      className="text-[12px] font-semibold text-primary hover:underline flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Marquee Ticker */}
      <section className="w-full bg-surface-container-low py-3 border-b border-surface-container-high/60 overflow-hidden">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee text-[13px] font-medium text-primary">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary">bolt</span>
            <span>10-Minute Delivery via Blinkit in Select Hubs</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-secondary">spa</span>
            <span>Complimentary Rose Quartz Gua Sha on orders above ₹2,499</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
            <span>100% Certified ECOCERT Organic Botanical Extraction</span>
          </div>
          <span className="text-outline/40">•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-secondary">storefront</span>
            <span>In-Store Ayurvedic Consultations & Quick Pickup</span>
          </div>
        </div>
      </section>

      {/* 3. Explore by Category */}
      <section className="w-full bg-surface py-14 md:py-20 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-secondary uppercase tracking-widest block">Apothecary Collection</span>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-medium text-primary tracking-tight">
                Explore by Category
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-primary font-semibold text-[13px] hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View All Formulations</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Card 1 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-3"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-de1d47be1b.jpg"
                  alt="Facial Elixirs"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-primary group-hover:text-primary-container transition-colors">
                  Facial Elixirs & Nectars
                </h3>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">Deep cellular repair, lipid barrier fortification, and saffron glow.</p>
              </div>
            </Link>

            {/* Category Card 2 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-3"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-8b2999f8b2.jpg"
                  alt="Active Mists"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-primary group-hover:text-primary-container transition-colors">
                  Active Hydrosol Mists
                </h3>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">Steam-distilled vetiver roots, Kannauj rose water, and microbiome toners.</p>
              </div>
            </Link>

            {/* Category Card 3 */}
            <Link
              href="/catalog?category=Haircare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-3"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-5048881a72.jpg"
                  alt="Scalp Therapies"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-primary group-hover:text-primary-container transition-colors">
                  Scalp & Hair Therapies
                </h3>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">Ancient Bhringraj, Rosemary leaf, and AnaGain pea sprout follicle tonics.</p>
              </div>
            </Link>

            {/* Category Card 4 */}
            <Link
              href="/festival-ar"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 space-y-3"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-3644534024.jpg"
                  alt="Festive Hampers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-primary group-hover:text-primary-container transition-colors">
                  Festive Edits & Gift Boxes
                </h3>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">Limited edition gift hampers, Kansa wands, and plant mineral tints.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Curated Festive Combos & Bundles */}
      <section id="combos" className="w-full bg-surface-container-low py-14 md:py-20 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[11px] font-semibold text-secondary uppercase tracking-widest block">
              Limited Harvest Editions
            </span>
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-medium text-primary tracking-tight">
              Curated Festive Combos & Bundles
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Holistic ritual boxes calibrated for immediate cellular radiance and mindful gifting. Extra 15% off with code <strong className="text-primary font-bold">BOTANICAL15</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCombos.slice(0, 3).map((combo) => (
              <ComboCard key={combo.id} product={combo} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Founder & Formulator Spotlight */}
      <section className="w-full bg-surface py-14 md:py-20 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 max-w-[380px] mx-auto lg:mx-0 aspect-[4/5] rounded-2xl overflow-hidden shadow-sm border border-surface-container-high/60">
              <img
                src="/images/botanical-21a6e1bd73.jpg"
                alt="Dr. Ananya Sharma, Ayurvedic Biochemist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary-container/70 text-on-secondary-container text-[11px] font-semibold uppercase tracking-wider">
                Ethical Alchemy
              </span>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-medium text-primary tracking-tight leading-snug">
                Vedic Bio-Actives Powered by Modern Dermatology
              </h2>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                "Our ancestors understood that cellular rejuvenation requires living botanicals, not synthetic fillers. We wild-harvest each herb at peak potency during the lunar cycle, cold-pressing them within hours into ultraviolet-filtering miron glass."
              </p>
              <div className="pt-2">
                <div className="text-[16px] font-semibold text-primary">Dr. Ananya Sharma</div>
                <div className="text-[13px] text-on-surface-variant">Ayurvedic Biochemist & Cosmetic Scientist, Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Greenway Sanctuary Storefront & Omnichannel Pickup */}
      <section className="w-full bg-surface-container-low py-14 md:py-18">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="p-6 md:p-10 rounded-2xl bg-surface-container-lowest border border-surface-container-high/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-primary text-[11px] font-semibold uppercase tracking-wider">
                <span>Sanctuary Experience</span>
              </div>
              <h2 className="font-editorial text-[26px] md:text-[32px] font-medium text-primary">
                Visit the Greenway Sanctuary Store
              </h2>
              <p className="text-[14px] text-on-surface-variant max-w-2xl leading-relaxed">
                Experience our Ayurvedic Skin Diagnostic Consultation Bar at Civil Lines, Jaipur. Try fresh small-batch formulations, bespoke botanical blending, and free in-store pickup within 30 minutes.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-[12px] text-on-surface-variant font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[17px]">location_on</span>
                  <span>42 Greenway Promenade, Civil Lines, Jaipur</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[17px]">schedule</span>
                  <span>Open Daily 10:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/admin"
                className="w-full py-3 px-5 rounded-full bg-primary text-on-primary font-semibold text-[13px] text-center hover:bg-primary-container transition-all shadow-xs"
              >
                Store & Stock Desk →
              </Link>
              <Link
                href="/festival-ar"
                className="w-full py-2.5 px-5 rounded-full border border-surface-container-high text-primary font-semibold text-[13px] text-center hover:bg-surface-container-low transition-colors"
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
