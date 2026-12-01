export interface StoreMediaItem {
  id: string;
  title: string;
  caption: string;
  kind: "reel" | "photo";
  mediaUrl: string;
  thumbnailUrl: string;
  instagramUrl?: string;
  tag: string;
}

export const REELS_STORAGE_KEY = "riddhi_social_reels_v1";

export const initialSocialReels: StoreMediaItem[] = [
  {
    id: "reel-1",
    title: "Evening Counter Rush & Shade Swatches",
    caption: "Testing Maybelline #80 Ruler & #20 Pioneer under natural counter lights.",
    kind: "reel",
    mediaUrl: "/images/riddhi-f13e5a8593.jpg",
    thumbnailUrl: "/images/riddhi-f13e5a8593.jpg",
    instagramUrl: "https://instagram.com",
    tag: "0:24 Reel",
  },
  {
    id: "photo-2",
    title: "Fresh Distributor Stock Arrived",
    caption: "Sealed L'Oréal, Pond's & Nivea batches unpacked on Shelf A & B.",
    kind: "photo",
    mediaUrl: "/images/botanical-6298a7c918.jpg",
    thumbnailUrl: "/images/botanical-6298a7c918.jpg",
    instagramUrl: "https://instagram.com",
    tag: "Store Photo",
  },
  {
    id: "reel-3",
    title: "15-Min Counter Pickup Packing",
    caption: "Customer sent a WhatsApp list — packed with GST bill before arrival.",
    kind: "reel",
    mediaUrl: "/images/riddhi-f7f1548118.jpg",
    thumbnailUrl: "/images/riddhi-f7f1548118.jpg",
    instagramUrl: "https://instagram.com",
    tag: "0:18 Reel",
  },
  {
    id: "photo-4",
    title: "Sanitized Mirror Consultation Desk",
    caption: "Personalized shade advice with clean single-use tester wands.",
    kind: "photo",
    mediaUrl: "/images/botanical-6ad64d5ebc.jpg",
    thumbnailUrl: "/images/botanical-6ad64d5ebc.jpg",
    instagramUrl: "https://instagram.com",
    tag: "Counter Tour",
  },
];

export function loadSocialReels(): StoreMediaItem[] {
  if (typeof window === "undefined") return initialSocialReels;
  try {
    const raw = localStorage.getItem(REELS_STORAGE_KEY);
    if (!raw) return initialSocialReels;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialSocialReels;
  } catch {
    return initialSocialReels;
  }
}

export function saveSocialReels(items: StoreMediaItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("riddhi-reels-updated"));
  } catch {
    // ignore quota errors
  }
}
