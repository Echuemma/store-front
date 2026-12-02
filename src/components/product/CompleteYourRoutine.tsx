"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import { fireToast } from "@/components/ui/Toast";
import type { Product } from "@/lib/dummy-data/products";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

interface CompleteYourRoutineProps {
  products: Product[];
}

export function CompleteYourRoutine({ products }: CompleteYourRoutineProps) {
  const addToCart = useStore((s) => s.addToCart);

  if (products.length === 0) return null;

  const handleAddAll = () => {
    products.forEach((p) => addToCart(p, undefined, 1));
    fireToast("cart-add", `${products.length} items added to bag 💕`);
  };

  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <section
      className="py-14 px-5 lg:px-10"
      style={{ backgroundColor: "#fff8fa" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-7"
        >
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
            ✦ COMPLETE YOUR ROUTINE
          </span>
          <h2
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
              color: "#2d1a20",
              lineHeight: 1.1,
            }}
          >
            Pairs Perfectly With
          </h2>
        </motion.div>

        {/* Cards + bundle CTA */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            border: "1px solid #f0c4ce",
            backgroundColor: "#fdf5f7",
          }}
        >
          {/* Product rows */}
          <div className="flex flex-col">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex items-center gap-4 p-4 hover:bg-[#fce8ed] transition-colors"
                style={{
                  borderBottom: i < products.length - 1 ? "1px solid #f0c4ce" : "none",
                }}
              >
                {/* Thumbnail */}
                <Link href={`/product/${product.slug}`} className="shrink-0">
                  <div
                    className="relative rounded-2xl overflow-hidden"
                    style={{ width: 72, height: 72 }}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="72px"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  {product.variant && (
                    <p
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontSize: "0.62rem",
                        color: "#b09090",
                        marginBottom: 2,
                      }}
                    >
                      {product.variant}
                    </p>
                  )}
                  <Link href={`/product/${product.slug}`}>
                    <h3
                      className="truncate hover:text-[#c4788a] transition-colors"
                      style={{
                        fontFamily: "'Lora', Georgia, serif",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        color: "#2d1a20",
                      }}
                    >
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "#c4788a",
                      }}
                    >
                      {fmt(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span
                        style={{
                          fontFamily: "'Nunito', sans-serif",
                          fontSize: "0.72rem",
                          color: "#c4a0ae",
                          textDecoration: "line-through",
                        }}
                      >
                        {fmt(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Individual add button */}
                <button
                  onClick={() => {
                    addToCart(product, undefined, 1);
                    fireToast("cart-add", `${product.name} added 🛍️`);
                  }}
                  className="shrink-0 flex items-center justify-center h-9 w-9 rounded-full transition-all hover:scale-110 active:scale-95"
                  style={{
                    backgroundColor: "#fce8ed",
                    border: "1px solid #f0c4ce",
                    color: "#c4788a",
                  }}
                  aria-label={`Add ${product.name} to bag`}
                >
                  <ShoppingBag size={15} />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Add All footer */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5"
            style={{ borderTop: "1px solid #f0c4ce", backgroundColor: "#fff8fa" }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.75rem",
                  color: "#8a5a68",
                }}
              >
                Bundle total
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#c4788a",
                }}
              >
                {fmt(totalPrice)}
              </p>
            </div>

            <motion.button
              onClick={handleAddAll}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-7 py-3 rounded-full font-bold"
              style={{
                background: "linear-gradient(135deg,#c4788a,#d4849a)",
                color: "#fff",
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.85rem",
                letterSpacing: "0.03em",
                boxShadow: "0 6px 20px rgba(196,120,138,0.38)",
                border: "none",
                cursor: "pointer",
              }}
            >
              <ShoppingBag size={16} />
              Add All {products.length} to Bag
            </motion.button>
          </div>
        </div>

      </div>
    </section>
  );
}