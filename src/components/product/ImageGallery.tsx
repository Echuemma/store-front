"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Heart } from "lucide-react";
import { useStore } from "@/store/useStore";
import { fireToast } from "@/components/ui/Toast";
import type { ProductDetail } from "@/lib/dummy-data/products";

interface ImageGalleryProps {
  product: ProductDetail;
}

export function ImageGallery({ product }: ImageGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isWishlisted   = useStore((s) => s.isWishlisted)(product.id);

  // Mobile Embla
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const handleThumb = (idx: number) => {
    setActiveIdx(idx);
  };

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIdx(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const handleWishlist = () => {
    toggleWishlist(product);
    fireToast(
      isWishlisted ? "wishlist-remove" : "wishlist-add",
      isWishlisted ? "Removed from wishlist" : `${product.name} saved ❤️`
    );
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="flex flex-col gap-4">

      {/* ── DESKTOP: Main image + thumbnails ── */}
      <div className="hidden md:flex flex-col gap-3">

        {/* Main image */}
        <div
          className="relative rounded-3xl overflow-hidden group"
          style={{ aspectRatio: "1/1" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[activeIdx]}
                alt={`${product.name} view ${activeIdx + 1}`}
                fill
                priority={activeIdx === 0}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ transformOrigin: "center center" }}
                sizes="(max-width: 1024px) 50vw, 560px"
              />
            </motion.div>
          </AnimatePresence>

          {/* Badges top-left */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {product.isNew && <Chip label="NEW" bg="#c4788a" color="#fff" />}
            {product.isBestseller && !product.isNew && <Chip label="POPULAR" bg="#ead5f0" color="#5a2a35" />}
            {discount && <Chip label={`-${discount}% SALE`} bg="#5a2a35" color="#fff" />}
            {product.stockCount <= 5 && product.inStock && (
              <Chip label={`ONLY ${product.stockCount} LEFT`} bg="#fde8d0" color="#5a3a1a" />
            )}
          </div>

          {/* Wishlist top-right */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.88 }}
            className="absolute top-4 right-4 z-10 flex items-center justify-center h-11 w-11 rounded-full transition-colors"
            style={{
              backgroundColor: "rgba(255,248,250,0.92)",
              border: `1.5px solid ${isWishlisted ? "#c4788a" : "#f0c4ce"}`,
              backdropFilter: "blur(4px)",
            }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          >
            <Heart
              size={18}
              fill={isWishlisted ? "#c4788a" : "none"}
              stroke={isWishlisted ? "#c4788a" : "#8a5060"}
              strokeWidth={1.8}
            />
          </motion.button>
        </div>

        {/* Thumbnail strip */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {product.images.map((src, i) => (
            <button
              key={i}
              onClick={() => handleThumb(i)}
              className="shrink-0 relative rounded-xl overflow-hidden transition-all duration-200"
              style={{
                width: 76,
                height: 76,
                border: `2px solid ${activeIdx === i ? "#c4788a" : "transparent"}`,
                outline: activeIdx === i ? "2px solid #f0c4ce" : "none",
                outlineOffset: 2,
                opacity: activeIdx === i ? 1 : 0.72,
              }}
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={src}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-110"
                sizes="76px"
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── MOBILE: Embla swipe carousel ── */}
      <div className="md:hidden">
        <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "1/1" }}>
          <div ref={emblaRef} className="h-full overflow-hidden">
            <div className="flex h-full">
              {product.images.map((src, i) => (
                <div key={i} className="relative flex-none w-full h-full">
                  <Image
                    src={src}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Wishlist on mobile */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.88 }}
            className="absolute top-4 right-4 z-10 flex items-center justify-center h-10 w-10 rounded-full"
            style={{
              backgroundColor: "rgba(255,248,250,0.92)",
              border: `1.5px solid ${isWishlisted ? "#c4788a" : "#f0c4ce"}`,
            }}
          >
            <Heart size={16} fill={isWishlisted ? "#c4788a" : "none"} stroke={isWishlisted ? "#c4788a" : "#8a5060"} strokeWidth={2} />
          </motion.button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-1.5 mt-3">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === activeIdx ? 20 : 7,
                height: 7,
                backgroundColor: i === activeIdx ? "#c4788a" : "#f0c4ce",
                border: "none",
                cursor: "pointer",
              }}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Chip({ label, bg, color }: { label: string; bg: string; color: string }) {
  return (
    <span
      className="inline-block px-3 py-1 rounded-full"
      style={{
        backgroundColor: bg, color,
        fontFamily: "'Nunito', sans-serif",
        fontSize: "0.6rem", fontWeight: 800,
        letterSpacing: "0.1em", textTransform: "uppercase",
        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
      }}
    >
      {label}
    </span>
  );
}