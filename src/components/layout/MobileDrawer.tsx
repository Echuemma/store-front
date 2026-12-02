"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { X, ChevronDown } from "lucide-react";
import { useStore } from "@/store/useStore";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  {
    name: "Hair",
    links: [
      { label: "Wigs", href: "/shop/hair/wigs" },
      { label: "Weaves & Bundles", href: "/shop/hair/weaves-bundles" },
      { label: "Extensions", href: "/shop/hair/extensions" },
      { label: "Closures", href: "/shop/hair/closures" },
      { label: "Hair Care", href: "/shop/hair/hair-care" },
    ],
  },
  {
    name: "Nails",
    links: [
      { label: "Press-On Nails", href: "/shop/nails/press-on" },
      { label: "Gel Kits", href: "/shop/nails/gel-kits" },
      { label: "Nail Art", href: "/shop/nails/nail-art" },
      { label: "Tools", href: "/shop/nails/tools" },
      { label: "Nail Care", href: "/shop/nails/nail-care" },
    ],
  },
  {
    name: "Accessories",
    links: [
      { label: "Skin & Face", href: "/shop/accessories/skin-face" },
      { label: "Silk & Satin", href: "/shop/accessories/silk-satin" },
      { label: "Makeup Tools", href: "/shop/accessories/makeup-tools" },
      { label: "Vanity", href: "/shop/accessories/vanity" },
      { label: "Fragrance", href: "/shop/accessories/fragrance" },
    ],
  },
];

const simpleLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Sale", href: "/sale" },
];

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const cartItems = useStore((s) => s.cartItems);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40"
            style={{ backgroundColor: "rgba(90, 42, 53, 0.35)" }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0, 0.67, 0] }}
            className="fixed top-0 left-0 bottom-0 z-50 flex flex-col"
            style={{
              width: "min(85vw, 340px)",
              backgroundColor: "#fff8fa",
              borderRight: "1px solid #f0c4ce",
              boxShadow: "6px 0 30px rgba(180, 80, 100, 0.15)",
            }}
          >
            {/* Drawer header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid #f0c4ce" }}
            >
              <span
                style={{
                  fontFamily: "'Italiana', Georgia, serif",
                  fontSize: "1.4rem",
                  color: "#c4788a",
                  letterSpacing: "0.03em",
                }}
              >
                Horizon
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full transition-colors hover:bg-pink-50"
                style={{ color: "#a05060" }}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <Accordion.Root type="multiple" className="space-y-1">
                {categories.map((cat) => (
                  <Accordion.Item
                    key={cat.name}
                    value={cat.name}
                    className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid #f5dde3" }}
                  >
                    <Accordion.Trigger
                      className="group flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-pink-50"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "1.05rem",
                        color: "#5a2a35",
                        letterSpacing: "0.02em",
                        backgroundColor: "#fdf6f8",
                      }}
                    >
                      {cat.name}
                      <ChevronDown
                        size={16}
                        className="transition-transform duration-200 group-data-[state=open]:rotate-180"
                        style={{ color: "#c4788a" }}
                      />
                    </Accordion.Trigger>

                    <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                      <div
                        className="px-4 py-2 space-y-2"
                        style={{ backgroundColor: "#fff8fa" }}
                      >
                        {cat.links.map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            onClick={onClose}
                            className="flex items-center gap-2 py-1.5 text-sm transition-colors hover:text-pink-600"
                            style={{
                              color: "#8a4a5a",
                              fontFamily:
                                "'Cormorant Garamond', Georgia, serif",
                              fontSize: "0.95rem",
                            }}
                          >
                            <span style={{ color: "#f4b8c1" }}>·</span>
                            {link.label}
                          </Link>
                        ))}
                        <Link
                          href={`/shop/${cat.name.toLowerCase()}`}
                          onClick={onClose}
                          className="inline-block mt-1 text-xs font-medium transition-opacity hover:opacity-70"
                          style={{
                            color: "#c4788a",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                          }}
                        >
                          Shop All {cat.name} →
                        </Link>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>

              {/* Simple links */}
              <div
                className="mt-4 space-y-1 pt-4"
                style={{ borderTop: "1px solid #f5dde3" }}
              >
                {simpleLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl transition-colors hover:bg-pink-50"
                    style={{
                      color: "#5a2a35",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "1.05rem",
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Book Now CTA */}
            <div
              className="px-5 py-5"
              style={{ borderTop: "1px solid #f0c4ce" }}
            >
              <Link
                href="/booking"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-full font-semibold transition-all hover:opacity-90 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "#c4788a",
                  color: "#fff",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1rem",
                  letterSpacing: "0.04em",
                  boxShadow: "0 4px 16px rgba(196, 120, 138, 0.35)",
                }}
              >
                💅 Book Now
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}