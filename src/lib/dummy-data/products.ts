// // ─── Types ─────────────────────────────────────────────────
// export interface Product {
//   id: string;
//   slug: string;
//   name: string;
//   price: number;
//   originalPrice?: number;
//   category: "hair" | "nails" | "accessories";
//   image: string;
//   rating: number;
//   reviewCount: number;
//   isBestseller?: boolean;
//   isNew?: boolean;
//   isSale?: boolean;
//   tags: string[];
//   variant?: string;
// }

// export interface ProductVariantOption {
//   label: string;
//   value: string;
//   inStock?: boolean;
// }

// export interface ProductShade {
//   name: string;
//   hex: string;
//   inStock?: boolean;
// }

// export interface ProductDetail extends Product {
//   description: string;
//   images: string[];
//   stockCount: number;
//   inStock: boolean;
//   lengthOptions?: ProductVariantOption[];
//   shadeOptions?: ProductShade[];
//   details: string[];
//   careInstructions: string[];
//   freeDeliveryThreshold: number;
// }

// // ─── Rich detail records (3 hero products) ────────────────
// export const productDetails: ProductDetail[] = [
//   {
//     id: "bs-1",
//     slug: "silky-straight-hd-wig-24",
//     name: "Silky Straight HD Wig",
//     description: "Experience the ultimate in natural-looking hair with our Silky Straight HD Wig. Crafted from 100% virgin Remy human hair, the ultra-thin HD lace melts seamlessly into all skin tones for an undetectable hairline. Perfect for any occasion — from everyday wear to special events.",
//     price: 85000, originalPrice: 110000, category: "hair",
//     image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop",
//     images: [
//       "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop",
//       "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=800&q=85&fit=crop",
//       "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop&crop=right",
//       "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=800&q=85&fit=crop&crop=top",
//     ],
//     rating: 4.9, reviewCount: 312, isBestseller: true,
//     stockCount: 8, inStock: true, tags: ["wig", "hd-lace", "straight"], variant: "Full Lace",
//     lengthOptions: [
//       { label: '14"', value: "14", inStock: true },
//       { label: '16"', value: "16", inStock: true },
//       { label: '18"', value: "18", inStock: true },
//       { label: '20"', value: "20", inStock: true },
//       { label: '22"', value: "22", inStock: false },
//       { label: '24"', value: "24", inStock: true },
//     ],
//     details: [
//       "100% virgin Remy human hair",
//       "Ultra-thin HD Swiss lace — undetectable on all skin tones",
//       "Pre-plucked hairline with baby hairs",
//       "180% density for natural fullness",
//       "Can be coloured, permed, and heat-styled",
//       "Adjustable straps + combs for secure fit",
//       "Cap size: average (55–56cm) with elastic band",
//     ],
//     careInstructions: [
//       "Wash with sulphate-free shampoo every 2–3 weeks",
//       "Deep condition after every wash for 15–20 minutes",
//       "Use heat protectant spray before any heat styling",
//       "Store on a wig stand away from direct sunlight",
//       "Detangle gently from ends to roots with a wide-tooth comb",
//     ],
//     freeDeliveryThreshold: 50000,
//   },
//   {
//     id: "bs-2",
//     slug: "cherry-blossom-press-on-set",
//     name: "Cherry Blossom Press-On Set",
//     description: "Our best-selling Cherry Blossom Press-Ons are handcrafted with a 3D floral design that looks salon-fresh from the first wear. Made with premium ABS material — lightweight, chip-resistant, and flexible for a natural fit.",
//     price: 12500, category: "nails",
//     image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop",
//     images: [
//       "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop",
//       "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop&crop=top",
//       "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop&crop=right",
//       "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop&crop=bottom",
//     ],
//     rating: 4.8, reviewCount: 198, isBestseller: true,
//     stockCount: 3, inStock: true, tags: ["press-on", "nail-art", "floral"], variant: "Short Almond",
//     shadeOptions: [
//       { name: "Blush Pink",    hex: "#f4b8c1", inStock: true  },
//       { name: "Cherry Red",    hex: "#c0392b", inStock: true  },
//       { name: "Nude Beige",    hex: "#d4a574", inStock: true  },
//       { name: "Dusty Rose",    hex: "#c4788a", inStock: false },
//       { name: "Ivory White",   hex: "#f5f0e8", inStock: true  },
//       { name: "Deep Burgundy", hex: "#5a1a2a", inStock: true  },
//     ],
//     details: [
//       "24 pieces per set — 12 sizes for a perfect fit",
//       "Premium ABS nail material — lightweight & flexible",
//       "3D handcrafted cherry blossom floral design",
//       "Full coverage gel top coat finish",
//       "Includes nail glue + prep pad + mini file",
//       "Wear time: up to 3 weeks with nail glue",
//       "Reusable up to 3 times when removed carefully",
//     ],
//     careInstructions: [
//       "Prep nails by cleaning with included prep pad",
//       "Push back cuticles before applying",
//       "Apply glue in a thin, even layer on both surfaces",
//       "Press firmly for 30 seconds per nail",
//       "To remove: soak in warm water for 10–15 minutes",
//       "Never force or peel off — this damages your natural nail",
//     ],
//     freeDeliveryThreshold: 50000,
//   },
//   {
//     id: "bs-3",
//     slug: "rose-satin-pillowcase-set",
//     name: "Rose Satin Pillowcase Set",
//     description: "Wake up to better skin and hair every morning. Our Rose Satin Pillowcase Set is crafted from 22 momme mulberry-grade satin — smooth enough to reduce friction on both your hair and skin while you sleep.",
//     price: 18000, category: "accessories",
//     image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop",
//     images: [
//       "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop",
//       "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop&crop=top",
//       "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop&crop=right",
//       "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop&crop=left",
//     ],
//     rating: 4.9, reviewCount: 245, isBestseller: true,
//     stockCount: 24, inStock: true, tags: ["silk", "satin", "sleep"], variant: "King · Blush Pink",
//     shadeOptions: [
//       { name: "Blush Pink",  hex: "#f4b8c1", inStock: true },
//       { name: "Ivory White", hex: "#f5f0e8", inStock: true },
//       { name: "Sage Green",  hex: "#8fad91", inStock: true },
//       { name: "Dusty Lilac", hex: "#c5aed8", inStock: true },
//     ],
//     details: [
//       "22 momme mulberry-grade satin fabric",
//       "Set of 2 pillowcases — Standard & King sizes included",
//       "Hidden zipper closure for a neat finish",
//       "Reduces hair breakage and frizz by up to 43%",
//       "Hypoallergenic and gentle on sensitive skin",
//       "Temperature-regulating — cool in summer, warm in winter",
//       "Machine washable on delicate cycle",
//     ],
//     careInstructions: [
//       "Machine wash cold on delicate/silk cycle",
//       "Use gentle, pH-neutral liquid detergent",
//       "Do not tumble dry — hang or lay flat to air dry",
//       "Iron on lowest setting on reverse side only if needed",
//       "Store away from sharp objects and direct sunlight",
//     ],
//     freeDeliveryThreshold: 50000,
//   },
// ];

