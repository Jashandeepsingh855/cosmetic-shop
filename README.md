# Purevia Botanicals — Omnichannel Ayurvedic Beauty Storefront

High-performance luxury Ayurvedic cosmetic and skincare storefront built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed in Google Stitch and configured for **Neon Serverless Postgres** via **Drizzle ORM** and **Cloudflare Workers** via `@opennextjs/cloudflare`.

---

## 🌿 Highlights

- **Visual Design System**: Fuses warm organic minimalism with subtle glassmorphic elegance (Deep Forest Green `#1b3720`, Alabaster Canvas `#fbf9f6`, and Warm Muted Gold `#ffe088`).
- **Smooth Scrolling & GSAP**: Native `lenis` + `gsap` + `ScrollTrigger` timeline orchestration with lag smoothing disabled for frame-perfect performance.
- **Full-Stack App Router Architecture**:
  - `/` — Storefront landing page with curated festive combos and Greenway Sanctuary boutique locator.
  - `/catalog` — Apothecary catalog with live Dosha filters, category refinement, instant search, and sorting.
  - `/product` — Product detail page for Wild Rose & Niacinamide Radiance Serum with reactive 30ml/50ml size toggles, undertone swatches, and clinical dossiers.
  - `/festival-ar` — Sovereign Radiance festival studio with an interactive Before/After color comparison mirror (mouse & touch slider), live pigment swatches, and coupon `FESTIVE25`.
  - `/admin` — Password-protected Store Owner & Dark Store Console (`ADMIN_PASSWORD`). Features one-tap in-stock toggles, formulation deletion, client-side photo compression with `browser-image-compression`, and in-store pickup reservations.
- **Database & Cache**:
  - Schema in `src/db/schema.ts` (`products`, `bookings`, `inquiries`, `orders`).
  - Neon Serverless Postgres integration in `src/db/index.ts` with safe in-memory fallback if `DATABASE_URL` is unset.
  - Cached public reads with Next.js `unstable_cache` + `revalidateTag('products')`.
- **Express Quick-Commerce**: Simulated Blinkit 10-minute dispatch workflow with live SLA tracking.

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Populate your Neon Postgres connection string:

```env
DATABASE_URL="postgresql://user:password@ep-sample-123.us-east-2.aws.neon.tech/neondb?sslmode=require"
ADMIN_PASSWORD="botanical2025"
```

### 3. Database Push (Optional)

Push your schema directly to Neon:

```bash
npm run db:push
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.

---

## ☁️ Deploy to Cloudflare Workers

The project is configured with `@opennextjs/cloudflare` and `wrangler.jsonc`:

```bash
npm run build:worker
npm run deploy
```

---

## 📜 License

MIT License. Designed with care for Purevia Botanicals.
