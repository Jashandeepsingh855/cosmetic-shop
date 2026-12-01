"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import imageCompression from "browser-image-compression";
import {
  logoutAdmin,
  toggleProductStockAction,
  deleteProductAction,
  addProductAction,
} from "@/app/actions/adminActions";
import type { Product, Booking, Order, NewProduct } from "@/db/schema";
import { initialShopImages, type ShopImage } from "@/data/shopGallery";
import { loadSocialReels, saveSocialReels } from "@/data/socialReels";

export default function AdminConsole({
  initialProducts,
  initialBookings,
  initialOrders,
}: {
  initialProducts: Product[];
  initialBookings: Booking[];
  initialOrders: Order[];
}) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [bookings] = useState<Booking[]>(initialBookings);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Add Product Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Skincare");
  const [subcategory, setSubcategory] = useState("Face Nectars & Elixirs");
  const [price, setPrice] = useState("849");
  const [originalPrice, setOriginalPrice] = useState("1099");
  const [volume, setVolume] = useState("30ml Glass Pipette");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("Wild Rose Hydrosol, Niacinamide 5%, Saffron Extract");
  const [dosha, setDosha] = useState("Tridoshic");
  const [imagePreview, setImagePreview] = useState("/images/botanical-82f3b6e4e3.jpg");
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Shop Boutique Gallery State
  const [shopImages, setShopImages] = useState<ShopImage[]>(initialShopImages);
  const [isAddShopModalOpen, setIsAddShopModalOpen] = useState(false);
  const [newShopTitle, setNewShopTitle] = useState("");
  const [newShopTag, setNewShopTag] = useState("Dispensary Floor");
  const [newShopDesc, setNewShopDesc] = useState("");
  const [newShopImagePreview, setNewShopImagePreview] = useState("/images/botanical-6298a7c918.jpg");
  const [isShopCompressing, setIsShopCompressing] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3500);
  };

  const handleLogout = async () => {
    await logoutAdmin();
    router.refresh();
  };

  // One-tap In Stock Toggle
  const handleToggleStock = async (product: Product) => {
    const nextState = !product.inStock;
    // Optimistic UI update
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, inStock: nextState } : p))
    );

    const res = await toggleProductStockAction(product.id, nextState);
    if (res.success) {
      showToast(
        `✓ "${product.name}" is now ${nextState ? "IN STOCK" : "OUT OF STOCK"}`
      );
    } else {
      showToast("Failed to update stock state");
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: number, productName: string) => {
    if (!confirm(`Are you sure you want to delete "${productName}"?`)) return;

    setProducts((prev) => prev.filter((p) => p.id !== id));
    const res = await deleteProductAction(id);
    if (res.success) {
      showToast(`Deleted "${productName}" from apothecary catalog`);
    }
  };

  // Client-side browser-image-compression handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const options = {
        maxSizeMB: 0.2, // Compress under 200KB
        maxWidthOrHeight: 1000,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);
      // Convert to base64 Data URL for zero-dependency local storage
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setIsCompressing(false);
        showToast(
          `Image compressed from ${(file.size / 1024).toFixed(1)}KB down to ${(
            compressedFile.size / 1024
          ).toFixed(1)}KB!`
        );
      };
      reader.readAsDataURL(compressedFile);
    } catch (err) {
      console.error("Compression error:", err);
      setIsCompressing(false);
      showToast("Error compressing image, using default");
    }
  };

  // Add Product Submit
  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description) return;

    setIsSaving(true);
    const newProdData: NewProduct = {
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36),
      name,
      category,
      subcategory,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : null,
      volume,
      description,
      ingredients,
      image: imagePreview,
      inStock: true,
      featured: true,
      dosha,
      concern: "Cellular Radiance",
    };

    const res = await addProductAction(newProdData);
    setIsSaving(false);

    if (res.success && res.product) {
      setProducts((prev) => [res.product, ...prev]);
      setIsAddModalOpen(false);
      showToast(`✓ Added formulation "${name}" to store catalog!`);
      // Reset form
      setName("");
      setDescription("");
    }
  };

  // Client-side compressed shop image upload handler
  const handleShopImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsShopCompressing(true);
    try {
      const options = {
        maxSizeMB: 0.3,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };
      const compressed = await imageCompression(file, options);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewShopImagePreview(reader.result as string);
        setIsShopCompressing(false);
      };
      reader.readAsDataURL(compressed);
    } catch (err) {
      setIsShopCompressing(false);
      showToast("Could not compress photo. Please try another file.");
    }
  };

  const handleAddShopImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShopTitle.trim()) {
      showToast("Please enter an area title (e.g. Amber Wall, Fragrance Bar)");
      return;
    }
    const newEntry: ShopImage = {
      id: `shop-${Date.now()}`,
      title: newShopTitle.trim(),
      tag: newShopTag,
      image: newShopImagePreview,
      description: newShopDesc.trim() || "Authentic store counter display inside Riddhi Siddhi Cosmetics.",
    };
    setShopImages((prev) => [newEntry, ...prev]);
    const currentReels = loadSocialReels();
    saveSocialReels([
      {
        id: newEntry.id,
        title: newEntry.title,
        caption: newEntry.description,
        kind: "photo",
        mediaUrl: newEntry.image,
        thumbnailUrl: newEntry.image,
        instagramUrl: "https://instagram.com",
        tag: newEntry.tag,
      },
      ...currentReels,
    ]);
    setIsAddShopModalOpen(false);
    setNewShopTitle("");
    setNewShopDesc("");
    showToast(`✓ Added "${newEntry.title}" to physical store showcase!`);
  };

  const handleDeleteShopImage = (id: string, title: string) => {
    if (!confirm(`Remove "${title}" from store showcase?`)) return;
    setShopImages((prev) => prev.filter((img) => img.id !== id));
    showToast(`Removed "${title}" from shop showcase`);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-24 right-6 z-[110] bg-primary text-on-primary px-5 py-3 rounded-2xl shadow-xl text-[13px] font-semibold flex items-center gap-2 border border-tertiary-fixed/30 animate-bounce">
          <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">check_circle</span>
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Admin Hero Header */}
      <div className="bg-surface-container-lowest p-6 md:p-8 rounded-3xl border border-surface-container-high/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-[11px] font-bold uppercase tracking-wider">
              Omnichannel Sync Desk
            </span>
            <span className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[12px] font-semibold border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Blinkit Hub #BLR-082 • Live Sync</span>
            </span>
          </div>
          <h1 className="font-headline-lg text-[28px] md:text-[34px] font-bold text-primary">
            Store Owner & Omnichannel Dispatch Desk
          </h1>
          <p className="font-body-md text-on-surface-variant max-w-2xl text-[14px]">
            Connected to Neon Serverless Postgres with real-time stock sync, Blinkit 10-minute dispatch, and in-store pickup reservations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all flex items-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            <span>Add Formulation</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2.5 rounded-full border border-surface-container-high bg-surface-container-low text-on-surface hover:bg-surface-container-high text-[13px] font-semibold transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Lock Console</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[12px] font-bold uppercase tracking-wider">Today's Revenue</span>
            <span className="p-2 rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-[20px]">payments</span>
            </span>
          </div>
          <div className="font-headline-lg text-[30px] font-bold text-primary">₹1,48,250</div>
          <div className="text-[12px] font-semibold text-emerald-700 flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            <span>+24.8% Festive Surge</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[12px] font-bold uppercase tracking-wider">Active Queue</span>
            <span className="p-2 rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-[20px]">local_shipping</span>
            </span>
          </div>
          <div className="font-headline-lg text-[30px] font-bold text-primary">18 Orders</div>
          <div className="text-[12px] text-on-surface-variant font-medium">11 Blinkit 10m • 7 BOPIS</div>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[12px] font-bold uppercase tracking-wider">Dispatch SLA</span>
            <span className="p-2 rounded-full bg-amber-50 text-amber-800">
              <span className="material-symbols-outlined text-[20px]">timer</span>
            </span>
          </div>
          <div className="font-headline-lg text-[30px] font-bold text-primary">6.4 Mins</div>
          <div className="text-[12px] font-semibold text-emerald-700">Target met (&lt;10m)</div>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[12px] font-bold uppercase tracking-wider">Active SKUs</span>
            <span className="p-2 rounded-full bg-emerald-50 text-emerald-800">
              <span className="material-symbols-outlined text-[20px]">inventory_2</span>
            </span>
          </div>
          <div className="font-headline-lg text-[30px] font-bold text-primary">{products.length} Formulations</div>
          <div className="text-[12px] text-emerald-800 font-semibold">
            {products.filter((p) => p.inStock).length} in stock
          </div>
        </div>
      </div>

      {/* SKU Inventory Table with One-Tap In Stock Toggles */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/80 overflow-hidden shadow-sm">
        <div className="p-5 md:p-6 border-b border-surface-container-high/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline-sm text-[20px] font-bold text-primary">
              Live SKU Inventory &amp; Stock Toggles
            </h2>
            <p className="text-[13px] text-on-surface-variant">
              One-tap toggle instantly syncs stock status across the storefront, Blinkit dark store, and cache.
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-[12px] font-semibold flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Product</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-body-sm text-[13px]">
            <thead className="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-6">Product &amp; Category</th>
                <th className="py-3 px-6">Volume &amp; Price</th>
                <th className="py-3 px-6">Dosha / Concern</th>
                <th className="py-3 px-6">One-Tap Stock Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/50 text-on-surface">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <div>
                        <div className="font-bold text-primary">{p.name}</div>
                        <div className="text-[11px] text-on-surface-variant">{p.subcategory || p.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-bold text-primary">₹{p.price.toLocaleString("en-IN")}</div>
                    <div className="text-[11px] text-on-surface-variant">{p.volume || "30ml"}</div>
                  </td>
                  <td className="py-4 px-6 text-[12px]">
                    <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-medium">
                      {p.dosha || "Tridoshic"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    {/* One-Tap In Stock Toggle */}
                    <button
                      onClick={() => handleToggleStock(p)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                        p.inStock
                          ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          : "bg-rose-100 text-rose-800 hover:bg-rose-200"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          p.inStock ? "bg-emerald-600 animate-pulse" : "bg-rose-600"
                        }`}
                      />
                      <span>{p.inStock ? "IN STOCK (Tap to toggle)" : "OUT OF STOCK (Tap to toggle)"}</span>
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => handleDeleteProduct(p.id, p.name)}
                      className="text-outline hover:text-error transition-colors p-1"
                      title="Delete Product"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* In-Store Pickup Reservations Table (from Neon bookings) */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/80 overflow-hidden shadow-sm">
        <div className="p-5 md:p-6 border-b border-surface-container-high/60">
          <h2 className="font-headline-sm text-[20px] font-bold text-primary">
            Store Pickup &amp; Consultation Bookings (Neon DB)
          </h2>
          <p className="text-[13px] text-on-surface-variant">
            Live submissions received from the Store Pickup Reservation modal.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-body-sm text-[13px]">
            <thead className="bg-surface-container-low text-on-surface-variant font-semibold border-b border-surface-container-high/60 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-6">Customer Name</th>
                <th className="py-3 px-6">Phone / Contact</th>
                <th className="py-3 px-6">Formulation Reserved</th>
                <th className="py-3 px-6">Date &amp; Time Slot</th>
                <th className="py-3 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/50 text-on-surface">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-outline">
                    No reservations logged yet.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-6 font-bold text-primary">{b.customerName}</td>
                    <td className="py-4 px-6 text-[12px]">{b.phone}</td>
                    <td className="py-4 px-6 font-medium text-on-surface">{b.formulation}</td>
                    <td className="py-4 px-6 text-[12px]">
                      <div>{b.date}</div>
                      <div className="text-on-surface-variant">{b.timeSlot}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Physical Store & Boutique Showcase Gallery Manager */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/80 overflow-hidden shadow-sm">
        <div className="p-5 md:p-6 border-b border-surface-container-high/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-headline-sm text-[20px] font-bold text-primary">
                Physical Store &amp; Boutique Gallery Showcase
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">
                Storefront Live
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              Manage physical shop photos shown on the homepage to highlight your brick-and-mortar dispensary, distillation counter, and skin consultation bar.
            </p>
          </div>
          <button
            onClick={() => setIsAddShopModalOpen(true)}
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-[12px] font-semibold flex items-center gap-1.5 self-start sm:self-auto hover:bg-primary-container transition-all shadow-xs"
          >
            <span className="material-symbols-outlined text-[16px]">add_a_photo</span>
            <span>Add Shop Photo</span>
          </button>
        </div>

        {/* Gallery Cards Grid */}
        <div className="p-5 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shopImages.map((img) => (
            <div
              key={img.id}
              className="group rounded-2xl overflow-hidden border border-surface-container-high/80 bg-surface-container-low flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/10] bg-surface-container">
                <img src={img.image} alt={img.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-xs text-primary font-bold text-[9px]">
                  {img.tag}
                </span>
                <button
                  onClick={() => handleDeleteShopImage(img.id, img.title)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 hover:bg-rose-700 text-white flex items-center justify-center transition-colors"
                  title="Remove from showcase"
                >
                  <span className="material-symbols-outlined text-[15px]">delete</span>
                </button>
              </div>
              <div className="p-3.5 space-y-1">
                <h4 className="font-bold text-[13px] text-primary">{img.title}</h4>
                <p className="text-[11px] text-on-surface-variant line-clamp-2 leading-relaxed">
                  {img.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Product Modal with Client-Side Image Compression */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 bg-[#30312f]/60 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xl bg-surface-container-lowest rounded-3xl shadow-2xl border border-surface-container-high overflow-hidden z-10 max-h-[90vh] flex flex-col">
            <div className="p-6 bg-surface border-b border-surface-container-high flex items-center justify-between">
              <h3 className="font-headline-sm text-[20px] font-bold text-primary">
                Add Botanical Formulation
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
              {/* Image Upload with browser-image-compression */}
              <div className="p-4 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-2">
                <label className="block text-[12px] font-bold text-primary uppercase tracking-wider">
                  Product Image (Auto-Compressed with browser-image-compression)
                </label>
                <div className="flex items-center gap-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-16 h-16 rounded-xl object-cover border border-surface-container-high shadow-xs"
                  />
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="text-[12px] text-on-surface file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-primary file:text-on-primary hover:file:bg-primary-container"
                    />
                    {isCompressing && (
                      <p className="text-[11px] text-secondary font-semibold mt-1">
                        Compressing photo on client side...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-primary mb-1">Formulation Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kumkumadi Glow Drops"
                  className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  >
                    <option value="Skincare">Skincare</option>
                    <option value="Haircare">Haircare</option>
                    <option value="Festive">Festive</option>
                    <option value="Apothecary">Apothecary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Subcategory</label>
                  <input
                    type="text"
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    placeholder="Face Nectars & Elixirs"
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">Volume</label>
                  <input
                    type="text"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder="30ml Glass Bottle"
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-primary mb-1">Description *</label>
                <textarea
                  required
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ayurvedic botanical benefits and extraction notes..."
                  className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-primary mb-1">Key Botanical Ingredients</label>
                <input
                  type="text"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSaving || isCompressing}
                  className="w-full py-3 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  {isSaving ? "Saving to Neon DB..." : "Publish Formulation to Store"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Shop Photo Modal */}
      {isAddShopModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div
            onClick={() => setIsAddShopModalOpen(false)}
            className="fixed inset-0 bg-[#30312f]/60 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl border border-surface-container-high overflow-hidden z-10 max-h-[90vh] flex flex-col">
            <div className="p-5 bg-surface border-b border-surface-container-high flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">add_a_photo</span>
                <h3 className="font-headline-sm text-[18px] font-bold text-primary">
                  Add Physical Shop Photo
                </h3>
              </div>
              <button
                onClick={() => setIsAddShopModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleAddShopImage} className="p-6 space-y-4 overflow-y-auto">
              {/* Photo Preview & Upload */}
              <div className="p-4 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-2">
                <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">
                  Shop Photo (Auto-Compressed for Instant Loading)
                </label>
                <div className="flex items-center gap-3">
                  <img
                    src={newShopImagePreview}
                    alt="Preview"
                    className="w-20 h-16 rounded-xl object-cover border border-surface-container-high shadow-xs"
                  />
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleShopImageUpload}
                      className="text-[11px] text-on-surface file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-primary file:text-on-primary hover:file:bg-primary-container"
                    />
                    {isShopCompressing && (
                      <p className="text-[10px] text-secondary font-semibold mt-1">
                        Compressing photo on client side...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-primary mb-1">
                  Shop Area / Title *
                </label>
                <input
                  type="text"
                  required
                  value={newShopTitle}
                  onChange={(e) => setNewShopTitle(e.target.value)}
                  placeholder="e.g. Amber Wall &amp; Teakwood Shelves"
                  className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">
                    Zone / Tag
                  </label>
                  <select
                    value={newShopTag}
                    onChange={(e) => setNewShopTag(e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                  >
                    <option value="Dispensary Floor">Dispensary Floor</option>
                    <option value="Consultation Desk">Consultation Desk</option>
                    <option value="Distillation Lab">Distillation Lab</option>
                    <option value="Apothecary Counter">Apothecary Counter</option>
                    <option value="Curbside Pickup">Curbside Pickup</option>
                    <option value="Entrance Courtyard">Entrance Courtyard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-primary mb-1">
                    Direct Image URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={newShopImagePreview}
                    onChange={(e) => setNewShopImagePreview(e.target.value)}
                    placeholder="/images/botanical-..."
                    className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary truncate"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-primary mb-1">
                  Ambiance Description / Highlights
                </label>
                <textarea
                  rows={2}
                  value={newShopDesc}
                  onChange={(e) => setNewShopDesc(e.target.value)}
                  placeholder="Describe the physical experience, aromas, or in-store testing available..."
                  className="w-full px-3.5 py-2 bg-surface-container-low rounded-xl text-[13px] border border-surface-container-high focus:outline-none focus:border-primary"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddShopModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-surface-container-high text-on-surface hover:bg-surface-container-low text-[12px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary text-[12px] font-semibold shadow-xs"
                >
                  Add to Store Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
