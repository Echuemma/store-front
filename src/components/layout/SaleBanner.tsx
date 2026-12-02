"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Countdown } from "@/components/shared/Countdown";

// ─── Dummy sale products ──────────────────────────────────
const saleProducts = [
  {
    id: "1",
    name: "Brazilian Body Wave",
    originalPrice: 85000,
    salePrice: 51000,
    discount: "40% OFF",
    emoji: "👑",
    bg: "#fce8ed",
  },
  {
    id: "2",
    name: "HD Lace Frontal",
    originalPrice: 42000,
    salePrice: 29400,
    discount: "30% OFF",
    emoji: "✨",
    bg: "#f5e8fc",
  },
  {
    id: "3",
    name: "Press-On Nail Set",
    originalPrice: 12500,
    salePrice: 8750,
    discount: "30% OFF",
    emoji: "💅",
    bg: "#e8f5fc",
  },
];

const fmt = (n: number) =>
  "₦" + n.toLocaleString("en-NG");

// ─── Mini product card ─────────────────────────────────────
function SaleProductCard({
  product,
}: {
  product: (typeof saleProducts)[0];
}) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-2xl shrink-0 w-full"
      style={{
        backgroundColor: "rgba(255,248,250,0.12)",
        border: "1px solid rgba(255,255,255,0.2)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Emoji thumbnail */}
      <div
        className="flex items-center justify-center rounded-xl shrink-0"
        style={{
          width: 52,
          height: 52,
          backgroundColor: product.bg,
          fontSize: "1.5rem",
        }}
      >
        {product.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="truncate"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.92rem",
            fontWeight: 600,
            color: "#fff",
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 800,
              color: "#fff",
            }}
          >
            {fmt(product.salePrice)}
          </span>
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.7rem",
              color: "rgba(255,255,255,0.55)",
              textDecoration: "line-through",
            }}
          >
            {fmt(product.originalPrice)}
          </span>
        </div>
      </div>

      {/* Discount badge */}
      <span
        className="shrink-0 px-2 py-1 rounded-full"
        style={{
          backgroundColor: "rgba(255,248,250,0.25)",
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.6rem",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "0.06em",
          whiteSpace: "nowrap",
        }}
      >
        {product.discount}
      </span>
    </div>
  );
}

// ─── Main SaleBanner ─────────────────────────────────────
export default function SaleBanner() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + saleProducts.length) % saleProducts.length);
  const next = () =>
    setCurrent((c) => (c + 1) % saleProducts.length);

  return (
    <section
      className="relative overflow-hidden py-14 px-6 lg:px-10"
      style={{
        background:
          "linear-gradient(135deg, #5a2a35 0%, #8a3a50 30%, #c4788a 65%, #d4a0b0 100%)",
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-24 -left-24 rounded-full opacity-10 pointer-events-none"
        style={{ width: 300, height: 300, backgroundColor: "#fff" }}
      />
      <div
        className="absolute -bottom-20 -right-20 rounded-full opacity-10 pointer-events-none"
        style={{ width: 280, height: 280, backgroundColor: "#fff" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-5 pointer-events-none"
        style={{ width: 600, height: 600, backgroundColor: "#fff" }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* ── LEFT: headline + countdown ── */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Eyebrow */}
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-block mb-3 px-3 py-1 rounded-full"
              style={{
                backgroundColor: "rgba(255,248,250,0.18)",
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(255,248,250,0.9)",
                border: "1px solid rgba(255,248,250,0.25)",
              }}
            >
              🌹 LIMITED TIME OFFER
            </motion.span>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              style={{
                fontFamily: "'Italiana', Georgia, serif",
                fontSize: "clamp(2rem, 5vw, 3.8rem)",
                color: "#fff8fa",
                lineHeight: 1.05,
                letterSpacing: "0.01em",
                marginBottom: 6,
              }}
            >
              UP TO 40% OFF
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{
                fontFamily: "'Lora', Georgia, serif",
                fontStyle: "italic",
                fontSize: "1rem",
                color: "rgba(255,248,250,0.78)",
                marginBottom: 24,
              }}
            >
              End of Season Sale — Don't miss out ✨
            </motion.p>

            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="mb-8"
            >
              <p
                className="mb-2 text-center lg:text-left"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,248,250,0.6)",
                }}
              >
                Sale ends in
              </p>
              <Countdown />
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <Link
                href="/sale"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold transition-all hover:scale-105 hover:shadow-xl active:scale-95"
                style={{
                  backgroundColor: "#fff8fa",
                  color: "#5a2a35",
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.85rem",
                  letterSpacing: "0.04em",
                  boxShadow: "0 6px 24px rgba(90,42,53,0.3)",
                }}
              >
                Shop the Sale →
              </Link>
            </motion.div>
          </div>

          {/* ── RIGHT: mini product carousel ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.55 }}
            className="w-full lg:w-80 flex flex-col gap-3"
          >
            {/* Header row */}
            <div className="flex items-center justify-between mb-1">
              <span
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,248,250,0.6)",
                }}
              >
                Featured Deals
              </span>
              <div className="flex gap-1">
                <button
                  onClick={prev}
                  className="flex items-center justify-center h-7 w-7 rounded-full transition-colors hover:bg-white/20"
                  style={{ color: "rgba(255,248,250,0.7)" }}
                  aria-label="Previous"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={next}
                  className="flex items-center justify-center h-7 w-7 rounded-full transition-colors hover:bg-white/20"
                  style={{ color: "rgba(255,248,250,0.7)" }}
                  aria-label="Next"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2.5">
              {[...saleProducts.slice(current), ...saleProducts.slice(0, current)]
                .slice(0, 3)
                .map((product, i) => (
                  <motion.div
                    key={product.id + current}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.3 }}
                  >
                    <SaleProductCard product={product} />
                  </motion.div>
                ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-1.5 mt-1">
              {saleProducts.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 20 : 6,
                    height: 6,
                    backgroundColor:
                      i === current
                        ? "rgba(255,248,250,0.9)"
                        : "rgba(255,248,250,0.3)",
                    border: "none",
                    cursor: "pointer",
                  }}
                  aria-label={`Go to product ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}