"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import PickupBookingModal from "@/components/PickupBookingModal";

export default function ProductDetailPage() {
  const { addToCart } = useCart();
  const [selectedVolume, setSelectedVolume] = useState<"30ml" | "50ml">("30ml");
  const [selectedShade, setSelectedShade] = useState("01 Natural Luminous");
  const [activeTab, setActiveTab] = useState<"clinical" | "inci" | "ritual" | "pickup">("clinical");
  const [activeThumb, setActiveThumb] = useState(0);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const price = selectedVolume === "30ml" ? 849 : 1299;
  const originalPrice = selectedVolume === "30ml" ? 1099 : 1599;

  const images = [
    "/images/botanical-82f3b6e4e3.jpg",
    "/images/botanical-de1d47be1b.jpg",
    "/images/botanical-8b2999f8b2.jpg",
    "/images/botanical-3644534024.jpg",
  ];

  const handleAddToCart = () => {
    addToCart({
      id: `wild-rose-${selectedVolume}`,
      name: `Wild Rose & Niacinamide Botanical Radiance Serum (${selectedVolume})`,
      size: `${selectedVolume} ${selectedVolume === "30ml" ? "Glass Pipette" : "Apothecary Jar"} • ${selectedShade}`,
      price,
      originalPrice,
      image: images[0],
      quantity: 1,
    });
  };

  return (
    <div className="w-full bg-surface py-8 md:py-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[12px] font-medium uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:underline">Apothecary</Link>
          <span>/</span>
          <span className="text-primary font-semibold">Wild Rose & Niacinamide Radiance Serum</span>
        </div>

        {/* Product Hero Grid: Gallery + Purchasing Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container-high/80 shadow-xs">
              <img
                src={images[activeThumb]}
                alt="Wild Rose & Niacinamide Botanical Radiance Serum"
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[11px] font-medium">
                ECOCERT Certified Organic
              </span>
            </div>

            {/* Thumbnail Selector */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveThumb(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeThumb === idx ? "border-primary" : "border-surface-container-high opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* AR Virtual Mirror CTA Banner */}
            <Link
              href="/festival-ar"
              className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">view_in_ar</span>
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-primary">
                    Launch Virtual AR Mirror & Swatch
                  </h4>
                  <p className="text-[12px] text-on-surface-variant">
                    Simulate botanical pigments live on South Asian undertones
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Right Purchasing Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/70 text-on-secondary-container text-[11px] font-semibold uppercase tracking-wider">
                  Tridoshic Formulation
                </span>
                <span className="text-[12px] text-on-surface-variant font-medium">
                  ★ 4.9 (142 reviews)
                </span>
              </div>
              <h1 className="font-editorial text-[28px] sm:text-[38px] font-medium text-primary tracking-tight leading-tight">
                Wild Rose & Niacinamide Botanical Radiance Serum
              </h1>
              <p className="text-[14px] sm:text-[15px] text-on-surface-variant leading-relaxed">
                Cold-pressed Rosa Damascena hydrosol united with 5% pure clinical Niacinamide, Kashmiri saffron, and multi-molecular hyaluronic acid. Calibrated to banish dullness and restore cellular moisture.
              </p>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 p-4 bg-surface-container-low rounded-xl border border-surface-container-high/60">
              <span className="text-[26px] sm:text-[28px] font-bold text-primary">
                ₹{price.toLocaleString("en-IN")}
              </span>
              <span className="text-[16px] line-through text-outline">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold ml-auto">
                Save 23%
              </span>
            </div>

            {/* Volume Selector */}
            <div className="space-y-2">
              <label className="block text-[12px] font-semibold text-secondary uppercase tracking-wider">
                Select Apothecary Volume
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedVolume("30ml")}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                    selectedVolume === "30ml"
                      ? "border-primary bg-surface-container-lowest shadow-xs"
                      : "border-surface-container-high bg-surface-container-low hover:bg-surface-container"
                  }`}
                >
                  <div className="font-semibold text-[13px] text-primary">30ml Glass Pipette</div>
                  <div className="text-[11px] text-on-surface-variant mt-0.5">₹849 • Daily ritual</div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedVolume("50ml")}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                    selectedVolume === "50ml"
                      ? "border-primary bg-surface-container-lowest shadow-xs"
                      : "border-surface-container-high bg-surface-container-low hover:bg-surface-container"
                  }`}
                >
                  <div className="font-semibold text-[13px] text-primary">50ml Apothecary Jar</div>
                  <div className="text-[11px] text-on-surface-variant mt-0.5">₹1,299 • Save extra 18%</div>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>Add to Bag • ₹{price.toLocaleString("en-IN")}</span>
              </button>

              <button
                onClick={() => setIsPickupModalOpen(true)}
                className="w-full py-3 px-6 rounded-full border border-surface-container-high text-primary font-semibold text-[12px] hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[17px]">storefront</span>
                <span>Book Free In-Store Pickup (Civil Lines, Jaipur)</span>
              </button>
            </div>

            {/* Express Delivery Guarantees */}
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-high/60 space-y-1 text-[12px] text-on-surface-variant">
              <div className="flex items-center gap-1.5 text-primary font-medium">
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                <span>10-Minute Blinkit Delivery available in selected zones</span>
              </div>
              <p>Free standard shipping pan-India on orders above ₹1,499.</p>
            </div>
          </div>
        </div>

        {/* Conscious Botanical Craft Tabs */}
        <section className="w-full bg-surface-container-low rounded-2xl p-6 md:p-8 border border-surface-container-high/60 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container-high/60 pb-4">
            <h2 className="font-editorial text-[24px] md:text-[28px] font-medium text-primary">
              Conscious Botanical Craft
            </h2>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              <button
                onClick={() => setActiveTab("clinical")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  activeTab === "clinical" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                }`}
              >
                Clinical Data
              </button>
              <button
                onClick={() => setActiveTab("inci")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  activeTab === "inci" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                }`}
              >
                Full INCI Formula
              </button>
              <button
                onClick={() => setActiveTab("ritual")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  activeTab === "ritual" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                }`}
              >
                Ritual Steps
              </button>
              <button
                onClick={() => setActiveTab("pickup")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  activeTab === "pickup" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                }`}
              >
                Store Pickup
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="text-[13px] sm:text-[14px] leading-relaxed text-on-surface-variant">
            {activeTab === "clinical" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <div className="text-[28px] font-bold text-primary font-editorial">+96%</div>
                  <div className="font-semibold text-on-surface text-[13px]">Cellular Moisture Surge</div>
                  <p className="text-[12px] leading-relaxed">Clinical corneometer testing showed +96% epidermal hydration within 14 days of twice-daily application.</p>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <div className="text-[28px] font-bold text-primary font-editorial">91%</div>
                  <div className="font-semibold text-on-surface text-[13px]">Pigmentation Reduction</div>
                  <p className="text-[12px] leading-relaxed">Spectrophotometer analysis confirmed visible lightening of post-acne pigmentation and sun spots.</p>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <div className="text-[28px] font-bold text-primary font-editorial">100%</div>
                  <div className="font-semibold text-on-surface text-[13px]">Zero Irritation Index</div>
                  <p className="text-[12px] leading-relaxed">Dermatologically patch-tested on 60 participants with sensitive South Asian skin.</p>
                </div>
              </div>
            )}

            {activeTab === "inci" && (
              <div className="space-y-3 bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high/60">
                <h4 className="font-semibold text-primary text-[14px]">Full Transparency Formulation</h4>
                <p className="text-[12px] font-mono leading-relaxed bg-surface-container-low p-3.5 rounded-lg border border-surface-container-high/40">
                  Rosa Damascena (Wild Rose) Flower Hydrosol*, Niacinamide (Vitamin B3) 5.0%, Glycyrrhiza Glabra (Licorice) Root Extract*, Crocus Sativus (Kashmiri Saffron) Stigma Extract*, Sodium Hyaluronate, Vegetable Glycerin*, Tocopherol (Vitamin E), Phenethyl Alcohol.
                </p>
                <p className="text-[11px] text-secondary font-medium">* Certified Organic / Wild-Harvested Botanicals. 0% Synthetic Fragrance. 0% Silicones.</p>
              </div>
            )}

            {activeTab === "ritual" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <span className="font-semibold text-primary text-[12px] uppercase tracking-wider block">Step 01 • Cleanse & Mist</span>
                  <p className="text-[12px] leading-relaxed">Cleanse face with lukewarm water. Mist generously with Vetiver Hydrosol to prepare the skin mantle.</p>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <span className="font-semibold text-primary text-[12px] uppercase tracking-wider block">Step 02 • Activate 3-4 Drops</span>
                  <p className="text-[12px] leading-relaxed">Dispense 3-4 drops of Wild Rose Serum into palms. Gently press onto face and neck with upward sculpting strokes.</p>
                </div>
                <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
                  <span className="font-semibold text-primary text-[12px] uppercase tracking-wider block">Step 03 • Seal with Kansa / Cream</span>
                  <p className="text-[12px] leading-relaxed">Follow with Saffron Radiance Night Cream or a Kansa Wand massage to seal bioactive nutrients into the dermal matrix.</p>
                </div>
              </div>
            )}

            {activeTab === "pickup" && (
              <div className="p-5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-3">
                <div className="flex items-center gap-2 text-primary font-semibold text-[14px]">
                  <span className="material-symbols-outlined text-[18px]">storefront</span>
                  <span>Greenway Sanctuary Flagship Boutique • Civil Lines, Jaipur</span>
                </div>
                <p className="text-[12px] leading-relaxed">
                  Order online and collect in-store with zero delivery charges. Our Ayurvedic beauty consultants will prepare your personalized fresh batch and provide a complimentary 10-minute skin diagnostic check.
                </p>
                <button
                  onClick={() => setIsPickupModalOpen(true)}
                  className="px-5 py-2 rounded-full bg-primary text-on-primary font-semibold text-[12px] hover:bg-primary-container transition-colors"
                >
                  Book In-Store Pickup Time Slot
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Shop Similar — Budget vs. Luxury Matrix */}
        <section className="space-y-4">
          <h2 className="font-editorial text-[24px] md:text-[28px] font-medium text-primary">
            Apothecary Comparison Matrix
          </h2>
          <div className="overflow-x-auto rounded-xl border border-surface-container-high/60">
            <table className="w-full text-left text-[12px] sm:text-[13px] bg-surface-container-lowest">
              <thead className="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 sm:px-6">Tier</th>
                  <th className="py-3 px-4 sm:px-6">Product</th>
                  <th className="py-3 px-4 sm:px-6 hidden sm:table-cell">Key Botanicals</th>
                  <th className="py-3 px-4 sm:px-6">Volume & Price</th>
                  <th className="py-3 px-4 sm:px-6">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high/50 text-on-surface">
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-medium text-secondary">Budget Essential</td>
                  <td className="py-3 px-4 sm:px-6 font-semibold text-primary">Vetiver Hydrosol Mist</td>
                  <td className="py-3 px-4 sm:px-6 text-on-surface-variant hidden sm:table-cell">North Indian Khus roots, Rosewater</td>
                  <td className="py-3 px-4 sm:px-6 font-bold">100ml • ₹549</td>
                  <td className="py-3 px-4 sm:px-6 text-[11px] text-emerald-800 font-medium">Blinkit 10m</td>
                </tr>
                <tr className="bg-secondary-container/20">
                  <td className="py-3 px-4 sm:px-6 font-bold text-primary">Current Formulation</td>
                  <td className="py-3 px-4 sm:px-6 font-semibold text-primary">Wild Rose & Niacinamide Serum</td>
                  <td className="py-3 px-4 sm:px-6 text-on-surface-variant hidden sm:table-cell">Wild Rose, 5% Niacinamide, Saffron</td>
                  <td className="py-3 px-4 sm:px-6 font-bold text-primary">30ml • ₹849</td>
                  <td className="py-3 px-4 sm:px-6 text-[11px] text-emerald-800 font-medium">Blinkit 10m & Store</td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-medium text-tertiary">Luxury Heirloom</td>
                  <td className="py-3 px-4 sm:px-6 font-semibold text-primary">Kumkumadi 24K Royal Elixir</td>
                  <td className="py-3 px-4 sm:px-6 text-on-surface-variant hidden sm:table-cell">26 Classical herbs, 24K Gold Bhasma</td>
                  <td className="py-3 px-4 sm:px-6 font-bold">30ml • ₹1,850</td>
                  <td className="py-3 px-4 sm:px-6 text-[11px] text-emerald-800 font-medium">Blinkit 10m</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Pickup Booking Modal Component */}
        <PickupBookingModal
          isOpen={isPickupModalOpen}
          onClose={() => setIsPickupModalOpen(false)}
        />
      </div>
    </div>
  );
}
