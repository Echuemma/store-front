"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── Dummy testimonials ───────────────────────────────────
const testimonials = [
  {
    id: 1,
    name: "Chidinma Achebe",
    initials: "CA",
    avatarBg: "#fce8ed",
    rating: 5,
    quote:
      "My wig looked absolutely stunning! The HD lace was completely undetectable. I wore it to my brother's wedding and everyone thought it was my natural hair. I've never felt more confident.",
    product: "Brazilian HD Lace Frontal Wig",
    productEmoji: "👑",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Toluwani Fashola",
    initials: "TF",
    avatarBg: "#ead5f0",
    rating: 5,
    quote:
      "The press-on nails lasted a full 3 weeks without lifting even once! I was genuinely shocked. The Cherry Blossom set is so beautiful — I got so many compliments at the office.",
    product: "Cherry Blossom Press-On Nail Set",
    productEmoji: "💅",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Adaeze Okonkwo",
    initials: "AO",
    avatarBg: "#d5ead5",
    rating: 5,
    quote:
      "I booked a glam session for my birthday and it was the best decision! The stylist was so professional and patient. My curls have never looked this defined and healthy.",
    product: "Glam Styling Session",
    productEmoji: "✨",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Ngozi Eze",
    initials: "NE",
    avatarBg: "#fce8d5",
    rating: 5,
    quote:
      "The rose satin pillowcase set is everything. I noticed a difference in my skin and hair within the first week. No more morning frizz! The packaging was also so luxurious — felt like a gift.",
    product: "Rose Satin Pillowcase Set",
    productEmoji: "🌹",
    date: "5 days ago",
  },
  {
    id: 5,
    name: "Amara Nwosu",
    initials: "AN",
    avatarBg: "#d5e8fc",
    rating: 5,
    quote:
      "Delivery was next day just as promised! The weave bundles are so soft and tangle-free. I've ordered from so many places before but Horizon is on a different level. My go-to from now on.",
    product: "Peruvian Body Wave Bundles",
    productEmoji: "💇‍♀️",
    date: "1 month ago",
  },
];

// ─── Star row ─────────────────────────────────────────────
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={15} height={15} viewBox="0 0 24 24">
          <path
            d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
            fill="#c4788a"
          />
        </svg>
      ))}
    </div>
  );
}

// ─── Single testimonial card ──────────────────────────────
function TestimonialCard({
  testimonial,
  direction,
}: {
  testimonial: (typeof testimonials)[0];
  direction: number;
}) {
  return (
    <motion.div
      key={testimonial.id}
      custom={direction}
      initial={{ opacity: 0, x: direction * 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction * -60 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full"
      style={{
        backgroundColor: "#fff8fa",
        border: "1px solid #f0c4ce",
        borderRadius: "1.5rem",
        padding: "2rem",
        boxShadow:
          "0 8px 32px rgba(180,80,100,0.08), 0 2px 8px rgba(180,80,100,0.05)",
      }}
    >
      {/* Stars */}
      <Stars count={testimonial.rating} />

      {/* Quote */}
      <blockquote
        className="mt-4 mb-6"
        style={{
          fontFamily: "'Lora', Georgia, serif",
          fontStyle: "italic",
          fontSize: "1rem",
          color: "#4a2a35",
          lineHeight: 1.75,
        }}
      >
        "{testimonial.quote}"
      </blockquote>

      {/* Divider */}
      <div className="h-px mb-5" style={{ backgroundColor: "#f5dde3" }} />

      {/* Footer */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Avatar + name */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-full shrink-0"
            style={{
              width: 42,
              height: 42,
              backgroundColor: testimonial.avatarBg,
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: "0.8rem",
              color: "#5a2a35",
              border: "2px solid #f0c4ce",
            }}
          >
            {testimonial.initials}
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#2d1a20",
                lineHeight: 1.2,
              }}
            >
              {testimonial.name}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className="inline-flex items-center px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: "#fce8ed",
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.58rem",
                  fontWeight: 700,
                  color: "#c4788a",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                ✓ Verified Customer
              </span>
              <span
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.65rem",
                  color: "#b09090",
                }}
              >
                {testimonial.date}
              </span>
            </div>
          </div>
        </div>

        {/* Product badge */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
          style={{ backgroundColor: "#fdf5f7", border: "1px solid #f5dde3" }}
        >
          <span style={{ fontSize: "0.85rem" }}>{testimonial.productEmoji}</span>
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 600,
              color: "#8a5060",
              maxWidth: 160,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {testimonial.product}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main export ──────────────────────────────────────────
export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent(
        (c) => (c + dir + testimonials.length) % testimonials.length
      );
    },
    []
  );

  // Auto-rotate every 6s
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <section
      className="py-20 px-6 lg:px-10"
      style={{ backgroundColor: "#fff8fa" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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
            ✦ CLIENT LOVE
          </span>
          <h2
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#2d1a20",
              lineHeight: 1.1,
            }}
          >
            What Our Clients Say 💕
          </h2>
          <p
            className="mt-3 mx-auto"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              fontStyle: "italic",
              fontSize: "1rem",
              color: "#8a5a68",
              maxWidth: 380,
            }}
          >
            Real experiences from real queens across Nigeria.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Card */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <TestimonialCard
                key={current}
                testimonial={testimonials[current]}
                direction={direction}
              />
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    backgroundColor:
                      i === current ? "#c4788a" : "#f0c4ce",
                    border: "none",
                    cursor: "pointer",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => go(-1)}
                className="flex items-center justify-center h-10 w-10 rounded-full transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "#fce8ed",
                  border: "1px solid #f0c4ce",
                  color: "#c4788a",
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                className="flex items-center justify-center h-10 w-10 rounded-full transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "#c4788a",
                  color: "#fff",
                  boxShadow: "0 4px 16px rgba(196,120,138,0.35)",
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div
            className="mt-4 h-0.5 rounded-full overflow-hidden"
            style={{ backgroundColor: "#f0c4ce" }}
          >
            <motion.div
              key={current}
              className="h-full rounded-full"
              style={{ backgroundColor: "#c4788a" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
            />
          </div>

          {/* Count */}
          <p
            className="text-center mt-3"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.7rem",
              color: "#c4a0ae",
            }}
          >
            {current + 1} / {testimonials.length}
          </p>
        </div>
      </div>
    </section>
  );
}