// // ─── Flat product list (all products for grids/carousels) ──
// export const products: Product[] = [
//   // From detail records
//   ...productDetails.map((p) => ({
//     id: p.id, slug: p.slug, name: p.name, price: p.price,
//     originalPrice: p.originalPrice, category: p.category,
//     image: p.images[0], rating: p.rating, reviewCount: p.reviewCount,
//     isBestseller: p.isBestseller, isNew: p.isNew, isSale: p.isSale,
//     tags: p.tags, variant: p.variant,
//   })),
//   // Extra products (grid/carousel only — page auto-synthesises detail)
//   { id:"bs-4", slug:"peruvian-body-wave-bundles", name:"Peruvian Body Wave Bundles", price:62000, originalPrice:75000, category:"hair" as const, image:"https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=600&q=80&fit=crop", rating:4.7, reviewCount:156, isBestseller:true, tags:["bundles","body-wave"], variant:"3 Bundles · 18 inch" },
//   { id:"bs-5", slug:"gel-nail-starter-kit", name:"Gel Nail Starter Kit", price:28500, category:"nails" as const, image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=right", rating:4.6, reviewCount:89, isBestseller:true, tags:["gel","kit"], variant:"Complete Set · 32pcs" },
//   { id:"bs-6", slug:"jade-gua-sha-set", name:"Jade Gua Sha & Roller Set", price:9500, category:"accessories" as const, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&fit=crop&crop=right", rating:4.8, reviewCount:174, isBestseller:true, tags:["skincare","gua-sha"], variant:"2-Piece Set" },
//   { id:"new-1", slug:"burgundy-lace-front-wig", name:"Burgundy Lace Front Wig", price:72000, category:"hair" as const, image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop&crop=right", rating:4.7, reviewCount:12, isNew:true, tags:["wig","coloured"], variant:"20 inch · 13x4 Lace" },
//   { id:"new-2", slug:"midnight-gel-nail-kit", name:"Midnight Dreams Gel Kit", price:22000, category:"nails" as const, image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=top", rating:4.5, reviewCount:8, isNew:true, tags:["gel","dark"], variant:"Dark Edition · 28pcs" },
//   { id:"new-3", slug:"rose-quartz-face-roller", name:"Rose Quartz Face Roller", price:7800, category:"accessories" as const, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&fit=crop&crop=left", rating:4.9, reviewCount:5, isNew:true, tags:["skincare","roller"], variant:"Double Head" },
//   { id:"new-4", slug:"deep-wave-closure-wig", name:"Deep Wave 5x5 Closure Wig", price:94000, category:"hair" as const, image:"https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=600&q=80&fit=crop&crop=right", rating:4.8, reviewCount:19, isNew:true, tags:["wig","closure"], variant:"22 inch · 5x5 Closure" },
//   { id:"new-5", slug:"sakura-press-on-nails", name:"Sakura French Tip Press-Ons", price:9800, category:"nails" as const, image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=bottom", rating:4.6, reviewCount:14, isNew:true, tags:["press-on","french"], variant:"24pcs · Medium Coffin" },
//   { id:"new-6", slug:"silk-bonnet-set", name:"Luxury Silk Bonnet Set", price:14500, category:"accessories" as const, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&fit=crop&crop=top", rating:4.7, reviewCount:22, isNew:true, tags:["silk","bonnet"], variant:"3-Pack · Mixed Sizes" },
//   { id:"new-7", slug:"brow-lamination-kit", name:"Brow Lamination DIY Kit", price:11200, category:"accessories" as const, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&fit=crop", rating:4.4, reviewCount:7, isNew:true, tags:["brows","lamination"], variant:"Complete Kit" },
//   { id:"new-8", slug:"highlight-wig-ombre", name:"Honey Blonde Ombré Wig", price:89000, category:"hair" as const, image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop&crop=bottom", rating:4.9, reviewCount:31, isNew:true, tags:["wig","ombre"], variant:"26 inch · HD Lace" },
// ];

