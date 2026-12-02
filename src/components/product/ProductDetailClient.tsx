"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  Heart,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Truck,
  Lock,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import type { Product } from "@/lib/dummy-data/products";
import { useStore } from "@/store/useStore";

// ─── Constants ────────────────────────────────────────────────────────────────
const FREE_DELIVERY_THRESHOLD = 50000;

function formatPrice(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function calculatePetalPoints(price: number, qty: number) {
  return Math.floor((price * qty) / 100);
}

// ─── Extended data keyed by product id ───────────────────────────────────────
// Provides images[], stockCount, details, care, and variant options
// for every product in your existing products.ts
const EXTENDED: Record<
  string,
  {
    images: string[];
    stockCount: number;
    details: string[];
    careInstructions: string[];
    lengthOptions?: { label: string; value: string; available: boolean }[];
    shadeOptions?: { name: string; hex: string; available: boolean }[];
  }
> = {
  "bs-1": {
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
    ],
    stockCount: 14,
    details: [
      "100% virgin human hair, double-drawn",
      "Swiss HD lace — ultra-thin, undetectable",
      "Pre-plucked hairline with baby hairs",
      "Full lace construction · 150% density",
      "Adjustable elastic band + 3 combs",
    ],
    careInstructions: [
      "Wash with sulfate-free shampoo every 2–4 weeks",
      "Deep condition after every wash",
      "Air dry on a wig stand; avoid high heat",
      "Detangle gently from tips to roots",
    ],
    lengthOptions: [
      { label: "18\"", value: "18", available: true },
      { label: "20\"", value: "20", available: true },
      { label: "22\"", value: "22", available: true },
      { label: "24\"", value: "24", available: true },
      { label: "26\"", value: "26", available: false },
    ],
  },
  "bs-2": {
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
    ],
    stockCount: 4,
    details: [
      "24 nails per set (12 sizes, 2 of each)",
      "Ultra-thin flexible gel base",
      "Hand-painted cherry blossom design",
      "High-gloss UV-cured top coat",
      "Includes adhesive tabs + nail glue",
    ],
    careInstructions: [
      "Prep nails: clean, buff, and degrease before application",
      "Avoid prolonged water exposure for first 2 hours",
      "To remove, soak in warm water for 10 minutes",
    ],
    shadeOptions: [
      { name: "Cherry Blossom", hex: "#f5a0b0", available: true },
      { name: "Nude Pink", hex: "#f5cfc0", available: true },
      { name: "White Tip", hex: "#f8f4f0", available: true },
      { name: "Deep Rose", hex: "#c4788a", available: false },
    ],
  },
  "bs-3": {
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
    ],
    stockCount: 22,
    details: [
      "100% premium satin weave",
      "Double-sided for extra softness",
      "Reduces friction and frizz overnight",
      "Hypoallergenic — safe for sensitive skin",
      "Machine washable, cold gentle cycle",
    ],
    careInstructions: [
      "Machine wash cold on delicate cycle",
      "Do not tumble dry — lay flat or hang to dry",
      "Do not iron directly on the satin",
      "Store in the dust bag provided",
    ],
    shadeOptions: [
      { name: "Blush Pink", hex: "#f9d5de", available: true },
      { name: "Ivory", hex: "#f5f0e8", available: true },
      { name: "Charcoal", hex: "#4a4a4a", available: true },
      { name: "Lavender", hex: "#c8b8d8", available: false },
    ],
  },
  "bs-4": {
    images: [
      "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
    ],
    stockCount: 8,
    details: [
      "100% unprocessed virgin Peruvian hair",
      "Natural body wave pattern",
      "Double machine weft — minimal shedding",
      "Can be coloured, bleached, and permed",
      "100g per bundle",
    ],
    careInstructions: [
      "Wash with moisturising shampoo every 2 weeks",
      "Deep condition regularly to maintain wave pattern",
      "Avoid sleeping with wet hair",
      "Apply light oil to seal in moisture",
    ],
    lengthOptions: [
      { label: "14\"", value: "14", available: true },
      { label: "16\"", value: "16", available: true },
      { label: "18\"", value: "18", available: true },
      { label: "20\"", value: "20", available: false },
    ],
  },
  "bs-5": {
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&fit=crop&crop=right",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
    ],
    stockCount: 3,
    details: [
      "48W smart LED/UV lamp (30s cure time)",
      "12 gel colour polishes (8ml each)",
      "Base coat + top coat + matte top coat",
      "Nail forms, clips, files, buffer included",
      "Compact carrying case",
    ],
    careInstructions: [
      "Cure each layer fully under the LED lamp",
      "Apply in thin layers for best longevity",
      "Use cuticle oil daily",
      "Soak off with acetone — do not peel",
    ],
  },
  "bs-6": {
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80&fit=crop&crop=right",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    ],
    stockCount: 18,
    details: [
      "Genuine jade stone gua sha tool",
      "Rose quartz facial roller — dual end",
      "Reduces puffiness and promotes drainage",
      "Smooths fine lines with regular use",
      "Includes velvet storage pouch",
    ],
    careInstructions: [
      "Clean with mild soap and cool water after each use",
      "Dry thoroughly before storing",
      "Do not drop — stone tools can chip or crack",
      "Store in velvet pouch away from heat",
    ],
  },
  "new-1": {
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop&crop=right",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
    ],
    stockCount: 9,
    details: [
      "100% virgin human hair — rich burgundy tone",
      "13x4 HD lace frontal construction",
      "Pre-plucked hairline with baby hairs",
      "Colour-treated; cannot be further bleached",
      "Adjustable band + 3 combs included",
    ],
    careInstructions: [
      "Use colour-safe, sulfate-free shampoo",
      "Deep condition weekly to maintain vibrancy",
      "Air dry; avoid excessive heat styling",
      "Store on a wig stand when not in use",
    ],
    lengthOptions: [
      { label: "16\"", value: "16", available: true },
      { label: "18\"", value: "18", available: true },
      { label: "20\"", value: "20", available: true },
      { label: "22\"", value: "22", available: false },
    ],
  },
  "new-2": {
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&fit=crop&crop=top",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
    ],
    stockCount: 12,
    details: [
      "Dark edition — 14 midnight-toned gel polishes",
      "48W LED lamp with 30s cure time",
      "Includes glitter topcoats and chrome powders",
      "Base + top coat + matte topcoat included",
      "Compact storage case",
    ],
    careInstructions: [
      "Apply in thin, even layers",
      "Cure fully under LED lamp each layer",
      "Use cuticle oil daily for healthy nails",
      "Soak off with acetone wraps — do not peel",
    ],
  },
  "new-3": {
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80&fit=crop&crop=left",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    ],
    stockCount: 25,
    details: [
      "Genuine grade-A rose quartz stone",
      "Double-ended roller (large + small head)",
      "Stays naturally cool for a refreshing feel",
      "Promotes lymphatic drainage and reduces puffiness",
      "Includes velvet storage pouch",
    ],
    careInstructions: [
      "Rinse with cool water and mild soap after each use",
      "Pat dry with a soft cloth",
      "Store in velvet pouch away from heat and sunlight",
      "Do not drop — quartz can chip",
    ],
  },
  "new-4": {
    images: [
      "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=900&q=80&fit=crop&crop=right",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
    ],
    stockCount: 6,
    details: [
      "100% virgin human hair — deep wave pattern",
      "5x5 HD lace closure construction",
      "Pre-plucked, bleached knots",
      "Natural deep wave curl pattern",
      "150% density · adjustable band",
    ],
    careInstructions: [
      "Detangle gently with a wide-tooth comb before washing",
      "Wash with moisturising shampoo and deep conditioner",
      "Scrunch to maintain curl pattern while drying",
      "Use a diffuser on low heat if blow-drying",
    ],
    lengthOptions: [
      { label: "18\"", value: "18", available: true },
      { label: "20\"", value: "20", available: true },
      { label: "22\"", value: "22", available: true },
      { label: "24\"", value: "24", available: false },
    ],
  },
  "new-5": {
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&fit=crop&crop=bottom",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    ],
    stockCount: 20,
    details: [
      "24 press-on nails (medium coffin shape)",
      "Sakura French tip design — hand-painted",
      "Flexible gel base for natural feel",
      "Includes nail glue + adhesive tabs",
      "Lasts up to 3 weeks with glue application",
    ],
    careInstructions: [
      "Prep nails: clean, buff, and degrease",
      "Avoid water for first hour after application",
      "Use cuticle oil around (not on) the nail for longevity",
      "Soak in warm water to remove gently",
    ],
    shadeOptions: [
      { name: "Sakura White", hex: "#f8f0f0", available: true },
      { name: "Blush Pink", hex: "#f9d5de", available: true },
      { name: "Nude Beige", hex: "#f0ddd0", available: true },
    ],
  },
  "new-6": {
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80&fit=crop&crop=top",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    ],
    stockCount: 30,
    details: [
      "3-pack: Small, Medium, Large bonnets",
      "100% mulberry silk, 22 momme",
      "Wide soft elastic — gentle on edges",
      "Double-layer for full hair coverage",
      "Hand-wash or machine wash cold, delicate",
    ],
    careInstructions: [
      "Hand wash in cool water with gentle detergent",
      "Do not wring — press water out gently",
      "Air dry away from direct sunlight",
      "Store in the dust bag provided",
    ],
    shadeOptions: [
      { name: "Blush", hex: "#f9d5de", available: true },
      { name: "Ivory", hex: "#f5f0e8", available: true },
      { name: "Dusty Rose", hex: "#c4788a", available: true },
      { name: "Sage", hex: "#a8c0a8", available: false },
    ],
  },
  "new-7": {
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    ],
    stockCount: 15,
    details: [
      "Professional at-home brow lamination system",
      "Includes lift, fix, and nourishing oil",
      "Results last 4–6 weeks",
      "Suitable for all brow types",
      "Step-by-step instruction card included",
    ],
    careInstructions: [
      "Avoid wetting brows for 24 hours after treatment",
      "Brush brows into shape daily with a spoolie",
      "Apply nourishing oil every 2–3 days",
      "Avoid oil-based makeup removers on brow area",
    ],
  },
  "new-8": {
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop&crop=bottom",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1519415510236-6b5e3a32c66f?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1526413425671-5eab36f66be9?w=900&q=80&fit=crop",
    ],
    stockCount: 7,
    details: [
      "100% virgin human hair — honey blonde ombré",
      "26\" HD lace frontal wig",
      "Pre-coloured: natural black roots to honey blonde",
      "13x4 lace frontal · 150% density",
      "Pre-plucked with baby hairs",
    ],
    careInstructions: [
      "Use colour-safe, sulfate-free shampoo only",
      "Deep condition weekly — blonde hair needs extra moisture",
      "Apply heat protectant before any heat styling",
      "Air dry where possible to preserve the colour",
    ],
    lengthOptions: [
      { label: "22\"", value: "22", available: true },
      { label: "24\"", value: "24", available: true },
      { label: "26\"", value: "26", available: true },
    ],
  },
};

