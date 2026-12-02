"use client";

import Link from "next/link";
import { useState, useCallback, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useSearchStore } from "@/store/useSearchStore";
import AnnouncementBar from "./AnnouncementBar";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";

type MegaMenuCategory = "Hair" | "Nails" | "Accessories" | null;

const navLinks = [
  { label: "Hair",        href: "/shop/hair",        hasMega: true  },
  { label: "Nails",       href: "/shop/nails",       hasMega: true  },
  { label: "Accessories", href: "/shop/accessories", hasMega: true  },
  { label: "Book",        href: "/booking",           hasMega: false },
  { label: "Gallery",     href: "/gallery",           hasMega: false },
  { label: "Sale",        href: "/sale",              hasMega: false },
];

export default function Navbar() {
  const [scrolled,    setScrolled]   = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const [activeMenu,  setActiveMenu] = useState<MegaMenuCategory>(null);
  const [drawerOpen,  setDrawerOpen] = useState(false);

  // Store — new shape
  const cartCount_raw  = useStore((s) => s.cartCount);
  const cartCount = mounted ? cartCount_raw : 0;
  const wishlistItems  = useStore((s) => s.wishlistItems);
  const wishlistCount  = mounted ? wishlistItems.length : 0;

  // Search
  const openSearch = useSearchStore((s) => s.openSearch);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 60));

  const handleMenuEnter = useCallback((category: string) => {
    if (["Hair", "Nails", "Accessories"].includes(category)) {
      setActiveMenu(category as MegaMenuCategory);
    }
  }, []);

  const handleMenuLeave = useCallback(() => setActiveMenu(null), []);

  return (
    <>
      <div className="sticky top-0 z-40">
        <AnnouncementBar />

        <motion.nav
          animate={{
            backgroundColor: scrolled
              ? "rgba(255,248,250,1)"
              : "rgba(255,248,250,0.88)",
            boxShadow: scrolled
              ? "0 4px 24px rgba(180,80,100,0.10), 0 1px 0 #f0c4ce"
              : "0 1px 0 #f0c4ce",
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative"
          style={{ height: 68, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
          onMouseLeave={handleMenuLeave}
        >
          <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

            {/* ── MOBILE: Hamburger ── */}
            <button
              className="lg:hidden p-2 -ml-1 rounded-lg transition-colors hover:bg-pink-50"
              style={{ color: "#a05060" }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            {/* ── LOGO ── */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 transition-opacity hover:opacity-75"
            >
              <span style={{
                fontFamily: "'Italiana', Georgia, serif",
                fontSize: "1.75rem",
                color: "#c4788a",
                letterSpacing: "0.04em",
                lineHeight: 1,
                userSelect: "none",
              }}>
                Horizon
              </span>
              <span style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.65rem",
                color: "#d4a0ae",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                display: "block",
                textAlign: "center",
                marginTop: -2,
              }}>
                Storefront
              </span>
            </Link>

            {/* ── DESKTOP NAV LINKS ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleMenuEnter(link.label)}
                >
                  <Link
                    href={link.href}
                    className="relative px-3 py-2 flex items-center rounded-lg transition-colors hover:bg-pink-50"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "1rem",
                      color: link.label === "Sale" ? "#c4324a" : "#5a2a35",
                      fontWeight: link.label === "Sale" ? 700 : 500,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {link.label}
                    {activeMenu === link.label && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                        style={{ backgroundColor: "#c4788a" }}
                      />
                    )}
                  </Link>
                </div>
              ))}
            </nav>

            {/* ── RIGHT ICONS ── */}
            <div className="flex items-center gap-0.5">

              {/* Search — visible on ALL screen sizes */}
              <button
                onClick={openSearch}
                className="flex items-center justify-center p-2.5 rounded-full transition-colors hover:bg-pink-50"
                style={{ color: "#8a4a5a" }}
                aria-label="Search"
              >
                <Search size={19} />
              </button>

              {/* Wishlist — desktop only */}
              <Link
                href="/wishlist"
                className="hidden lg:flex relative items-center justify-center p-2.5 rounded-full transition-colors hover:bg-pink-50"
                style={{ color: "#8a4a5a" }}
                aria-label={`Wishlist (${wishlistCount} items)`}
              >
                <Heart size={19} />
                {wishlistCount > 0 && <Badge count={wishlistCount} />}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative flex items-center justify-center p-2.5 rounded-full transition-colors hover:bg-pink-50"
                style={{ color: "#8a4a5a" }}
                aria-label={`Cart (${cartCount} items)`}
              >
                <ShoppingBag size={19} />
                {cartCount > 0 && <Badge count={cartCount} />}
              </Link>

            </div>
          </div>

          {/* ── MEGA MENUS ── */}
          {(["Hair", "Nails", "Accessories"] as const).map((cat) => (
            <MegaMenu key={cat} category={cat} isOpen={activeMenu === cat} />
          ))}
        </motion.nav>
      </div>

      {/* ── MOBILE DRAWER ── */}
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="absolute -top-0.5 -right-0.5 flex items-center justify-center rounded-full font-bold"
      style={{
        minWidth: 17,
        height: 17,
        backgroundColor: "#c4788a",
        color: "#fff",
        fontSize: "0.6rem",
        padding: "0 4px",
      }}
    >
      {count > 99 ? "99+" : count}
    </motion.span>
  );
}