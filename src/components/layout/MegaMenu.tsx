"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const menuData = {
  Hair: {
    links: [
      { label: "Wigs", href: "/shop/hair/wigs" },
      { label: "Weaves & Bundles", href: "/shop/hair/weaves-bundles" },
      { label: "Extensions", href: "/shop/hair/extensions" },
      { label: "Closures", href: "/shop/hair/closures" },
      { label: "Hair Care", href: "/shop/hair/hair-care" },
      { label: "Accessories", href: "/shop/hair/accessories" },
    ],
    shopAllHref: "/shop/hair",
    featured: {
      label: "New In",
      title: "Silky Straight HD Wig",
      subtitle: "24 inch · Full Lace · ₦85,000",
      bg: "#f9e8ec",
      emoji: "👑",
    },
  },
  Nails: {
    links: [
      { label: "Press-On Nails", href: "/shop/nails/press-on" },
      { label: "Gel Kits", href: "/shop/nails/gel-kits" },
      { label: "Nail Art", href: "/shop/nails/nail-art" },
      { label: "Tools", href: "/shop/nails/tools" },
      { label: "Nail Care", href: "/shop/nails/nail-care" },
    ],
    shopAllHref: "/shop/nails",
    featured: {
      label: "New In",
      title: "Cherry Blossom Press-On Set",
      subtitle: "24pcs · Short Almond · ₦12,500",
      bg: "#fce8f0",
      emoji: "🌸",
    },
  },
  Accessories: {
    links: [
      { label: "Skin & Face", href: "/shop/accessories/skin-face" },
      { label: "Silk & Satin", href: "/shop/accessories/silk-satin" },
      { label: "Makeup Tools", href: "/shop/accessories/makeup-tools" },
      { label: "Vanity", href: "/shop/accessories/vanity" },
      { label: "Fragrance", href: "/shop/accessories/fragrance" },
    ],
    shopAllHref: "/shop/accessories",
    featured: {
      label: "New In",
      title: "Rose Satin Pillowcase Set",
      subtitle: "King · Blush Pink · ₦18,000",
      bg: "#fdf0f5",
      emoji: "🌹",
    },
  },
};

interface MegaMenuProps {
  category: keyof typeof menuData;
  isOpen: boolean;
}

export default function MegaMenu({ category, isOpen }: MegaMenuProps) {
  const data = menuData[category];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute left-0 right-0 z-50"
          style={{
            top: "100%",
            backgroundColor: "#fdf2f5",
            borderTop: "2px solid #f0c4ce",
            borderBottom: "2px solid #f0c4ce",
            boxShadow: "0 12px 40px rgba(180, 80, 100, 0.12)",
          }}
        >
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="flex gap-12">
              {/* Links column */}
              <div className="flex-1">
                <p
                  className="text-xs uppercase tracking-widest mb-4 font-semibold"
                  style={{ color: "#c4788a" }}
                >
                  Browse {category}
                </p>
                <ul className="space-y-2">
                  {data.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-2 text-sm transition-all"
                        style={{
                          color: "#5a2a35",
                          fontFamily:
                            "'Cormorant Garamond', Georgia, serif",
                          fontSize: "1rem",
                          letterSpacing: "0.01em",
                        }}
                      >
                        <span
                          className="inline-block w-0 group-hover:w-3 transition-all duration-200 overflow-hidden"
                          style={{ color: "#d4849a" }}
                        >
                          →
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Shop All CTA */}
                <Link
                  href={data.shopAllHref}
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 hover:scale-105"
                  style={{
                    backgroundColor: "#c4788a",
                    color: "#fff",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "0.9rem",
                    letterSpacing: "0.03em",
                  }}
                >
                  Shop All {category} →
                </Link>
              </div>

              {/* Divider */}
              <div
                className="w-px self-stretch"
                style={{ backgroundColor: "#f0c4ce" }}
              />

              {/* Featured product card */}
              <div className="w-56 shrink-0">
                <p
                  className="text-xs uppercase tracking-widest mb-3 font-semibold"
                  style={{ color: "#c4788a" }}
                >
                  Featured
                </p>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    backgroundColor: data.featured.bg,
                    border: "1px solid #f0c4ce",
                  }}
                >
                  {/* Image placeholder */}
                  <div
                    className="flex items-center justify-center"
                    style={{
                      height: 130,
                      backgroundColor: data.featured.bg,
                      fontSize: "3.5rem",
                    }}
                  >
                    {data.featured.emoji}
                  </div>

                  <div className="p-3">
                    {/* New In badge */}
                    <span
                      className="inline-block text-xs px-2 py-0.5 rounded-full mb-2 font-medium"
                      style={{
                        backgroundColor: "#f4b8c1",
                        color: "#7a3a45",
                        fontSize: "0.6rem",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {data.featured.label}
                    </span>
                    <p
                      className="font-semibold leading-tight"
                      style={{
                        color: "#5a2a35",
                        fontFamily:
                          "'Cormorant Garamond', Georgia, serif",
                        fontSize: "0.95rem",
                      }}
                    >
                      {data.featured.title}
                    </p>
                    <p
                      className="mt-1 text-xs"
                      style={{ color: "#a06070" }}
                    >
                      {data.featured.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}