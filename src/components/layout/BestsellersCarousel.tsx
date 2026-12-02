"use client";

import Link from "next/link";
import { useEffect, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product/ProductCard";
import { bestsellerProducts } from "@/lib/dummy-data/products";

function SectionHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
    >
      <div>
        <span
          className="inline-block mb-2"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#c4788a",
          }}
        >
          ✦ CLIENT FAVOURITES
        </span>
        <h2
          style={{
            fontFamily: "'Lora', Georgia, serif",
            fontSize: "clamp(1.75rem, 4vw, 2.8rem)",
            color: "#2d1a20",
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          Our Most-Loved Products
        </h2>
        <p
          className="mt-1.5"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "#8a5a68",
          }}
        >
          The products our community keeps coming back to.
        </p>
      </div>

      <Link
        href="/shop"
        className="shrink-0 inline-flex items-center gap-1.5"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 700,
          color: "#c4788a",
          letterSpacing: "0.04em",
          textDecoration: "underline",
          textUnderlineOffset: "4px",
        }}
      >
        View All →
      </Link>
    </motion.div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center h-11 w-11 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
      style={{
        backgroundColor: "#fce8ed",
        border: "1px solid #f0c4ce",
        color: "#c4788a",
        boxShadow: "0 2px 12px rgba(196,120,138,0.15)",
      }}
      aria-label={direction === "prev" ? "Previous" : "Next"}
    >
      {direction === "prev"
        ? <ChevronLeft size={19} strokeWidth={2.5} />
        : <ChevronRight size={19} strokeWidth={2.5} />
      }
    </button>
  );
}

export default function BestsellersCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
  });

  const isHoveredRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    intervalRef.current = setInterval(() => {
      if (!isHoveredRef.current) emblaApi.scrollNext();
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [emblaApi]);

  return (
    <section
      className="py-20 px-6 lg:px-10"
      style={{ background: "linear-gradient(180deg, #fdf0f5 0%, #fff8fa 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader />

        <div
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; }}
        >
          {/* ── Embla viewport: overflow-hidden is CRITICAL ── */}
          <div
            ref={emblaRef}
            style={{ overflow: "hidden" }}
          >
            {/* ── Embla container: must be flex, no wrap ── */}
            <div
              style={{
                display: "flex",
                gap: "20px",
                touchAction: "pan-y pinch-zoom",
              }}
            >
              {bestsellerProducts.map((product, i) => (
                <div
                  key={product.id}
                  style={{
                    // Mobile: 1.2 cards visible (peek effect)
                    flex: "0 0 calc((100% - 20px) / 1.2)",
                    minWidth: 0,
                  }}
                  className="embla-card"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow controls */}
          <div className="flex items-center justify-end gap-2 mt-7">
            <ArrowButton direction="prev" onClick={scrollPrev} />
            <ArrowButton direction="next" onClick={scrollNext} />
          </div>
        </div>
      </div>

      {/* Responsive slide widths via style tag */}
      <style>{`
        .embla-card {
          flex: 0 0 calc((100% - 20px) / 1.2) !important;
          min-width: 0;
        }
        @media (min-width: 768px) {
          .embla-card {
            flex: 0 0 calc((100% - 40px) / 2) !important;
          }
        }
        @media (min-width: 1024px) {
          .embla-card {
            flex: 0 0 calc((100% - 60px) / 4) !important;
          }
        }
      `}</style>
    </section>
  );
}