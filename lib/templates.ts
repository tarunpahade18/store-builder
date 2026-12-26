export type Product = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  cost: number;
  sold: number;
  rating: number;
  tag?: string;
  hue: number;
  blurb: string;
};

export type StoreConfig = {
  brand: string;
  tagline: string;
  headline: string;
  subhead: string;
  cta: string;
  accent: string;
  accentName: string;
  dark: boolean;
  banner: string | null;
  sections: { testimonials: boolean; newsletter: boolean; story: boolean };
  products: Product[];
  category: string;
};

export const ACCENTS: Record<string, string> = {
  black: "#111111",
  orange: "#ff5939",
  pink: "#ec4899",
  blue: "#2563eb",
  green: "#16a34a",
  purple: "#7c3aed",
  red: "#dc2626",
  teal: "#0d9488",
  gold: "#b45309",
};

const p = (
  id: string, name: string, price: number, cost: number, sold: number,
  rating: number, hue: number, blurb: string, tag?: string, compareAt?: number,
): Product => ({ id, name, price, cost, sold, rating, hue, blurb, tag, compareAt });

export const TEMPLATES: Record<string, StoreConfig> = {
  fashion: {
    brand: "NOIR Atelier",
    tagline: "Minimal streetwear, made in India",
    headline: "Wear the city. Own the night.",
    subhead: "Heavyweight tees, cargos and hoodies cut for Indian summers. Free shipping over ₹999.",
    cta: "Shop the drop",
    accent: "#111111", accentName: "black", dark: false,
    banner: "Diwali Drop live — up to 40% off",
    sections: { testimonials: true, newsletter: true, story: false },
    category: "Fashion",
    products: [
      p("f1", "Oversized Heavy Tee — Black", 1299, 520, 842, 4.8, 220, "240 GSM cotton, boxy fit", "Bestseller", 1799),
      p("f2", "Cargo Jogger — Stone", 1899, 910, 517, 4.6, 35, "6 pockets, tapered ankle", undefined, 2499),
      p("f3", "Graphic Hoodie — Skyline", 2499, 1180, 388, 4.9, 260, "Brushed fleece, puff print", "New"),
      p("f4", "Linen Shirt — Sand", 1599, 980, 204, 4.4, 45, "Breathable European flax"),
      p("f5", "Denim Trucker Jacket", 2999, 2100, 96, 4.5, 210, "12oz rigid denim", undefined, 3499),
      p("f6", "Ribbed Tank — White (2-pack)", 899, 310, 631, 4.7, 0, "Everyday layering essential", "Bestseller"),
    ],
  },
  skincare: {
    brand: "GlowKaro",
    tagline: "Dermat-approved skincare for Indian skin",
    headline: "Glass skin, without the 10 steps.",
    subhead: "Vitamin C, niacinamide and SPF that actually suit humid Indian weather. No fragrance, no nonsense.",
    cta: "Build my routine",
    accent: "#ec4899", accentName: "pink", dark: false,
    banner: "Free routine quiz + 15% off first order",
    sections: { testimonials: true, newsletter: false, story: true },
    category: "Skincare",
    products: [
      p("s1", "Vitamin C Serum 15%", 699, 210, 1240, 4.8, 35, "Brightening, 30ml", "Bestseller", 999),
      p("s2", "Gel Sunscreen SPF 50 PA++++", 499, 160, 1985, 4.9, 50, "No white cast, matte finish", "Bestseller"),
      p("s3", "Niacinamide Toner 10%", 449, 190, 764, 4.6, 150, "Pore care for oily skin"),
      p("s4", "Ceramide Moisturiser", 599, 340, 432, 4.7, 200, "72h barrier repair"),
      p("s5", "Retinol Night Cream 0.3%", 899, 620, 187, 4.3, 280, "Beginner-friendly retinol", "New", 1199),
      p("s6", "Gentle Foaming Cleanser", 349, 120, 913, 4.7, 180, "pH 5.5, sulphate-free"),
    ],
  },
  electronics: {
    brand: "VoltEdge",
    tagline: "Audio & accessories that punch above price",
    headline: "Sound you can feel. Price you won't.",
    subhead: "ANC earbuds, fast chargers and speakers engineered in Bengaluru. 1-year warranty, 7-day returns.",
    cta: "Shop bestsellers",
    accent: "#2563eb", accentName: "blue", dark: true,
    banner: "Launch offer — extra ₹300 off with UPI",
    sections: { testimonials: true, newsletter: true, story: false },
    category: "Electronics",
    products: [
      p("e1", "AirPods-style ANC Buds Pro", 2999, 1350, 1104, 4.7, 220, "32dB ANC, 36h case", "Bestseller", 4999),
      p("e2", "65W GaN Fast Charger", 1499, 640, 876, 4.8, 160, "Charge laptop + phone together"),
      p("e3", "Bluetooth Speaker Boom 20W", 2499, 1420, 341, 4.5, 280, "IPX7, deep bass mode", undefined, 3299),
      p("e4", "Braided USB-C Cable 2m", 399, 95, 2210, 4.6, 0, "100W, lifetime warranty", "Bestseller"),
      p("e5", "Smart Watch Fit X2", 3999, 2650, 158, 4.2, 320, "AMOLED, SpO2, BT calling", "New", 5999),
      p("e6", "Wireless Mouse Silent", 999, 430, 502, 4.6, 200, "2.4GHz + Bluetooth"),
    ],
  },
  food: {
    brand: "MasalaBox Co.",
    tagline: "Small-batch spices & snacks, farm to door",
    headline: "Dadi-approved taste, delivered fresh.",
    subhead: "Stone-ground masalas and roasted snacks from 40+ farmer partners. No preservatives, ever.",
    cta: "Taste the difference",
    accent: "#ff5939", accentName: "orange", dark: false,
    banner: "Free shipping on orders over ₹499",
    sections: { testimonials: true, newsletter: true, story: true },
    category: "Food",
    products: [
      p("d1", "Garam Masala — Stone Ground 200g", 299, 110, 1530, 4.9, 25, "12 whole spices, small batch", "Bestseller", 399),
      p("d2", "Roasted Makhana — Peri Peri", 249, 95, 1187, 4.7, 10, "High protein, 100g pack", "Bestseller"),
      p("d3", "Cold-Pressed Groundnut Oil 1L", 449, 320, 623, 4.8, 45, "Wood-pressed, unrefined"),
      p("d4", "Millet Cookies — Jaggery", 199, 88, 845, 4.6, 35, "No maida, no refined sugar"),
      p("d5", "Organic Turmeric Powder 250g", 279, 150, 402, 4.8, 50, "High curcumin, Lakadong", "New"),
      p("d6", "Trail Mix — Dry Fruits 400g", 549, 410, 231, 4.4, 30, "Almonds, cashews, cranberry", undefined, 699),
    ],
  },
};

export const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN");

export function cloneStore(s: StoreConfig): StoreConfig {
  return JSON.parse(JSON.stringify(s)) as StoreConfig;
}