function getExtended(product: Product) {
  return (
    EXTENDED[product.id] ?? {
      images: [product.image],
      stockCount: 15,
      details: [
        `Variant: ${product.variant ?? "Standard"}`,
        "Premium quality — carefully curated",
        "Sourced for excellence and beauty",
      ],
      careInstructions: [
        "Handle with care",
        "Store in a cool, dry place",
        "Follow product-specific care guidance",
      ],
    }
  );
}

// ─── Star display ─────────────────────────────────────────────────────────────
function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24">
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            fill={rating >= i ? "#c4788a" : rating >= i - 0.5 ? "#e8a0b0" : "#f5dde3"}
            stroke={rating >= i || rating >= i - 0.5 ? "#c4788a" : "#e8c4cc"}
            strokeWidth="1"
          />
        </svg>
      ))}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  NEW: { bg: "#c4788a", color: "#fff" },
  POPULAR: { bg: "#e8d5f0", color: "#7a4090" },
  SALE: { bg: "#c4324a", color: "#fff" },
  "ALMOST GONE": { bg: "#f5c060", color: "#5a3800" },
  "SOLD OUT": { bg: "#9a7080", color: "#fff" },
};

function ProductBadge({ label }: { label: string }) {
  const s = BADGE_STYLES[label.toUpperCase()] ?? { bg: "#f0c4ce", color: "#5a2a35" };
  return (
    <span
      className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full"
      style={{ backgroundColor: s.bg, color: s.color, fontFamily: "'Nunito', sans-serif" }}
    >
      {label.toUpperCase()}
    </span>
  );
}

