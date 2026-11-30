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
      <section className="relative w-full overflow-hidden bg-surface py-12 md:py-20 lg:py-28 border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/80 text-on-secondary-container font-label-md text-[12px] font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span>Autumn Solstice Harvest Edit</span>
              </div>

              <h1 className="font-headline-lg text-[40px] sm:text-[54px] lg:text-[64px] font-bold text-primary tracking-tight leading-[1.08]">
                Pure Beauty <br />
                <span className="italic font-normal font-serif text-secondary">From Nature.</span>
              </h1>

              <p className="font-body-lg text-[16px] sm:text-[18px] text-on-surface-variant max-w-xl leading-relaxed">
                Clinically formulated botanical alchemy. Wild-harvested Himalayan botanicals united with cellular peptide science and cold-pressed in biophotonic miron glass.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/festival-ar"
                  className="px-7 py-4 rounded-full bg-primary text-on-primary font-label-md text-[14px] font-semibold hover:bg-primary-container transition-all shadow-[0_8px_24px_rgba(27,55,32,0.2)] hover:-translate-y-0.5 flex items-center gap-2.5"
                >
                  <span>Shop The Festive Edit</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>

                <Link
                  href="/festival-ar"
                  className="px-6 py-4 rounded-full border border-primary text-primary font-label-md text-[14px] font-semibold hover:bg-surface-container-low transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px] text-tertiary-fixed">view_in_ar</span>
                  <span>Experience AR Try-On</span>
                </Link>
              </div>

              {/* Express Credentials */}
              <div className="pt-6 border-t border-surface-container-high/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px]">bolt</span>
                  <span className="text-[12px] font-medium text-on-surface">10-Min Delivery via Blinkit</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
                  <span className="text-[12px] font-medium text-on-surface">100% Cold-Pressed Organic</span>
                </div>
                <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                  <span className="material-symbols-outlined text-tertiary text-[20px]">cruelty_free</span>
                  <span className="text-[12px] font-medium text-on-surface">Cruelty-Free & ECOCERT</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_24px_48px_-12px_rgba(36,59,39,0.18)] border border-surface-container-high/60 group">
                <img
                  src="/images/botanical-82f3b6e4e3.jpg"
                  alt="Wild Rose & Niacinamide Radiance Serum"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex flex-col justify-end p-6 text-on-primary">
                  <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold w-max uppercase tracking-wider mb-2">
                    Hero Formulation
                  </span>
                  <h3 className="font-headline-sm text-[22px] font-bold leading-snug">
                    Wild Rose & Niacinamide Cellular Serum
                  </h3>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20">
                    <span className="text-[18px] font-bold">₹849 <span className="text-[13px] line-through text-white/60">₹1,099</span></span>
                    <Link
                      href="/product"
                      className="px-4 py-1.5 rounded-full bg-white text-primary text-[12px] font-bold hover:bg-white/90 transition-colors"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Pill Badges */}
              <div className="hidden sm:flex absolute -bottom-4 -left-6 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-surface-container-high/60 items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                  98%
                </div>
                <div>
                  <div className="text-[12px] font-bold text-primary">Natural Potency</div>
                  <div className="text-[10px] text-on-surface-variant">Cold-Pressed in Rajasthan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Marquee Ticker */}
      <section className="w-full bg-surface-container-low py-4 border-b border-surface-container-high/60 overflow-hidden">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee font-body-sm text-[13px] font-medium text-primary">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-tertiary">bolt</span>
            <span>⚡ 10-Minute Instant Delivery via Blinkit in Select Hubs</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary">spa</span>
            <span>Complimentary Rose Quartz Gua Sha on orders above ₹2,499</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
            <span>100% Certified ECOCERT Organic Botanical Extraction</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-tertiary">storefront</span>
            <span>Complimentary Ayurvedic Skin Diagnostics at Greenway Sanctuary Store</span>
          </div>
        </div>
      </section>

      {/* 3. Explore by Category */}
      <section className="w-full bg-surface py-16 md:py-20 border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">Apothecary Collection</span>
              <h2 className="font-headline-lg text-[32px] md:text-[40px] font-bold text-primary tracking-tight">
                Explore by Category
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-primary font-semibold text-[14px] hover:underline flex items-center gap-1"
            >
              <span>View All 24 Formulations</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Card 1 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all hover-lift border border-surface-container-high/60 space-y-4"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-de1d47be1b.jpg"
                  alt="Facial Elixirs"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="font-headline-sm text-[18px] font-bold text-primary group-hover:text-primary-container transition-colors">
                  Facial Elixirs & Nectars
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">Deep cellular repair, lipid barrier fortification, and saffron glow.</p>
              </div>
            </Link>

            {/* Category Card 2 */}
            <Link
              href="/catalog?category=Skincare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all hover-lift border border-surface-container-high/60 space-y-4"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-8b2999f8b2.jpg"
                  alt="Active Mists"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="font-headline-sm text-[18px] font-bold text-primary group-hover:text-primary-container transition-colors">
                  Active Hydrosol Mists
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">Steam-distilled vetiver roots, Kannauj rose water, and microbiome toners.</p>
              </div>
            </Link>

            {/* Category Card 3 */}
            <Link
              href="/catalog?category=Haircare"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all hover-lift border border-surface-container-high/60 space-y-4"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-5048881a72.jpg"
                  alt="Scalp Therapies"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="font-headline-sm text-[18px] font-bold text-primary group-hover:text-primary-container transition-colors">
                  Scalp & Hair Therapies
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">Ancient Bhringraj, Rosemary leaf, and AnaGain pea sprout follicle tonics.</p>
              </div>
            </Link>

            {/* Category Card 4 */}
            <Link
              href="/festival-ar"
              className="group p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all hover-lift border border-surface-container-high/60 space-y-4"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/40">
                <img
                  src="/images/botanical-3644534024.jpg"
                  alt="Festive Hampers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="font-headline-sm text-[18px] font-bold text-primary group-hover:text-primary-container transition-colors">
                  Festive Edits & Gift Boxes
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">Limited edition gift hampers, Kansa wands, and plant mineral tints.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Curated Festive Combos & Bundles */}
      <section id="combos" className="w-full bg-surface-container-low py-16 md:py-24 border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold uppercase tracking-wider">
              Limited Harvest Editions
            </span>
            <h2 className="font-headline-lg text-[32px] md:text-[44px] font-bold text-primary tracking-tight">
              Curated Festive Combos & Bundles
            </h2>
            <p className="text-[15px] text-on-surface-variant">
              Holistic ritual boxes calibrated for immediate cellular radiance and mindful gifting. Extra 15% off with code <strong className="text-primary font-bold">BOTANICAL15</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCombos.slice(0, 3).map((combo) => (
              <ComboCard key={combo.id} product={combo} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Founder & Formulator Spotlight */}
      <section className="w-full bg-surface py-16 md:py-24 border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-surface-container-high/60">
              <img
                src="/images/botanical-21a6e1bd73.jpg"
                alt="Dr. Ananya Sharma, Ayurvedic Biochemist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[12px] font-bold uppercase">
                Ethical Alchemy
              </div>
              <h2 className="font-headline-lg text-[32px] md:text-[42px] font-bold text-primary tracking-tight leading-tight">
                Vedic Bio-Actives Powered by Modern Dermatology
              </h2>
              <p className="font-body-md text-[16px] text-on-surface-variant leading-relaxed">
                "Our ancestors understood that cellular rejuvenation requires living botanicals, not synthetic fillers. We wild-harvest each herb at peak potency during the lunar cycle, cold-pressing them within hours into ultraviolet-filtering miron glass."
              </p>
              <div className="pt-2">
                <div className="font-headline-sm text-[18px] font-bold text-primary">Dr. Ananya Sharma</div>
                <div className="text-[13px] text-on-surface-variant">Ayurvedic Biochemist & Cosmetic Scientist, Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Greenway Sanctuary Storefront & Omnichannel Pickup */}
      <section className="w-full bg-surface-container-low py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
          <div className="p-8 md:p-12 rounded-3xl bg-surface-container-lowest border border-surface-container-high/80 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-primary text-[12px] font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span>Flagship Sanctuary Experience</span>
              </div>
              <h2 className="font-headline-lg text-[28px] md:text-[36px] font-bold text-primary">
                Visit the Greenway Sanctuary Store
              </h2>
              <p className="text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
                Experience our Ayurvedic Skin Diagnostic Consultation Bar at Civil Lines, Jaipur. Try fresh small-batch formulations, bespoke botanical blending, and free in-store pickup within 30 minutes.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-[13px] text-on-surface-variant font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                  <span>42 Greenway Promenade, Civil Lines, Jaipur</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[18px]">schedule</span>
                  <span>Open Daily 10:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/admin"
                className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] text-center hover:bg-primary-container transition-all shadow-sm"
              >
                Store & Blinkit Sync Desk →
              </Link>
              <Link
                href="/festival-ar"
                className="w-full py-3 px-6 rounded-full border border-primary text-primary font-semibold text-[13px] text-center hover:bg-surface-container-low transition-colors"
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