// // ─── Lookup helpers ────────────────────────────────────────

// /** Build a full ProductDetail from any flat Product (for pages without rich copy) */
// function synthesiseDetail(p: Product): ProductDetail {
//   return {
//     ...p,
//     description: `${p.name} — a curated beauty essential from Horizon Storefront. Crafted with quality materials and designed to elevate your everyday routine.`,
//     images: [p.image, p.image, p.image, p.image],
//     stockCount: 15,
//     inStock: true,
//     details: [
//       "Premium quality materials",
//       "Carefully curated for our collection",
//       "Quality-verified before dispatch",
//       "Suitable for all hair/skin types",
//     ],
//     careInstructions: [
//       "Handle with care",
//       "Store in a cool, dry place away from direct sunlight",
//       "Follow product-specific instructions included in packaging",
//     ],
//     freeDeliveryThreshold: 50000,
//   };
// }

// /** Returns rich detail if available, otherwise synthesises from flat product */
// export function getProductBySlug(slug: string): ProductDetail | null {
//   const rich = productDetails.find((p) => p.slug === slug);
//   if (rich) return rich;
//   const flat = products.find((p) => p.slug === slug);
//   return flat ? synthesiseDetail(flat) : null;
// }

// /** All slugs — used for generateStaticParams */
// export function getAllProductSlugs(): string[] {
//   return products.map((p) => p.slug);
// }

