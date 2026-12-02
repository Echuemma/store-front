"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const igImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&q=80&fit=crop",
    alt: "Hair styling",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&q=80&fit=crop",
    alt: "Nail art",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&q=80&fit=crop",
    alt: "Beauty accessories",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=400&h=400&q=80&fit=crop",
    alt: "Hair extensions",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&q=80&fit=crop&crop=right",
    alt: "Beauty look",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&q=80&fit=crop&crop=top",
    alt: "Skincare flatlay",
  },
];

function IgThumbnail({ img, index }: { img: (typeof igImages)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
      className="relative overflow-hidden cursor-pointer"
      style={{ aspectRatio: "1/1" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 33vw, 16vw"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          backgroundColor: hovered ? "rgba(244,184,193,0.72)" : "rgba(244,184,193,0)",
        }}
      >
        <motion.div
          animate={{ scale: hovered ? 1 : 0.7, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="flex flex-col items-center gap-1"
        >
          <Instagram size={28} style={{ color: "#5a2a35" }} strokeWidth={1.8} />
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.7rem",
              fontWeight: 700,
              color: "#5a2a35",
              letterSpacing: "0.04em",
            }}
          >
            @horizonstorefront
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function InstagramStrip() {
  return (
    <section className="py-16 px-6 lg:px-10" style={{ backgroundColor: "#fff8fa" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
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
            ✦ FIND US ON INSTAGRAM
          </span>
          <h2
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "#2d1a20",
              lineHeight: 1.1,
            }}
          >
            Daily Beauty Inspo ✨
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 rounded-3xl overflow-hidden mb-8">
          {igImages.map((img, i) => (
            <IgThumbnail key={img.id} img={img} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "1.05rem",
              color: "#8a5a68",
            }}
          >
            Follow us for daily beauty inspo ✨
          </p>

          <Link
            href="https://instagram.com/horizonstorefront"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #f9a8c9, #c4788a, #8a4a7a)",
              color: "#fff",
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.04em",
              boxShadow: "0 4px 20px rgba(196,120,138,0.4)",
            }}
          >
            <Instagram size={15} strokeWidth={2} />
            @horizonstorefront
          </Link>
        </motion.div>
      </div>
    </section>
  );
}