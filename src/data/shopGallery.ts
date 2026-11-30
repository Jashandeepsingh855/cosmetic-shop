export interface ShopImage {
  id: string;
  title: string;
  tag: string;
  image: string;
  description: string;
}

export const initialShopImages: ShopImage[] = [
  {
    id: "shop-1",
    title: "Oak Apothecary Shelving & Amber Wall",
    tag: "Dispensary Floor",
    image: "/images/botanical-6298a7c918.jpg",
    description: "Handcrafted natural oak shelving holding amber glass apothecary jars, wild-harvested dried herbs, and miron violet glass formulations.",
  },
  {
    id: "shop-2",
    title: "Ayurvedic Skin Diagnostic Bar",
    tag: "Consultation Desk",
    image: "/images/botanical-6ad64d5ebc.jpg",
    description: "Dedicated consultation counter for complimentary 10-minute Dosha skin analysis and custom herbal formulation guidance.",
  },
  {
    id: "shop-3",
    title: "Live Copper Distillation Alembic",
    tag: "Extraction Lab",
    image: "/images/botanical-3f0cba9007.jpg",
    description: "Traditional Ayurvedic copper still extracting pure steam-distilled floral hydrosols from fresh Kannauj roses and Himalayan herbs.",
  },
  {
    id: "shop-4",
    title: "Boutique Dispensary & Oil Compounding",
    tag: "Apothecary Counter",
    image: "/images/botanical-5defa705a0.jpg",
    description: "Fresh cold-pressed facial elixirs, active tonics, and ceremonial kansa tools displayed in climate-controlled boutique conditions.",
  },
  {
    id: "shop-5",
    title: "Curated In-Store Pickup & Hampers",
    tag: "Curbside Pickup",
    image: "/images/botanical-8a37dc3ef3.jpg",
    description: "Express store pickup counter where web orders and bespoke gift hampers are prepared in handcrafted keepsake boxes.",
  },
];
