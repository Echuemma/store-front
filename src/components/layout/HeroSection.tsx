"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Slide data ───────────────────────────────────────────
const slides = [
  {
    id: 0,
    eyebrow: "✦ NEW ARRIVALS THIS SEASON",
    headline: "Your Beauty,\nBeautifully\nDelivered.",
    sub: "Premium hair, nail and beauty accessories curated with love.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80&fit=crop",
    imageAlt: "Beautiful woman with glowing skin and styled hair",
    accent: "#c4788a",
  },
  {
    id: 1,
    eyebrow: "✦ HAIR COLLECTION — JUST DROPPED",
    headline: "Crown\nYourself\nWith Confidence.",
    sub: "HD lace wigs, silky bundles and extensions for every queen.",
    image:
      "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=900&q=80&fit=crop",
    imageAlt: "Luxurious hair extensions and styling",
    accent: "#b06a7a",
  },
  {
    id: 2,
    eyebrow: "✦ NAIL BAR — BOOK YOUR SLOT",
    headline: "Nails That\nTell Your\nStory.",
    sub: "Press-ons, gel kits and nail art for every mood and moment.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&fit=crop",
    imageAlt: "Beautiful nail art and manicure",
    accent: "#d4849a",
  },
];

// ─── Floating petal SVG ───────────────────────────────────
function Petal({
  style,
  delay,
  size = 28,
}: {
  style: React.CSSProperties;
  delay: number;
  size?: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={style}
      animate={{
        y: [0, -18, 0, 12, 0],
        rotate: [0, 15, -8, 20, 0],
        opacity: [0.55, 0.8, 0.55, 0.75, 0.55],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse
          cx="20"
          cy="20"
          rx="10"
          ry="18"
          fill="#f4b8c1"
          fillOpacity="0.7"
          transform="rotate(-30 20 20)"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="10"
          ry="18"
          fill="#e8a0b0"
          fillOpacity="0.45"
          transform="rotate(30 20 20)"
        />
        <circle cx="20" cy="20" r="3" fill="#fff0f3" fillOpacity="0.8" />
      </svg>
    </motion.div>
  );
}

// ─── Trust pills ─────────────────────────────────────────
const pills = [
  "✓ Free Returns",
  "✓ Authentic Products",
  "✓ Next-Day Delivery",
];

// ─── Main component ───────────────────────────────────────
export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % slides.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const slide = slides[current];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #fce8ed 0%, #fff8fa 45%, #f5eef8 100%)",
        minHeight: "calc(100vh - 108px)",
      }}
    >
      {/* ── Decorative petals ─────────────────────────── */}
      <Petal style={{ top: "8%", left: "3%" }} delay={0} size={32} />
      <Petal style={{ top: "22%", left: "48%" }} delay={1.5} size={20} />
      <Petal style={{ bottom: "18%", left: "8%" }} delay={2.8} size={24} />
      <Petal style={{ top: "12%", right: "6%" }} delay={0.8} size={18} />

      {/* ── Background blobs ──────────────────────────── */}
      <div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, #f9d0da 0%, transparent 70%)",
          top: -120,
          left: -100,
          opacity: 0.5,
        }}
      />
      <div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, #ead5f0 0%, transparent 70%)",
          bottom: -80,
          right: -60,
          opacity: 0.4,
        }}
      />

      {/* ── Main grid ─────────────────────────────────── */}
      <div
        className="relative max-w-7xl mx-auto px-6 lg:px-10 flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-0"
        style={{ minHeight: "calc(100vh - 108px)", paddingTop: 48, paddingBottom: 64 }}
      >
        {/* ══ LEFT — Content (55%) ════════════════════════ */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center lg:pr-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col"
            >
              {/* Eyebrow */}
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#c4788a",
                  marginBottom: 18,
                  display: "block",
                }}
              >
                {slide.eyebrow}
              </motion.span>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.55 }}
                style={{
                  fontFamily: "'Italiana', Georgia, serif",
                  fontSize: "clamp(3rem, 6vw, 5.5rem)",
                  lineHeight: 1.05,
                  color: "#2d1a20",
                  whiteSpace: "pre-line",
                  marginBottom: 22,
                  letterSpacing: "-0.01em",
                }}
              >
                {slide.headline}
              </motion.h1>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{
                  fontFamily: "'Lora', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
                  color: "#8a5a68",
                  lineHeight: 1.65,
                  maxWidth: 440,
                  marginBottom: 36,
                }}
              >
                {slide.sub}
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.45 }}
                className="flex flex-wrap items-center gap-3 mb-8"
              >
                <Link
                  href="/shop/hair"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                  style={{
                    backgroundColor: "#c4788a",
                    color: "#fff",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1rem",
                    letterSpacing: "0.04em",
                    boxShadow: "0 6px 24px rgba(196, 120, 138, 0.38)",
                  }}
                >
                  Shop the Collection
                </Link>

                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
                  style={{
                    backgroundColor: "transparent",
                    color: "#c4788a",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1rem",
                    letterSpacing: "0.04em",
                    border: "2px solid #c4788a",
                  }}
                >
                  Book a Session
                </Link>
              </motion.div>

              {/* Trust pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                {pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.72)",
                      border: "1px solid #f0c4ce",
                      color: "#7a4050",
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: "0.72rem",
                      letterSpacing: "0.03em",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide dot indicators */}
          <div className="flex items-center gap-2.5 mt-12">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 28 : 8,
                  height: 8,
                  backgroundColor: i === current ? "#c4788a" : "#f0c4ce",
                  border: "none",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>

        {/* ══ RIGHT — Image (45%) ═════════════════════════ */}
        <div className="w-full lg:w-[45%] relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`image-${current}`}
              initial={{ opacity: 0, scale: 0.96, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 1.02, x: -20 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative w-full"
            >
              {/* Floating image wrapper */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
                style={{ maxWidth: 520, margin: "0 auto" }}
              >
                {/* Glow behind image */}
                <div
                  className="absolute inset-4 rounded-[2.5rem] blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 60%, #f4b8c1 0%, #f5d0dc 40%, transparent 70%)",
                    opacity: 0.65,
                  }}
                />

                {/* Main image */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    borderRadius: "2.5rem",
                    aspectRatio: "4/5",
                    boxShadow:
                      "0 32px 80px rgba(180, 80, 100, 0.2), 0 8px 24px rgba(180,80,100,0.12)",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  {/* Soft vignette overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(90,42,53,0.15) 0%, transparent 50%)",
                    }}
                  />
                </div>

                {/* ── Floating card: Bottom-left ── */}
                <motion.div
                  initial={{ opacity: 0, y: 16, x: -10 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="absolute flex items-center gap-2.5 px-4 py-3 rounded-2xl"
                  style={{
                    bottom: "8%",
                    left: "-8%",
                    backgroundColor: "rgba(255,248,250,0.95)",
                    border: "1px solid #f0c4ce",
                    boxShadow:
                      "0 8px 32px rgba(180, 80, 100, 0.15), 0 2px 8px rgba(0,0,0,0.05)",
                    backdropFilter: "blur(10px)",
                    minWidth: 190,
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      backgroundColor: "#fce8ed",
                      fontSize: "1.1rem",
                    }}
                  >
                    ⭐
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "#2d1a20",
                        lineHeight: 1.2,
                      }}
                    >
                      4.9 Rating
                    </p>
                    <p
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontSize: "0.68rem",
                        color: "#a06070",
                        letterSpacing: "0.02em",
                      }}
                    >
                      3,200+ happy clients
                    </p>
                  </div>
                </motion.div>

                {/* ── Floating card: Top-right ── */}
                <motion.div
                  initial={{ opacity: 0, y: -16, x: 10 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                  className="absolute flex items-center gap-2.5 px-4 py-3 rounded-2xl"
                  style={{
                    top: "6%",
                    right: "-8%",
                    backgroundColor: "rgba(255,248,250,0.95)",
                    border: "1px solid #f0c4ce",
                    boxShadow:
                      "0 8px 32px rgba(180, 80, 100, 0.15), 0 2px 8px rgba(0,0,0,0.05)",
                    backdropFilter: "blur(10px)",
                    minWidth: 172,
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      backgroundColor: "#fce8ed",
                      fontSize: "1.1rem",
                    }}
                  >
                    💅
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        color: "#2d1a20",
                        lineHeight: 1.2,
                      }}
                    >
                      Book Today
                    </p>
                    <p
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontSize: "0.68rem",
                        color: "#c4788a",
                        letterSpacing: "0.02em",
                        fontWeight: 600,
                      }}
                    >
                      Slots open ✦
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}