// ─── Accordion ────────────────────────────────────────────────────────────────
function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid #f5dde3" }}>
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center justify-between py-4 text-left transition-opacity hover:opacity-70">
        <span className="font-semibold text-sm" style={{ color: "#3d1a24", fontFamily: "'Lora', Georgia, serif" }}>{title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} style={{ color: "#c4788a" }} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} style={{ overflow: "hidden" }}>
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Stock status ─────────────────────────────────────────────────────────────
function StockStatus({ stockCount }: { stockCount: number }) {
  if (stockCount === 0) return (
    <div className="flex items-center gap-1.5">
      <XCircle size={15} style={{ color: "#c4324a" }} />
      <span className="text-sm font-semibold" style={{ color: "#c4324a", fontFamily: "'Nunito', sans-serif" }}>Sold Out</span>
    </div>
  );
  if (stockCount <= 5) return (
    <div className="flex items-center gap-1.5">
      <AlertTriangle size={15} style={{ color: "#c08020" }} />
      <span className="text-sm font-semibold" style={{ color: "#c08020", fontFamily: "'Nunito', sans-serif" }}>⚠ Only {stockCount} left!</span>
    </div>
  );
  return (
    <div className="flex items-center gap-1.5">
      <CheckCircle size={15} style={{ color: "#3a8a60" }} />
      <span className="text-sm font-semibold" style={{ color: "#3a8a60", fontFamily: "'Nunito', sans-serif" }}>✓ In Stock</span>
    </div>
  );
}