// export const bestsellerProducts = products.filter((p) => p.isBestseller);
// export const newArrivalProducts  = products.filter((p) => p.isNew);


// ─── Types ─────────────────────────────────────────────────
export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "hair" | "nails" | "accessories";
  image: string;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
  isSale?: boolean;
  tags: string[];
  variant?: string;
}

export interface ProductVariantOption {
  label: string;
  value: string;
  inStock?: boolean;
}

export interface ProductShade {
  name: string;
  hex: string;
  inStock?: boolean;
}

export interface ProductDetail extends Product {
  description: string;
  images: string[];
  stockCount: number;
  inStock: boolean;
  lengthOptions?: ProductVariantOption[];
  shadeOptions?: ProductShade[];
  details: string[];
  careInstructions: string[];
  freeDeliveryThreshold: number;
  complementarySlugs?: string[]; // for Complete Your Routine
}

// ─── Rich detail records (3 hero products) ────────────────
export const productDetails: ProductDetail[] = [
  {
    id: "bs-1",
    slug: "silky-straight-hd-wig-24",
    name: "Silky Straight HD Wig",
    description: "Experience the ultimate in natural-looking hair with our Silky Straight HD Wig. Crafted from 100% virgin Remy human hair, the ultra-thin HD lace melts seamlessly into all skin tones for an undetectable hairline. Perfect for any occasion — from everyday wear to special events.",
    price: 85000, originalPrice: 110000, category: "hair",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85&fit=crop",
    ],
    rating: 4.9, reviewCount: 312, isBestseller: true,
    stockCount: 8, inStock: true, tags: ["wig", "hd-lace", "straight"], variant: "Full Lace",
    lengthOptions: [
      { label: '14"', value: "14", inStock: true },
      { label: '16"', value: "16", inStock: true },
      { label: '18"', value: "18", inStock: true },
      { label: '20"', value: "20", inStock: true },
      { label: '22"', value: "22", inStock: false },
      { label: '24"', value: "24", inStock: true },
    ],
    details: [
      "100% virgin Remy human hair",
      "Ultra-thin HD Swiss lace — undetectable on all skin tones",
      "Pre-plucked hairline with baby hairs",
      "180% density for natural fullness",
      "Can be coloured, permed, and heat-styled",
      "Adjustable straps + combs for secure fit",
      "Cap size: average (55–56cm) with elastic band",
    ],
    careInstructions: [
      "Wash with sulphate-free shampoo every 2–3 weeks",
      "Deep condition after every wash for 15–20 minutes",
      "Use heat protectant spray before any heat styling",
      "Store on a wig stand away from direct sunlight",
      "Detangle gently from ends to roots with a wide-tooth comb",
    ],
    freeDeliveryThreshold: 50000,
    complementarySlugs: ["rose-satin-pillowcase-set", "silk-bonnet-set", "jade-gua-sha-set"],
  },
  {
    id: "bs-2",
    slug: "cherry-blossom-press-on-set",
    name: "Cherry Blossom Press-On Set",
    description: "Our best-selling Cherry Blossom Press-Ons are handcrafted with a 3D floral design that looks salon-fresh from the first wear. Made with premium ABS material — lightweight, chip-resistant, and flexible for a natural fit.",
    price: 12500, category: "nails",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=800&q=85&fit=crop",
    ],
    rating: 4.8, reviewCount: 198, isBestseller: true,
    stockCount: 3, inStock: true, tags: ["press-on", "nail-art", "floral"], variant: "Short Almond",
    shadeOptions: [
      { name: "Blush Pink",    hex: "#f4b8c1", inStock: true  },
      { name: "Cherry Red",    hex: "#c0392b", inStock: true  },
      { name: "Nude Beige",    hex: "#d4a574", inStock: true  },
      { name: "Dusty Rose",    hex: "#c4788a", inStock: false },
      { name: "Ivory White",   hex: "#f5f0e8", inStock: true  },
      { name: "Deep Burgundy", hex: "#5a1a2a", inStock: true  },
    ],
    details: [
      "24 pieces per set — 12 sizes for a perfect fit",
      "Premium ABS nail material — lightweight & flexible",
      "3D handcrafted cherry blossom floral design",
      "Full coverage gel top coat finish",
      "Includes nail glue + prep pad + mini file",
      "Wear time: up to 3 weeks with nail glue",
      "Reusable up to 3 times when removed carefully",
    ],
    careInstructions: [
      "Prep nails by cleaning with included prep pad",
      "Push back cuticles before applying",
      "Apply glue in a thin, even layer on both surfaces",
      "Press firmly for 30 seconds per nail",
      "To remove: soak in warm water for 10–15 minutes",
      "Never force or peel off — this damages your natural nail",
    ],
    freeDeliveryThreshold: 50000,
    complementarySlugs: ["rose-satin-pillowcase-set", "jade-gua-sha-set", "rose-quartz-face-roller"],
  },
  {
    id: "bs-3",
    slug: "rose-satin-pillowcase-set",
    name: "Rose Satin Pillowcase Set",
    description: "Wake up to better skin and hair every morning. Our Rose Satin Pillowcase Set is crafted from 22 momme mulberry-grade satin — smooth enough to reduce friction on both your hair and skin while you sleep.",
    price: 18000, category: "accessories",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1595475038784-bbe439ff41e6?w=800&q=85&fit=crop",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=85&fit=crop",
    ],
    rating: 4.9, reviewCount: 245, isBestseller: true,
    stockCount: 24, inStock: true, tags: ["silk", "satin", "sleep"], variant: "King · Blush Pink",
    shadeOptions: [
      { name: "Blush Pink",  hex: "#f4b8c1", inStock: true },
      { name: "Ivory White", hex: "#f5f0e8", inStock: true },
      { name: "Sage Green",  hex: "#8fad91", inStock: true },
      { name: "Dusty Lilac", hex: "#c5aed8", inStock: true },
    ],
    details: [
      "22 momme mulberry-grade satin fabric",
      "Set of 2 pillowcases — Standard & King sizes included",
      "Hidden zipper closure for a neat finish",
      "Reduces hair breakage and frizz by up to 43%",
      "Hypoallergenic and gentle on sensitive skin",
      "Temperature-regulating — cool in summer, warm in winter",
      "Machine washable on delicate cycle",
    ],
    careInstructions: [
      "Machine wash cold on delicate/silk cycle",
      "Use gentle, pH-neutral liquid detergent",
      "Do not tumble dry — hang or lay flat to air dry",
      "Iron on lowest setting on reverse side only if needed",
      "Store away from sharp objects and direct sunlight",
    ],
    freeDeliveryThreshold: 50000,
    complementarySlugs: ["silk-bonnet-set", "brow-lamination-kit", "jade-gua-sha-set"],
  },
];

