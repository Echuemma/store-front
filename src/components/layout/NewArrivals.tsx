"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as RadixTabs from "@radix-ui/react-tabs";
import { ProductCard } from "@/components/product/ProductCard";
import { newArrivalProducts } from "@/lib/dummy-data/products";
import type { Product } from "@/lib/dummy-data/products";

// ─── Tab definitions ──────────────────────────────────────
const tabs = [
  { value: "all", label: "All" },
  { value: "hair", label: "Hair 💇‍♀️" },
  { value: "nails", label: "Nails 💅" },
  { value: "accessories", label: "Accessories ✨" },
];

// ─── Product grid ─────────────────────────────────────────
function ProductGrid({ products }: { products: Product[] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={products.map((p) => p.id).join(",")}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7"
      >
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}

        {products.length === 0 && (
          <div className="col-span-full text-center py-16">
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "1.1rem",
                color: "#b09090",
              }}
            >
              No new arrivals in this category yet.
            </p>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main export ──────────────────────────────────────────
export default function NewArrivals() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? newArrivalProducts
      : newArrivalProducts.filter((p) => p.category === activeTab);

  return (
    <section
      className="py-20 px-6 lg:px-10"
      style={{ backgroundColor: "#fff8fa" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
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
            ✦ JUST IN
          </span>
          <h2
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#2d1a20",
              lineHeight: 1.1,
            }}
          >
            New Arrivals
          </h2>
        </motion.div>

        {/* Radix Tabs */}
        <RadixTabs.Root
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex flex-col"
        >
          {/* Tab list — pill variant */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="flex justify-center mb-10"
          >
            <RadixTabs.List
              className="flex items-center gap-1 p-1.5 rounded-full"
              style={{ backgroundColor: "#fce8ed" }}
            >
              {tabs.map((tab) => (
                <RadixTabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="relative px-5 py-2 rounded-full outline-none z-10 transition-colors duration-200 whitespace-nowrap"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: activeTab === tab.value ? "#fff" : "#a06070",
                    letterSpacing: "0.02em",
                  }}
                >
                  {/* Sliding pill background */}
                  {activeTab === tab.value && (
                    <motion.span
                      layoutId="new-arrivals-tab-pill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ backgroundColor: "#c4788a" }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  {tab.label}
                </RadixTabs.Trigger>
              ))}
            </RadixTabs.List>
          </motion.div>

          {/* Tab content — all rendered, grid filters */}
          {tabs.map((tab) => (
            <RadixTabs.Content
              key={tab.value}
              value={tab.value}
              className="outline-none"
            >
              <ProductGrid products={filtered} />
            </RadixTabs.Content>
          ))}
        </RadixTabs.Root>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/shop/new"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
            style={{
              border: "2px solid #c4788a",
              color: "#c4788a",
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.85rem",
              letterSpacing: "0.04em",
              backgroundColor: "transparent",
            }}
          >
            See All New Arrivals →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}