// ─── Desktop Gallery ──────────────────────────────────────────────────────────
function DesktopGallery({ images, badges, isWishlisted, onWishlistToggle }: { images: string[]; badges: string[]; isWishlisted: boolean; onWishlistToggle: () => void }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    setMousePos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <div className="flex flex-col gap-4 lg:sticky lg:top-24">
      <div className="relative">
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
          {badges.map((b) => <ProductBadge key={b} label={b} />)}
        </div>
        <button onClick={onWishlistToggle} className="absolute top-4 right-4 z-10 p-2.5 rounded-full transition-all hover:scale-110 active:scale-95" style={{ backgroundColor: "rgba(255,248,250,0.92)", backdropFilter: "blur(8px)" }}>
          <Heart size={20} fill={isWishlisted ? "#c4788a" : "none"} stroke="#c4788a" />
        </button>
        <div ref={imgRef} className="relative rounded-3xl overflow-hidden cursor-crosshair" style={{ aspectRatio: "1/1", backgroundColor: "#fff0f4" }} onMouseEnter={() => setZoomed(true)} onMouseLeave={() => setZoomed(false)} onMouseMove={handleMouseMove}>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0"
              style={{ transformOrigin: `${mousePos.x}% ${mousePos.y}%`, transform: zoomed ? "scale(1.8)" : "scale(1)", transition: zoomed ? "transform 0.1s ease-out" : "transform 0.3s ease-out, opacity 0.3s" }}>
              <Image src={images[active]} alt="Product" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority={active === 0} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {images.map((img, i) => (
          <button key={i} onClick={() => setActive(i)} className="relative shrink-0 rounded-xl overflow-hidden transition-all"
            style={{ width: 72, height: 72, border: active === i ? "2.5px solid #c4788a" : "2px solid #f5dde3", boxShadow: active === i ? "0 0 0 3px #f9d5de" : "none" }}>
            <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="72px" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Mobile Gallery ───────────────────────────────────────────────────────────
function MobileGallery({ images, badges }: { images: string[]; badges: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [current, setCurrent] = useState(0);
  if (emblaApi) emblaApi.on("select", () => setCurrent(emblaApi.selectedScrollSnap()));
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
        <div className="flex">
          {images.map((img, i) => (
            <div key={i} className="relative shrink-0 w-full" style={{ aspectRatio: "1/1" }}>
              <Image src={img} alt={`Slide ${i + 1}`} fill className="object-cover" sizes="100vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
        {badges.map((b) => <ProductBadge key={b} label={b} />)}
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <button key={i} onClick={() => emblaApi?.scrollTo(i)} className="rounded-full transition-all"
            style={{ width: current === i ? 20 : 6, height: 6, backgroundColor: current === i ? "#c4788a" : "rgba(255,255,255,0.7)" }} />
        ))}
      </div>
    </div>
  );
}

// ─── Info Panel ───────────────────────────────────────────────────────────────
function InfoPanel({ product, extended, isWishlisted, onWishlistToggle }: { product: Product; extended: ReturnType<typeof getExtended>; isWishlisted: boolean; onWishlistToggle: () => void }) {
  const addToCart = useStore((s) => s.addToCart);
  const setCartOpen = useStore((s) => s.setCartOpen);

  const [qty, setQty] = useState(1);
  const [selectedLength, setSelectedLength] = useState(extended.lengthOptions?.find((o) => o.available)?.value ?? "");
  const [selectedShade, setSelectedShade] = useState(extended.shadeOptions?.find((o) => o.available)?.name ?? "");

  const maxQty = Math.min(extended.stockCount || 10, 10);
  const points = calculatePetalPoints(product.price, qty);
  const deliveryGap = FREE_DELIVERY_THRESHOLD - product.price * qty;
  const categoryLabel = product.category === "hair" ? "Hair" : product.category === "nails" ? "Nails" : "Accessories";

  const handleAddToCart = () => {
    if (extended.stockCount === 0) return;
    addToCart(product as any, { length: selectedLength, shade: selectedShade });
    setCartOpen(true);
    toast.success("Added to bag! 🛍️");
  };

  return (
    <div className="flex flex-col gap-5 lg:sticky lg:top-24">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs flex-wrap" style={{ fontFamily: "'Nunito', sans-serif" }}>
        {[{ label: "Home", href: "/" }, { label: categoryLabel, href: `/shop/${product.category}` }, { label: product.name, href: "#" }].map((crumb, i, arr) => (
          <span key={crumb.label} className="flex items-center gap-1">
            <Link href={crumb.href} className="transition-opacity hover:opacity-60" style={{ color: i === arr.length - 1 ? "#3d1a24" : "#a05060" }}>{crumb.label}</Link>
            {i < arr.length - 1 && <ChevronRight size={10} style={{ color: "#c4788a" }} />}
          </span>
        ))}
      </nav>

      {/* Name */}
      <h1 className="text-3xl sm:text-4xl leading-tight" style={{ fontFamily: "'Lora', Georgia, serif", color: "#3d1a24" }}>{product.name}</h1>

      {/* Variant */}
      {product.variant && <p className="text-sm" style={{ color: "#a05060", fontFamily: "'Nunito', sans-serif" }}>{product.variant}</p>}

      {/* Rating */}
      <a href="#reviews" className="flex items-center gap-2 w-fit group">
        <Stars rating={product.rating} size={16} />
        <span className="text-sm font-semibold" style={{ color: "#c4788a", fontFamily: "'Nunito', sans-serif" }}>{product.rating}</span>
        <span className="text-sm underline underline-offset-2 group-hover:opacity-60 transition-opacity" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>({product.reviewCount} reviews)</span>
      </a>

      {/* Price */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="text-4xl font-normal" style={{ fontFamily: "'Italiana', Georgia, serif", color: "#c4788a" }}>{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <>
            <span className="text-lg line-through" style={{ color: "#c0a0a8", fontFamily: "'Nunito', sans-serif" }}>{formatPrice(product.originalPrice)}</span>
            <span className="text-sm font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "#fce8ed", color: "#c4324a", fontFamily: "'Nunito', sans-serif" }}>
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          </>
        )}
      </div>

      {/* Stock */}
      <StockStatus stockCount={extended.stockCount} />

      <div className="h-px" style={{ backgroundColor: "#f5dde3" }} />

      {/* Length options */}
      {extended.lengthOptions && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
            Length: <span style={{ color: "#c4788a" }}>{selectedLength ? `${selectedLength}"` : "Select"}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {extended.lengthOptions.map((opt) => (
              <button key={opt.value} disabled={!opt.available} onClick={() => setSelectedLength(opt.value)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ backgroundColor: selectedLength === opt.value ? "#c4788a" : opt.available ? "#fff0f4" : "#f0f0f0", color: selectedLength === opt.value ? "#fff" : opt.available ? "#5a2a35" : "#b0a0a8", border: selectedLength === opt.value ? "none" : "1.5px solid #f5dde3", fontFamily: "'Nunito', sans-serif", textDecoration: opt.available ? "none" : "line-through", cursor: opt.available ? "pointer" : "not-allowed", opacity: opt.available ? 1 : 0.5 }}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Shade options */}
      {extended.shadeOptions && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
            Shade: <span style={{ color: "#c4788a" }}>{selectedShade || "Select"}</span>
          </span>
          <div className="flex flex-wrap gap-2.5">
            {extended.shadeOptions.map((shade) => (
              <button key={shade.name} disabled={!shade.available} onClick={() => setSelectedShade(shade.name)} title={shade.name}
                className="relative rounded-full transition-all hover:scale-110"
                style={{ width: 32, height: 32, backgroundColor: shade.hex, border: selectedShade === shade.name ? "3px solid #c4788a" : "2px solid rgba(0,0,0,0.08)", boxShadow: selectedShade === shade.name ? "0 0 0 3px #fff, 0 0 0 5px #c4788a" : "none", opacity: shade.available ? 1 : 0.35, cursor: shade.available ? "pointer" : "not-allowed" }} />
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>Quantity</span>
        <div className="flex items-center w-fit rounded-full overflow-hidden" style={{ border: "1.5px solid #f5dde3" }}>
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="w-10 h-10 flex items-center justify-center font-bold text-lg transition-colors hover:bg-pink-50 disabled:opacity-40" style={{ color: "#c4788a" }}>−</button>
          <span className="w-10 text-center font-bold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>{qty}</span>
          <button onClick={() => setQty((q) => Math.min(maxQty, q + 1))} disabled={qty >= maxQty} className="w-10 h-10 flex items-center justify-center font-bold text-lg transition-colors hover:bg-pink-50 disabled:opacity-40" style={{ color: "#c4788a" }}>+</button>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-3">
        <button onClick={handleAddToCart} disabled={extended.stockCount === 0}
          className="w-full py-4 rounded-full font-bold text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: "linear-gradient(135deg, #c4788a 0%, #a05060 100%)", color: "#fff", fontFamily: "'Nunito', sans-serif", boxShadow: "0 6px 24px rgba(196,120,138,0.35)" }}>
          <ShoppingBag size={18} />
          {extended.stockCount > 0 ? "Add to Bag" : "Sold Out"}
        </button>
        <button onClick={onWishlistToggle}
          className="w-full py-4 rounded-full font-bold text-base flex items-center justify-center gap-2 transition-all hover:bg-pink-50 active:scale-[0.98]"
          style={{ border: "2px solid #c4788a", color: "#c4788a", backgroundColor: "transparent", fontFamily: "'Nunito', sans-serif" }}>
          <Heart size={18} fill={isWishlisted ? "#c4788a" : "none"} />
          {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
        </button>
      </div>

      {/* Delivery info */}
      <div className="flex flex-col gap-3 p-4 rounded-2xl" style={{ backgroundColor: "#fff0f4", border: "1px solid #f5dde3" }}>
        <div className="flex items-start gap-2.5">
          <Truck size={16} className="mt-0.5 shrink-0" style={{ color: "#c4788a" }} />
          <p className="text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
            {deliveryGap <= 0 ? "🚚 Free delivery to Lagos for this order!" : `Add ${formatPrice(deliveryGap)} more for free delivery`}
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <Sparkles size={16} className="mt-0.5 shrink-0" style={{ color: "#c4788a" }} />
          <p className="text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
            You'll earn <span className="font-bold" style={{ color: "#c4788a" }}>{points} PetalPoints</span> on this order
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <Lock size={16} className="mt-0.5 shrink-0" style={{ color: "#c4788a" }} />
          <p className="text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>Secure checkout via Paystack &amp; Flutterwave</p>
        </div>
      </div>

      {/* Accordions */}
      <div className="flex flex-col" style={{ borderTop: "1px solid #f5dde3" }}>
        <Accordion title="Description" defaultOpen>
          <p className="text-sm leading-relaxed" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
            Premium quality {product.name.toLowerCase()}{product.variant ? ` — ${product.variant}` : ""}. Carefully sourced and curated for our clients who deserve only the best.
          </p>
        </Accordion>
        <Accordion title="Product Details">
          <ul className="flex flex-col gap-1.5">
            {extended.details.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
                <span style={{ color: "#c4788a" }}>✦</span>{d}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Care Instructions">
          <ul className="flex flex-col gap-1.5">
            {extended.careInstructions.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
                <span style={{ color: "#c4788a" }}>✦</span>{c}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Shipping & Returns">
          <div className="flex flex-col gap-2 text-sm" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
            <p>🚚 <strong>Same-day dispatch</strong> for orders placed before 1 PM.</p>
            <p>📦 Lagos: <strong>Next day</strong> · Nationwide: <strong>2–3 business days</strong></p>
            <p>💝 Free delivery on orders over ₦50,000.</p>
            <p>🔄 <strong>14-day hassle-free returns</strong> — unopened, in original packaging.</p>
            <p>Contact <span style={{ color: "#c4788a" }}>hello@horizonstorefront.ng</span> to initiate a return.</p>
          </div>
        </Accordion>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function ProductDetailClient({ product }: { product: Product }) {
  const wishlistItems = useStore((s) => s.wishlistItems);
  const addToWishlist = useStore((s) => s.addToWishlist);
  const removeFromWishlist = useStore((s) => s.removeFromWishlist);

  const isWishlisted = wishlistItems.some((w: any) => w.id === product.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast("Removed from wishlist", { icon: "💔" });
    } else {
      addToWishlist(product as any);
      toast.success("Saved to wishlist 🌸");
    }
  };

  const extended = getExtended(product);

  const badges: string[] = [];
  if (product.isNew) badges.push("NEW");
  if (product.isBestseller) badges.push("POPULAR");
  if (product.isSale || product.originalPrice) badges.push("SALE");
  if (extended.stockCount > 0 && extended.stockCount <= 5) badges.push("ALMOST GONE");
  if (extended.stockCount === 0) badges.push("SOLD OUT");

  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="hidden lg:block">
            <DesktopGallery images={extended.images} badges={badges} isWishlisted={isWishlisted} onWishlistToggle={handleWishlistToggle} />
          </div>
          <div className="lg:hidden">
            <MobileGallery images={extended.images} badges={badges} />
          </div>
          <InfoPanel product={product} extended={extended} isWishlisted={isWishlisted} onWishlistToggle={handleWishlistToggle} />
        </div>
      </div>
    </main>
  );
}