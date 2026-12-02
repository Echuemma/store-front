"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/store/useStore";
import type { Product } from "@/lib/dummy-data/products";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

interface RecentlyViewedProps {
  currentProduct: Product;
}

export function RecentlyViewed({ currentProduct }: RecentlyViewedProps) {
  const recentlyViewed   = useStore((s) => s.recentlyViewed);
  const addToRecentlyViewed = useStore((s) => s.addToRecentlyViewed);

  // Track current product on mount
  useEffect(() => {
    addToRecentlyViewed(currentProduct);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentProduct.id]);

  // Exclude current product from strip
  const strip = recentlyViewed.filter((p) => p.id !== currentProduct.id);

  if (strip.length === 0) return null;

  return (
    <section
      className="py-12 px-5 lg:px-10"
      style={{ backgroundColor: "#fff8fa", borderTop: "1px solid #f0c4ce" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#c4788a",
                display: "block",
                marginBottom: 2,
              }}
            >
              ✦ YOUR HISTORY
            </span>
            <h3
              style={{
                fontFamily: "'Italiana', Georgia, serif",
                fontSize: "1.5rem",
                color: "#2d1a20",
                lineHeight: 1.1,
              }}
            >
              Recently Viewed
            </h3>
          </div>
        </div>

        {/* Horizontal scroll strip */}
        <div
          className="flex gap-4 overflow-x-auto pb-3"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <AnimatePresence mode="popLayout">
            {strip.map((product) => (
              <RecentlyViewedCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

// ── Mini card ─────────────────────────────────────────────
function RecentlyViewedCard({ product }: { product: Product }) {
  // We need removeFromWishlist — use a store method
  // Actually we need removeFromRecentlyViewed — check store
  const store = useStore();

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Remove from recentlyViewed by filtering
    // The store's addToRecentlyViewed dedupes, so we use a direct update
    // Since there's no removeFromRecentlyViewed, we'll dispatch via the store directly
    useStore.setState((s) => ({
      recentlyViewed: s.recentlyViewed.filter((p) => p.id !== product.id),
    }));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.88, x: -20 }}
      transition={{ duration: 0.28 }}
      className="relative shrink-0 group"
      style={{ width: 140 }}
    >
      <Link href={`/product/${product.slug}`} className="flex flex-col gap-2">
        {/* Image */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{ aspectRatio: "3/4" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-400 group-hover:scale-105"
            sizes="140px"
          />

          {/* Remove button */}
          <motion.button
            onClick={handleRemove}
            initial={{ opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-2 flex items-center justify-center h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              backgroundColor: "rgba(255,248,250,0.95)",
              border: "1px solid #f0c4ce",
              color: "#c4788a",
            }}
            aria-label={`Remove ${product.name} from recently viewed`}
          >
            <X size={11} />
          </motion.button>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-0.5">
          <p
            className="truncate leading-snug"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              fontSize: "0.78rem",
              fontWeight: 500,
              color: "#2d1a20",
            }}
          >
            {product.name}
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "#c4788a",
            }}
          >
            {fmt(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}