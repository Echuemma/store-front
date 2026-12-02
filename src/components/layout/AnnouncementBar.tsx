"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const marqueeText =
  "🌸 Free delivery on orders over ₦50,000 ✦ New arrivals every Friday ✦ Book your glam session today 💅";

// Repeat text for seamless loop
const repeated = Array(4).fill(marqueeText).join("   ·   ");

export default function AnnouncementBar() {
  return (
    <div
      className="relative flex items-center justify-between overflow-hidden"
      style={{
        height: 40,
        backgroundColor: "#f4b8c1", // blush rose
        borderBottom: "1px solid #e8a0ab",
      }}
    >
      {/* Marquee */}
      <div className="flex-1 overflow-hidden relative">
        {/* Fade masks */}
        <div
          className="absolute left-0 top-0 h-full w-16 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #f4b8c1, transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-full w-16 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, #f4b8c1, transparent)",
          }}
        />

        <motion.div
          className="whitespace-nowrap flex items-center"
          style={{ height: 40 }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span
            className="text-xs font-medium tracking-wide"
            style={{
              color: "#7a3a45",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.8rem",
              letterSpacing: "0.04em",
            }}
          >
            {repeated}&nbsp;&nbsp;&nbsp;{repeated}
          </span>
        </motion.div>
      </div>

      {/* Right side — Account + Loyalty badge */}
      <div
        className="flex items-center gap-3 pr-4 shrink-0 z-20"
        style={{ backgroundColor: "#f4b8c1" }}
      >
        <Link
          href="/account"
          className="text-xs font-medium transition-opacity hover:opacity-70"
          style={{
            color: "#7a3a45",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.75rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          My Account
        </Link>

        <Link
          href="/loyalty"
          className="flex items-center gap-1 rounded-full px-2.5 py-0.5 transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "#fff0f3",
            border: "1px solid #e8a0ab",
          }}
        >
          <span style={{ fontSize: "0.65rem" }}>🌸</span>
          <span
            className="font-semibold"
            style={{
              color: "#a05060",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.65rem",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            Blossom Member
          </span>
        </Link>
      </div>
    </div>
  );
}