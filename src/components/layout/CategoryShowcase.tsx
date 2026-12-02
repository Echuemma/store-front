"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

// ─── Category data ────────────────────────────────────────
const categories = [
  {
    id: "hair",
    label: "HAIR",
    sublabels: "Wigs · Weaves · Extensions",
    badge: "120+ Products",
    emoji: "💇‍♀️",
    href: "/shop/hair",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=85&fit=crop&crop=top",
    overlayFrom: "rgba(30,10,15,0)",
    overlayTo: "rgba(30,10,15,0.82)",
    overlayHover: "rgba(30,10,15,0.92)",
    accentColor: "#f4b8c1",
  },
  {
    id: "nails",
    label: "NAILS",
    sublabels: "Press-On · Gel · Acrylic",
    badge: "Kits & Art",
    emoji: "💅",
    href: "/shop/nails",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop&crop=center",
    overlayFrom: "rgba(20,8,18,0)",
    overlayTo: "rgba(20,8,18,0.82)",
    overlayHover: "rgba(20,8,18,0.92)",
    accentColor: "#e8b8d8",
  },
  {
    id: "accessories",
    label: "ACCESSORIES",
    sublabels: "Silk · Vanity · Skincare",
    badge: "Premium Picks",
    emoji: "✨",
    href: "/shop/accessories",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85&fit=crop&crop=center",
    overlayFrom: "rgba(15,10,20,0)",
    overlayTo: "rgba(15,10,20,0.82)",
    overlayHover: "rgba(15,10,20,0.92)",
    accentColor: "#d4c0e8",
  },
];

// ─── Single category card ─────────────────────────────────
function CategoryCard({
  category,
  index,
}: {
  category: (typeof categories)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{
        delay: index * 0.15,
        duration: 0.55,
        ease: "easeOut",
      }}
      className="relative overflow-hidden rounded-3xl cursor-pointer"
      style={{ aspectRatio: "3/4" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={category.href} className="block w-full h-full">
        {/* ── Background image ── */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Image
            src={category.image}
            alt={category.label}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>

        {/* ── Gradient overlay ── */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: hovered
              ? `linear-gradient(to top, ${category.overlayHover} 0%, ${category.overlayHover.replace("0.92", "0.4")} 50%, ${category.overlayFrom} 100%)`
              : `linear-gradient(to top, ${category.overlayTo} 0%, ${category.overlayTo.replace("0.82", "0.25")} 55%, ${category.overlayFrom} 100%)`,
          }}
          transition={{ duration: 0.4 }}
        />

        {/* ── Top badge ── */}
        <div className="absolute top-4 left-4 z-10">
          <motion.span
            animate={{
              backgroundColor: hovered
                ? "rgba(255,248,250,0.95)"
                : "rgba(255,248,250,0.82)",
            }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 700,
              color: "#5a2a35",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              border: "1px solid rgba(240,196,206,0.6)",
            }}
          >
            <span>{category.emoji}</span>
            {category.badge}
          </motion.span>
        </div>

        {/* ── Bottom content overlay ── */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
          {/* Category label */}
          <motion.h3
            animate={{ y: hovered ? -4 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
              color: "#fff",
              letterSpacing: "0.08em",
              lineHeight: 1,
              marginBottom: 6,
            }}
          >
            {category.label}
          </motion.h3>

          {/* Sub-labels */}
          <motion.p
            animate={{ y: hovered ? -4 : 0, opacity: hovered ? 1 : 0.85 }}
            transition={{ duration: 0.3, delay: 0.03 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "0.9rem",
              color: "rgba(255,255,255,0.82)",
              letterSpacing: "0.02em",
              marginBottom: 16,
            }}
          >
            {category.sublabels}
          </motion.p>

          {/* Discover button */}
          <motion.div
            animate={{ y: hovered ? -4 : 0 }}
            transition={{ duration: 0.3, delay: 0.06 }}
            className="inline-flex items-center gap-2"
          >
            <span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 transition-colors duration-300"
              style={{
                borderColor: hovered
                  ? category.accentColor
                  : "rgba(255,255,255,0.7)",
                color: "#fff",
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                backgroundColor: hovered
                  ? "rgba(255,255,255,0.12)"
                  : "transparent",
              }}
            >
              Discover
              <motion.span
                animate={{ x: hovered ? 5 : 0 }}
                transition={{ duration: 0.25 }}
                className="inline-block"
              >
                →
              </motion.span>
            </span>
          </motion.div>
        </div>

        {/* ── Subtle side accent line ── */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-0.5"
          animate={{
            backgroundColor: hovered ? category.accentColor : "transparent",
            opacity: hovered ? 0.7 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </Link>
    </motion.div>
  );
}

// ─── Section header ───────────────────────────────────────
function SectionHeader({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="text-center mb-12"
    >
      <span
        className="inline-block mb-3"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.7rem",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#c4788a",
        }}
      >
        ✦ SHOP BY CATEGORY
      </span>

      <h2
        style={{
          fontFamily: "'Italiana', Georgia, serif",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#2d1a20",
          lineHeight: 1.05,
          letterSpacing: "-0.01em",
        }}
      >
        Everything You Need,{" "}
        <span style={{ color: "#c4788a" }}>All in One Place</span>
      </h2>

      <p
        className="mt-3 mx-auto"
        style={{
          fontFamily: "'Lora', Georgia, serif",
          fontStyle: "italic",
          fontSize: "1rem",
          color: "#8a5a68",
          maxWidth: 440,
          lineHeight: 1.6,
        }}
      >
        Curated collections for the modern woman who deserves the best.
      </p>
    </motion.div>
  );
}

// ─── Main export ──────────────────────────────────────────
export default function CategoryShowcase() {
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      className="relative py-20 px-6 lg:px-10"
      style={{
        background:
          "linear-gradient(180deg, #fff8fa 0%, #fdf0f5 50%, #fff8fa 100%)",
      }}
    >
      {/* Subtle background petals */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ backgroundColor: "#f0c4ce" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ backgroundColor: "#f0c4ce" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef}>
          <SectionHeader inView={headerInView} />
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 transition-all hover:gap-3"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "1.05rem",
              color: "#c4788a",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            Browse all collections →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}