// ─── Flat product list (all products for grids/carousels) ──
export const products: Product[] = [
  // From detail records
  ...productDetails.map((p) => ({
    id: p.id, slug: p.slug, name: p.name, price: p.price,
    originalPrice: p.originalPrice, category: p.category,
    image: p.images[0], rating: p.rating, reviewCount: p.reviewCount,
    isBestseller: p.isBestseller, isNew: p.isNew, isSale: p.isSale,
    tags: p.tags, variant: p.variant,
  })),
  // Extra products (grid/carousel only — page auto-synthesises detail)
  { id:"bs-4", slug:"peruvian-body-wave-bundles", name:"Peruvian Body Wave Bundles", price:62000, originalPrice:75000, category:"hair" as const, image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80&fit=crop", rating:4.7, reviewCount:156, isBestseller:true, tags:["bundles","body-wave"], variant:"3 Bundles · 18 inch" },
  { id:"bs-5", slug:"gel-nail-starter-kit", name:"Gel Nail Starter Kit", price:28500, category:"nails" as const, image:"https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80&fit=crop", rating:4.6, reviewCount:89, isBestseller:true, tags:["gel","kit"], variant:"Complete Set · 32pcs" },
  { id:"bs-6", slug:"jade-gua-sha-set", name:"Jade Gua Sha & Roller Set", price:9500, category:"accessories" as const, image:"https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80&fit=crop", rating:4.8, reviewCount:174, isBestseller:true, tags:["skincare","gua-sha"], variant:"2-Piece Set" },
  { id:"new-1", slug:"burgundy-lace-front-wig", name:"Burgundy Lace Front Wig", price:72000, category:"hair" as const, image:"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=600&q=80&fit=crop", rating:4.7, reviewCount:12, isNew:true, tags:["wig","coloured"], variant:"20 inch · 13x4 Lace" },
  { id:"new-2", slug:"midnight-gel-nail-kit", name:"Midnight Dreams Gel Kit", price:22000, category:"nails" as const, image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop", rating:4.5, reviewCount:8, isNew:true, tags:["gel","dark"], variant:"Dark Edition · 28pcs" },
  { id:"new-3", slug:"rose-quartz-face-roller", name:"Rose Quartz Face Roller", price:7800, category:"accessories" as const, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&fit=crop", rating:4.9, reviewCount:5, isNew:true, tags:["skincare","roller"], variant:"Double Head" },
  { id:"new-4", slug:"deep-wave-closure-wig", name:"Deep Wave 5x5 Closure Wig", price:94000, category:"hair" as const, image:"https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=600&q=80&fit=crop", rating:4.8, reviewCount:19, isNew:true, tags:["wig","closure"], variant:"22 inch · 5x5 Closure" },
  { id:"new-5", slug:"sakura-press-on-nails", name:"Sakura French Tip Press-Ons", price:9800, category:"nails" as const, image:"https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80&fit=crop", rating:4.6, reviewCount:14, isNew:true, tags:["press-on","french"], variant:"24pcs · Medium Coffin" },
  { id:"new-6", slug:"silk-bonnet-set", name:"Luxury Silk Bonnet Set", price:14500, category:"accessories" as const, image:"https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80&fit=crop", rating:4.7, reviewCount:22, isNew:true, tags:["silk","bonnet"], variant:"3-Pack · Mixed Sizes" },
  { id:"new-7", slug:"brow-lamination-kit", name:"Brow Lamination DIY Kit", price:11200, category:"accessories" as const, 
    image:"https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80&fit=crop",
    // image:"https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=600&q=80&fit=crop", 
    rating:4.4, reviewCount:7, isNew:true, tags:["brows","lamination"], variant:"Complete Kit" },
  { id:"new-8", slug:"highlight-wig-ombre", name:"Honey Blonde Ombré Wig", price:89000, category:"hair" as const, image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop", rating:4.9, reviewCount:31, isNew:true, tags:["wig","ombre"], variant:"26 inch · HD Lace" },
];

// ─── Lookup helpers ────────────────────────────────────────

/** Build a full ProductDetail from any flat Product (for pages without rich copy) */
function synthesiseDetail(p: Product): ProductDetail {
  const productIndex = products.findIndex((product) => product.id === p.id);
  const otherProductImages = [
    ...products.slice(productIndex + 1),
    ...products.slice(0, productIndex),
  ]
    .filter((product) => product.image !== p.image)
    .slice(0, 3)
    .map((product) => product.image);

  return {
    ...p,
    description: `${p.name} — a curated beauty essential from Horizon Storefront. Crafted with quality materials and designed to elevate your everyday routine.`,
    images: [p.image, ...otherProductImages],
    stockCount: 15,
    inStock: true,
    details: [
      "Premium quality materials",
      "Carefully curated for our collection",
      "Quality-verified before dispatch",
      "Suitable for all hair/skin types",
    ],
    careInstructions: [
      "Handle with care",
      "Store in a cool, dry place away from direct sunlight",
      "Follow product-specific instructions included in packaging",
    ],
    freeDeliveryThreshold: 50000,
  };
}

/** Returns rich detail if available, otherwise synthesises from flat product */
export function getProductBySlug(slug: string): ProductDetail | null {
  const rich = productDetails.find((p) => p.slug === slug);
  if (rich) return rich;
  const flat = products.find((p) => p.slug === slug);
  return flat ? synthesiseDetail(flat) : null;
}

/** Get complementary products for a given product */
export function getComplementaryProducts(product: ProductDetail): Product[] {
  const slugs = product.complementarySlugs ?? [];
  return slugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean) as Product[];
}

/** All slugs — used for generateStaticParams */
export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export const bestsellerProducts = products.filter((p) => p.isBestseller);
export const newArrivalProducts  = products.filter((p) => p.isNew);