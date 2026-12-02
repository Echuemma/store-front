"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/dummy-data/products";

interface YouMayAlsoLoveProps {
  products: Product[];
  category: string;
  categorySlug: string;
}

export function YouMayAlsoLove({ products, category, categorySlug }: YouMayAlsoLoveProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const isHoveredRef = useRef(false);
  const intervalRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    intervalRef.current = setInterval(() => {
      if (!isHoveredRef.current) emblaApi.scrollNext();
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [emblaApi]);

  if (products.length === 0) return null;

  return (
    <section
      className="py-16 px-5 lg:px-10"
      style={{ backgroundColor: "#fdf0f5" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex items-end justify-between gap-4 mb-8"
        >
          <div>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#c4788a",
                display: "block",
                marginBottom: 4,
              }}
            >
              ✦ YOU MAY ALSO LOVE
            </span>
            <h2
              style={{
                fontFamily: "'Italiana', Georgia, serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                color: "#2d1a20",
                lineHeight: 1.1,
              }}
            >
              More in {category}
            </h2>
          </div>

          <Link
            href={`/shop/${categorySlug}`}
            className="shrink-0 inline-flex items-center gap-1"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "#c4788a",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            View All {category} →
          </Link>
        </motion.div>

        {/* Carousel */}
        <div
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; }}
        >
          <div ref={emblaRef} style={{ overflow: "hidden" }}>
            <div style={{ display: "flex", gap: 20 }}>
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  style={{
                    // Mobile: 1.5 visible, Desktop: 3 visible
                    flex: "0 0 calc((100% - 20px) / 1.5)",
                    minWidth: 0,
                  }}
                  className="also-love-slide"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Arrow controls */}
          <div className="flex items-center justify-end gap-2 mt-6">
            <ArrowBtn direction="prev" onClick={scrollPrev} />
            <ArrowBtn direction="next" onClick={scrollNext} />
          </div>
        </div>
      </div>

      <style>{`
        .also-love-slide {
          flex: 0 0 calc((100% - 20px) / 1.5) !important;
          min-width: 0;
        }
        @media (min-width: 768px) {
          .also-love-slide {
            flex: 0 0 calc((100% - 40px) / 2) !important;
          }
        }
        @media (min-width: 1024px) {
          .also-love-slide {
            flex: 0 0 calc((100% - 60px) / 3) !important;
          }
        }
      `}</style>
    </section>
  );
}

function ArrowBtn({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center h-10 w-10 rounded-full transition-all hover:scale-105 active:scale-95"
      style={{
        backgroundColor: "#fce8ed",
        border: "1px solid #f0c4ce",
        color: "#c4788a",
      }}
      aria-label={direction === "prev" ? "Previous" : "Next"}
    >
      {direction === "prev" ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </button>
  );
}