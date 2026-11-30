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
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-12">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[12px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:underline">Apothecary</Link>
          <span>/</span>
          <span>Wild Rose & Niacinamide Radiance Serum</span>
        </div>

        {/* Product Hero Grid: Gallery + Purchasing Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-surface-container-low shadow-lg border border-surface-container-high/60">
              <img
                src={images[activeThumb]}
                alt="Wild Rose & Niacinamide Botanical Radiance Serum"
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[11px] font-bold">
                Award Winner • ECOCERT Organic
              </span>
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-[11px] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-tertiary">bolt</span>
                ⚡ 10-Min Delivery via Blinkit
              </span>
            </div>

            {/* Thumbnail Selector */}
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveThumb(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeThumb === idx ? "border-primary ring-2 ring-primary/20" : "border-surface-container-high opacity-80 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* AR Virtual Mirror CTA Banner */}
            <Link
              href="/festival-ar"
              className="p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all border border-surface-container-high/60 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px] text-tertiary-fixed">view_in_ar</span>
                </div>
                <div>
                  <h4 className="font-headline-sm text-[15px] font-bold text-primary">
                    Launch Virtual AR Try-On & Tint Swatch
                  </h4>
                  <p className="text-[12px] text-on-surface-variant">
                    Experience dynamic botanical pigment simulation on your skin tone
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Right Purchasing Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold uppercase tracking-wider">
                  Tridoshic Formulation
                </span>
                <span className="flex items-center text-amber-600 text-[13px] font-bold">
                  ★ 4.9 <span className="text-on-surface-variant font-normal ml-1">(142 verified reviews)</span>
                </span>
              </div>
              <h1 className="font-headline-lg text-[30px] sm:text-[38px] font-bold text-primary tracking-tight leading-tight">
                Wild Rose & Niacinamide Botanical Radiance Serum
              </h1>
              <p className="text-[15px] text-on-surface-variant mt-3 leading-relaxed">
                Cold-pressed Rosa Damascena hydrosol united with 5% pure clinical Niacinamide, Kashmiri saffron, and multi-molecular hyaluronic acid. Calibrated to banish dullness and restore cellular moisture.
              </p>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 p-4 bg-surface-container-low rounded-2xl border border-surface-container-high/60">
              <span className="font-headline-lg text-[32px] font-bold text-primary">
                ₹{price.toLocaleString("en-IN")}
              </span>
              <span className="text-[18px] line-through text-outline">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[12px] font-bold ml-auto">
                Save 23%
              </span>
            </div>

            {/* Volume Selector */}
            <div className="space-y-2">
              <label className="block text-[13px] font-bold text-primary uppercase tracking-wider">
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
                  <div className="font-bold text-[14px] text-primary">30ml Glass Pipette</div>
                  <div className="text-[12px] text-on-surface-variant mt-0.5">₹849 • 60-day daily supply</div>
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
                  <div className="font-bold text-[14px] text-primary">50ml Apothecary Jar</div>
                  <div className="text-[12px] text-on-surface-variant mt-0.5">₹1,299 • Save extra 18%</div>
                </button>
              </div>
            </div>

            {/* Tint / Shade Undertone */}
            <div className="space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="font-bold text-primary uppercase tracking-wider">Botanical Glow Undertone:</span>
                <span className="text-secondary font-semibold">{selectedShade}</span>
              </div>
              <div className="flex items-center gap-3">
                {["01 Natural Luminous", "02 Rose Gold Dew", "03 Saffron Golden"].map((shade) => (
                  <button
                    key={shade}
                    onClick={() => setSelectedShade(shade)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                      selectedShade === shade
                        ? "border-primary bg-primary text-on-primary font-bold shadow-xs"
                        : "border-surface-container-high bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {shade}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 px-6 rounded-full bg-primary text-on-primary font-label-md text-[14px] font-semibold hover:bg-primary-container transition-all flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(27,55,32,0.22)]"
              >
                <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                <span>Add to Ritual Bag • ₹{price.toLocaleString("en-IN")}</span>
              </button>

              <button
                onClick={() => setIsPickupModalOpen(true)}
                className="w-full py-3 px-6 rounded-full border border-primary text-primary font-semibold text-[13px] hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">storefront</span>
                <span>Book & Pickup in Store (Pay at Counter)</span>
              </button>
            </div>

            {/* Express Delivery Guarantees */}
            <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-2 text-[12px] text-on-surface-variant">
              <div className="flex items-center gap-2 text-primary font-semibold">
                <span className="material-symbols-outlined text-[18px]">bolt</span>
                <span>⚡ Blinkit Express Delivery in 10 Mins (Indiranagar & Civil Lines Hubs)</span>
              </div>
              <p>Free pan-India standard shipping on orders above ₹1,499. Includes 2 complimentary sachets.</p>
            </div>
          </div>
        </div>

        {/* Conscious Botanical Craft Tabs */}
        <section className="w-full bg-surface-container-low rounded-3xl p-6 md:p-10 border border-surface-container-high/60 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container-high pb-4">
            <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">
              Conscious Botanical Craft
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setActiveTab("clinical")}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                  activeTab === "clinical" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                }`}
              >
                Clinical Data
              </button>
              <button
                onClick={() => setActiveTab("inci")}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                  activeTab === "inci" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                }`}
              >
                Full INCI Formula
              </button>
              <button
                onClick={() => setActiveTab("ritual")}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                  activeTab === "ritual" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                }`}
              >
                Ritual Steps
              </button>
              <button
                onClick={() => setActiveTab("pickup")}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                  activeTab === "pickup" ? "bg-primary text-on-primary shadow-xs" : "bg-surface text-on-surface-variant hover:text-primary"
                }`}
              >
                Store Pickup
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="text-[14px] leading-relaxed text-on-surface-variant">
            {activeTab === "clinical" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <div className="font-headline-lg text-[32px] font-bold text-primary">96%</div>
                  <div className="font-bold text-on-surface text-[14px]">Cellular Moisture Surge</div>
                  <p className="text-[12px]">Clinical corneometer testing showed +96% epidermal hydration within 14 days of twice-daily application.</p>
                </div>
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <div className="font-headline-lg text-[32px] font-bold text-primary">91%</div>
                  <div className="font-bold text-on-surface text-[14px]">Pigmentation Reduction</div>
                  <p className="text-[12px]">Spectrophotometer analysis confirmed visible lightening of post-acne pigmentation and sun spots.</p>
                </div>
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <div className="font-headline-lg text-[32px] font-bold text-primary">100%</div>
                  <div className="font-bold text-on-surface text-[14px]">Zero Irritation Index</div>
                  <p className="text-[12px]">Dermatologically patch-tested on 60 participants with sensitive and reactive South Asian skin.</p>
                </div>
              </div>
            )}

            {activeTab === "inci" && (
              <div className="space-y-3 bg-surface p-6 rounded-2xl border border-surface-container-high/60">
                <h4 className="font-bold text-primary text-[15px]">Full Transparency Formulation</h4>
                <p className="text-[13px] font-mono leading-relaxed bg-surface-container-low p-4 rounded-xl border border-surface-container-high/40">
                  Rosa Damascena (Wild Rose) Flower Hydrosol*, Niacinamide (Vitamin B3) 5.0%, Glycyrrhiza Glabra (Licorice) Root Extract*, Crocus Sativus (Kashmiri Saffron) Stigma Extract*, Sodium Hyaluronate (Multi-Weight Hyaluronic Acid), Vegetable Glycerin*, Tocopherol (Vitamin E), Phenethyl Alcohol (Plant-derived preservative).
                </p>
                <p className="text-[12px] text-secondary font-medium">* Certified Organic / Wild-Harvested Botanicals. 0% Synthetic Fragrance. 0% Silicones.</p>
              </div>
            )}

            {activeTab === "ritual" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <span className="font-bold text-primary text-[13px] uppercase tracking-wider">Step 01 • Cleanse & Mist</span>
                  <p className="text-[13px]">Cleanse face with lukewarm water. Mist generously with Vetiver Hydrosol to prepare the skin mantle.</p>
                </div>
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <span className="font-bold text-primary text-[13px] uppercase tracking-wider">Step 02 • Activate 3-4 Drops</span>
                  <p className="text-[13px]">Dispense 3-4 drops of Wild Rose Serum into palms. Gently press onto face and neck with upward sculpting strokes.</p>
                </div>
                <div className="p-5 bg-surface rounded-2xl border border-surface-container-high/60 space-y-2">
                  <span className="font-bold text-primary text-[13px] uppercase tracking-wider">Step 03 • Seal with Kansa / Cream</span>
                  <p className="text-[13px]">Follow with Saffron Radiance Night Cream or a Kansa Wand massage to seal bioactive nutrients into the dermal matrix.</p>
                </div>
              </div>
            )}

            {activeTab === "pickup" && (
              <div className="p-6 bg-surface rounded-2xl border border-surface-container-high/60 space-y-4">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <span className="material-symbols-outlined text-[20px]">storefront</span>
                  <span>Greenway Sanctuary Flagship Boutique • Jaipur</span>
                </div>
                <p className="text-[13px]">
                  Order online and collect in-store with zero delivery charges. Our Ayurvedic beauty consultants will prepare your personalized fresh batch and provide a complimentary 10-minute skin diagnostic check.
                </p>
                <button
                  onClick={() => setIsPickupModalOpen(true)}
                  className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-colors"
                >
                  Book In-Store Pickup Time Slot
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Shop Similar — Budget vs. Luxury Matrix */}
        <section className="space-y-6">
          <h2 className="font-headline-lg text-[26px] md:text-[32px] font-bold text-primary">
            Shop Similar — Budget vs. Luxury Matrix
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body-sm text-[13px] bg-surface-container-lowest rounded-2xl border border-surface-container-high/60 overflow-hidden shadow-xs">
              <thead className="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-4 px-6">Tier</th>
                  <th className="py-4 px-6">Product</th>
                  <th className="py-4 px-6">Key Botanicals</th>
                  <th className="py-4 px-6">Volume & Price</th>
                  <th className="py-4 px-6">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high/50 text-on-surface">
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-secondary">Budget Essential</td>
                  <td className="py-4 px-6 font-bold text-primary">Vetiver Hydrosol Mist</td>
                  <td className="py-4 px-6 text-on-surface-variant">North Indian Khus roots, Rosewater</td>
                  <td className="py-4 px-6 font-bold">100ml • ₹549</td>
                  <td className="py-4 px-6 text-[12px] text-emerald-800 font-semibold">⚡ Blinkit 10m</td>
                </tr>
                <tr className="bg-secondary-container/20 font-medium">
                  <td className="py-4 px-6 font-bold text-primary">★ Current Formulation</td>
                  <td className="py-4 px-6 font-bold text-primary">Wild Rose & Niacinamide Serum</td>
                  <td className="py-4 px-6 text-on-surface-variant">Wild Rose, 5% Niacinamide, Saffron</td>
                  <td className="py-4 px-6 font-bold text-primary">30ml • ₹849</td>
                  <td className="py-4 px-6 text-[12px] text-emerald-800 font-semibold">⚡ Blinkit 10m & Store</td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-tertiary">Luxury Heirloom</td>
                  <td className="py-4 px-6 font-bold text-primary">Kumkumadi 24K Royal Elixir</td>
                  <td className="py-4 px-6 text-on-surface-variant">26 Classical herbs, 24K Gold Bhasma</td>
                  <td className="py-4 px-6 font-bold">30ml • ₹1,850</td>
                  <td className="py-4 px-6 text-[12px] text-emerald-800 font-semibold">⚡ Blinkit 10m</td>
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
