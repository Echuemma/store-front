"use client";

import { motion } from "framer-motion";
import { Truck, BadgeCheck, RefreshCw, Heart } from "lucide-react";

const trustItems = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Next-day Lagos · 2–3 days nationwide",
  },
  {
    icon: BadgeCheck,
    title: "100% Authentic",
    description: "Every product quality-verified before dispatch",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "14-day hassle-free returns, no questions asked",
  },
  {
    icon: Heart,
    title: "Loyalty Rewards",
    description: "Earn PetalPoints on every single purchase",
  },
];

export default function TrustSection() {
  return (
    <section
      className="py-16 px-6 lg:px-10"
      style={{ backgroundColor: "#fce8ed" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            const isLast = i === trustItems.length - 1;

            return (
              <div key={item.title} className="flex">
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col items-center text-center px-8 py-10 flex-1"
                >
                  <div
                    className="flex items-center justify-center rounded-full mb-5"
                    style={{
                      width: 56,
                      height: 56,
                      backgroundColor: "rgba(255,248,250,0.8)",
                      border: "1px solid #f0c4ce",
                    }}
                  >
                    <Icon size={24} style={{ color: "#c4788a" }} strokeWidth={1.8} />
                  </div>

                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: "'Lora', Georgia, serif",
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: "#2d1a20",
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: "0.82rem",
                      color: "#8a5a68",
                      lineHeight: 1.6,
                      maxWidth: 180,
                    }}
                  >
                    {item.description}
                  </p>
                </motion.div>

                {!isLast && (
                  <div
                    className="hidden lg:block self-stretch w-px my-8 shrink-0"
                    style={{ backgroundColor: "#f0c4ce" }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}