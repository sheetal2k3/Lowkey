export type ProductCategory =
  | "Cleansers"
  | "Serums"
  | "Moisturizers"
  | "Sun Care";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: "Bestseller" | "New";
  volume: string;
  shortTagline: string;
  description: string;
  keyIngredients: {
    name: string;
    benefit: string;
  }[];
  howToUse: string[];
  image: string;
  gallery?: string[];
  textureNote?: string;
}

export const CATEGORIES: ProductCategory[] = [
  "Cleansers",
  "Serums",
  "Moisturizers",
  "Sun Care",
];

export const PRODUCTS: Product[] = [
  {
    id: "lk-01",
    slug: "gentle-amino-facewash",
    name: "Gentle Amino Facewash",
    category: "Cleansers",
    price: 699,
    originalPrice: 849,
    rating: 4.9,
    reviews: 312,
    badge: "Bestseller",
    volume: "120 ml",
    shortTagline: "pH-balanced daily gel cleanser with oat amino acids",
    description:
      "A non-stripping, pH 5.5 clinical gel cleanser formulated with coconut-derived amino acids and colloidal oat to lift impurities, excess sebum, and mineral sunscreen without disrupting your skin barrier.",
    keyIngredients: [
      {
        name: "Sodium Cocoyl Glutamate",
        benefit: "Ultra-mild amino surfactant that cleanses without tightness.",
      },
      {
        name: "Colloidal Oatmeal (1%)",
        benefit: "Calms redness and reinforces sensitive skin comfort.",
      },
      {
        name: "Panthenol (Pro-Vitamin B5)",
        benefit: "Binds moisture to keep skin supple post-rinse.",
      },
    ],
    howToUse: [
      "Dampen face with lukewarm water.",
      "Massage 1–2 pumps gently across skin for 45–60 seconds.",
      "Rinse thoroughly and pat dry with a clean towel.",
    ],
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-02",
    slug: "15-vitamin-c-glow-serum",
    name: "15% Vitamin C Glow Serum",
    category: "Serums",
    price: 1299,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 428,
    badge: "Bestseller",
    volume: "30 ml",
    shortTagline: "Stabilized L-Ascorbic Acid + Ferulic for visible radiance",
    description:
      "High-potency brightening serum pairing 15% pure L-Ascorbic Acid with 0.5% Ferulic Acid and Vitamin E to fade post-acne marks, defend against urban oxidative stress, and restore glass-skin clarity.",
    keyIngredients: [
      {
        name: "15% L-Ascorbic Acid",
        benefit: "Clinically proven brightening and collagen-supporting antioxidant.",
      },
      {
        name: "0.5% Ferulic Acid",
        benefit: "Stabilizes Vitamin C and doubles photoprotection.",
      },
      {
        name: "Alpha-Tocopherol (Vitamin E)",
        benefit: "Nourishes lipid barrier and boosts antioxidant synergy.",
      },
    ],
    howToUse: [
      "Apply 3–4 drops onto clean, dry skin every morning.",
      "Press gently into face and neck, avoiding the immediate eye contour.",
      "Follow with moisturizer and broad-spectrum SPF 50+.",
    ],
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-03",
    slug: "niacinamide-zinc-serum",
    name: "Niacinamide + Zinc Serum",
    category: "Serums",
    price: 899,
    originalPrice: 1099,
    rating: 4.7,
    reviews: 276,
    badge: "Bestseller",
    volume: "30 ml",
    shortTagline: "10% Niacinamide + 1% Zinc PCA for refined pores & oil balance",
    description:
      "A weightless, fast-absorbing clarifying serum engineered for humid climates. Balances excess sebum, visibly tightens enlarged pores, and calms blemish-prone skin without pilling under sunscreen.",
    keyIngredients: [
      {
        name: "10% Niacinamide (Vitamin B3)",
        benefit: "Regulates sebum production and evens uneven skin tone.",
      },
      {
        name: "1% Zinc PCA",
        benefit: "Targets congestion and reduces surface shine.",
      },
      {
        name: "Centella Asiatica Extract",
        benefit: "Soothes stressed, reactive skin.",
      },
    ],
    howToUse: [
      "Dispense 2–3 drops onto damp or toned skin morning and evening.",
      "Pat gently until fully absorbed.",
      "Layer under your barrier cream or sunscreen.",
    ],
    image:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-04",
    slug: "ceramide-barrier-cream",
    name: "Ceramide Barrier Cream",
    category: "Moisturizers",
    price: 1149,
    originalPrice: 1349,
    rating: 4.9,
    reviews: 389,
    badge: "Bestseller",
    volume: "50 ml",
    shortTagline: "5-Ceramide biomimetic complex for deep barrier repair",
    description:
      "A velvety yet breathable clinical moisturizer built with a skin-identical 3:1:1 ratio of ceramides, cholesterol, and fatty acids to rescue compromised, over-exfoliated, or dehydrated skin.",
    keyIngredients: [
      {
        name: "5-Ceramide Complex (NP, AP, EOP, NS, EOS)",
        benefit: "Rebuilds the mortar between skin cells to lock in hydration.",
      },
      {
        name: "Plant-Derived Squalane (4%)",
        benefit: "Weightless emollient that softens without clogging pores.",
      },
      {
        name: "Madecassoside",
        benefit: "Accelerates visible calming of dry, flaky patches.",
      },
    ],
    howToUse: [
      "Take a pea-to-almond-sized amount after your serums.",
      "Warm between fingertips and press evenly across face and neck.",
      "Use morning and night; apply a slightly thicker layer at bedtime.",
    ],
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-05",
    slug: "spf-50-matte-sunscreen",
    name: "SPF 50+ Matte Sunscreen",
    category: "Sun Care",
    price: 799,
    originalPrice: 949,
    rating: 4.8,
    reviews: 514,
    badge: "Bestseller",
    volume: "50 ml",
    shortTagline: "Zero white cast, PA++++ broad-spectrum fluid",
    description:
      "Formulated specifically for Indian skin tones and tropical humidity. Delivers clinically tested SPF 50+ PA++++ UVA/UVB protection with a natural soft-matte finish—zero greasiness, zero white cast, zero eye sting.",
    keyIngredients: [
      {
        name: "New-Gen UV Filters (Uvinul A Plus & Tinosorb S)",
        benefit: "Photostable broad-spectrum shield against UVA & UVB rays.",
      },
      {
        name: "2% Niacinamide",
        benefit: "Controls midday shine and supports even tone.",
      },
      {
        name: "Ectoin",
        benefit: "Protects skin cells from blue light and heat stress.",
      },
    ],
    howToUse: [
      "Apply two full finger-lengths generously across face, neck, and ears.",
      "Use 15 minutes before sun exposure as the final step of your AM routine.",
      "Reapply every 2–3 hours when outdoors.",
    ],
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-06",
    slug: "hyaluronic-hydration-toner",
    name: "Hyaluronic Hydration Toner",
    category: "Cleansers",
    price: 749,
    rating: 4.6,
    reviews: 164,
    badge: "New",
    volume: "150 ml",
    shortTagline: "Multi-molecular HA essence for instant plumpness",
    description:
      "A cushiony, alcohol-free hydrating toner powered by 5 molecular weights of Hyaluronic Acid and Polyglutamic Acid to drench dehydrated skin immediately after cleansing.",
    keyIngredients: [
      {
        name: "5D Hyaluronic Acid",
        benefit: "Hydrates both surface layers and deeper epidermis.",
      },
      {
        name: "Polyglutamic Acid (PGA)",
        benefit: "Holds up to 4x more moisture than hyaluronic acid alone.",
      },
      {
        name: "Betaine",
        benefit: "Osmolyte that balances cellular water retention.",
      },
    ],
    howToUse: [
      "Pour a few drops into clean palms right after cleansing.",
      "Press gently into damp skin—no cotton pad needed.",
      "Follow immediately with serum while skin is still dewy.",
    ],
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-07",
    slug: "retinol-night-renewal",
    name: "Retinol Night Renewal",
    category: "Serums",
    price: 1399,
    originalPrice: 1599,
    rating: 4.8,
    reviews: 198,
    badge: "New",
    volume: "30 ml",
    shortTagline: "0.3% Encapsulated Retinol + Peptides for overnight resurfacing",
    description:
      "Time-released 0.3% encapsulated retinol suspended in a soothing squalane-peptide emulsion. Smooths fine lines, refines texture, and accelerates cellular turnover with minimal irritation.",
    keyIngredients: [
      {
        name: "0.3% Encapsulated Retinol",
        benefit: "Slow-release Vitamin A for gentle yet effective renewal.",
      },
      {
        name: "Matrixyl 3000 Peptides",
        benefit: "Supports firmness and elasticity overnight.",
      },
      {
        name: "Bisabolol",
        benefit: "Counters retinoid sensitivity and calms skin.",
      },
    ],
    howToUse: [
      "Use exclusively in your evening routine, 2–3 nights per week initially.",
      "Apply a pea-sized amount to completely dry skin.",
      "Follow with Ceramide Barrier Cream; always wear SPF the next morning.",
    ],
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "lk-08",
    slug: "lip-treatment-balm",
    name: "Lip Treatment Balm",
    category: "Moisturizers",
    price: 499,
    rating: 4.9,
    reviews: 245,
    badge: "New",
    volume: "12 g",
    shortTagline: "Peptide + Shea lipid mask for cushiony, repaired lips",
    description:
      "A rich, non-sticky clinical lip treatment infused with tripeptides, ceramides, and cold-pressed kokum butter to heal chapped lips and impart a subtle, healthy satin sheen.",
    keyIngredients: [
      {
        name: "Palmitoyl Tripeptide-1",
        benefit: "Visibly plumps and smooths vertical lip lines.",
      },
      {
        name: "Kokum & Shea Butters",
        benefit: "Deeply occlusive nourishment without heavy waxiness.",
      },
      {
        name: "Vitamin E",
        benefit: "Conditions and protects delicate lip barrier.",
      },
    ],
    howToUse: [
      "Swipe a thin layer throughout the day as needed.",
      "Apply a generous coat before sleep as an intensive overnight mask.",
    ],
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
