"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, ChevronDown, Truck, Star, Lock, Minus, Plus } from "lucide-react";
import * as RadixAccordion from "@radix-ui/react-accordion";
import { useStore } from "@/store/useStore";
import { fireToast } from "@/components/ui/Toast";
import type { ProductDetail } from "@/lib/dummy-data/products";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

interface InfoPanelProps {
  product: ProductDetail;
}

// ─── Stock status badge ────────────────────────────────────
function StockStatus({ product }: { product: ProductDetail }) {
  if (!product.inStock) {
    return (
      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#c4788a" }}>
        ✗ Sold Out
      </span>
    );
  }
  if (product.stockCount <= 5) {
    return (
      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#d4730a" }}>
        ⚠ Only {product.stockCount} left!
      </span>
    );
  }
  if (product.stockCount > 10) {
    return (
      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#2e7d52" }}>
        ✓ In Stock
      </span>
    );
  }
  return (
    <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#8a5060" }}>
      ✓ In Stock (limited)
    </span>
  );
}

// ─── Accordion section ─────────────────────────────────────
function AccordionSection({
  value,
  title,
  children,
}: {
  value: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <RadixAccordion.Item
      value={value}
      className="border-b"
      style={{ borderColor: "#f0c4ce" }}
    >
      <RadixAccordion.Trigger
        className="group flex w-full items-center justify-between py-4 text-left outline-none transition-colors hover:text-[#c4788a]"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "1rem",
          fontWeight: 600,
          color: "#2d1a20",
        }}
      >
        {title}
        <ChevronDown
          size={16}
          className="transition-transform duration-250 ease-in-out group-data-[state=open]:rotate-180 shrink-0"
          style={{ color: "#c4788a" }}
        />
      </RadixAccordion.Trigger>

      <RadixAccordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
        <div
          className="pb-5"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.95rem",
            color: "#5a3a45",
            lineHeight: 1.75,
          }}
        >
          {children}
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  );
}

// ─── Main panel ────────────────────────────────────────────
export function InfoPanel({ product }: InfoPanelProps) {
  const [qty,            setQty]           = useState(1);
  const [selectedLength, setSelectedLength] = useState(
    product.lengthOptions?.find((o) => o.inStock)?.value ?? ""
  );
  const [selectedShade, setSelectedShade]  = useState(
    product.shadeOptions?.find((s) => s.inStock)?.name ?? ""
  );

  const addToCart      = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isWishlisted   = useStore((s) => s.isWishlisted)(product.id);
  const setCartOpen    = useStore((s) => s.setCartOpen);

  const subtotal = product.price * qty;
  const petalPoints = Math.floor(subtotal / 100);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToBag = () => {
    if (!product.inStock) return;
    addToCart(product, { length: selectedLength, shade: selectedShade }, qty);
    fireToast("cart-add", `${product.name} added to bag 🛍️`);
    setTimeout(() => setCartOpen(true), 300);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    fireToast(
      isWishlisted ? "wishlist-remove" : "wishlist-add",
      isWishlisted ? "Removed from wishlist" : `${product.name} saved ❤️`
    );
  };

  // ── Breadcrumb ─────────────────────────────────────────
  const categoryLabel =
    product.category === "hair" ? "Hair"
    : product.category === "nails" ? "Nails"
    : "Accessories";

  return (
    <div className="flex flex-col gap-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 flex-wrap">
        {[
          { label: "Home",       href: "/" },
          { label: categoryLabel, href: `/shop/${product.category}` },
          { label: product.name, href: "#" },
        ].map((crumb, i, arr) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            <Link
              href={crumb.href}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.72rem",
                color: i === arr.length - 1 ? "#2d1a20" : "#c4788a",
                fontWeight: i === arr.length - 1 ? 600 : 400,
                textDecoration: i < arr.length - 1 ? "underline" : "none",
                textUnderlineOffset: "3px",
                pointerEvents: i === arr.length - 1 ? "none" : "auto",
              }}
            >
              {crumb.label}
            </Link>
            {i < arr.length - 1 && (
              <span style={{ color: "#d4a0ae", fontSize: "0.65rem" }}>›</span>
            )}
          </span>
        ))}
      </nav>

      {/* Product name */}
      <div>
        <h1
          style={{
            fontFamily: "'Lora', Georgia, serif",
            fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
            color: "#2d1a20",
            lineHeight: 1.15,
            fontWeight: 500,
          }}
        >
          {product.name}
        </h1>
        {product.variant && (
          <p
            className="mt-1"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.75rem",
              color: "#a06070",
            }}
          >
            {product.variant}
          </p>
        )}
      </div>

      {/* Rating row */}
      <a href="#reviews" className="flex items-center gap-2 w-fit hover:opacity-75 transition-opacity">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < Math.floor(product.rating) ? "#c4788a" : "#f0c4ce"}
              stroke="none"
            />
          ))}
        </div>
        <span
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.82rem",
            fontWeight: 700,
            color: "#c4788a",
          }}
        >
          {product.rating}
        </span>
        <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", color: "#a06070" }}>
          ({product.reviewCount} reviews)
        </span>
      </a>

      {/* Price */}
      <div className="flex items-end gap-3">
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "2rem",
            fontWeight: 700,
            color: "#c4788a",
            lineHeight: 1,
          }}
        >
          {fmt(product.price)}
        </span>
        {product.originalPrice && (
          <>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "1rem",
                color: "#c4a0ae",
                textDecoration: "line-through",
                lineHeight: 1.5,
              }}
            >
              {fmt(product.originalPrice)}
            </span>
            {discount && (
              <span
                className="px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: "#fce8ed",
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  color: "#c4788a",
                  lineHeight: 1,
                }}
              >
                -{discount}% OFF
              </span>
            )}
          </>
        )}
      </div>

      {/* Stock status */}
      <StockStatus product={product} />

      {/* Divider */}
      <div className="h-px" style={{ backgroundColor: "#f0c4ce" }} />

      {/* Length options */}
      {product.lengthOptions && (
        <div className="flex flex-col gap-3">
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#5a2a35" }}>
            Length:{" "}
            <span style={{ color: "#c4788a" }}>{selectedLength ? `${selectedLength}"` : "Select"}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.lengthOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => opt.inStock && setSelectedLength(opt.value)}
                disabled={!opt.inStock}
                className="px-4 py-2 rounded-full font-semibold transition-all duration-200"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  backgroundColor: selectedLength === opt.value ? "#c4788a" : opt.inStock ? "#fce8ed" : "#f5f0f2",
                  color: selectedLength === opt.value ? "#fff" : opt.inStock ? "#5a2a35" : "#c4a0ae",
                  border: `1.5px solid ${selectedLength === opt.value ? "#c4788a" : "transparent"}`,
                  cursor: opt.inStock ? "pointer" : "not-allowed",
                  opacity: opt.inStock ? 1 : 0.5,
                  textDecoration: !opt.inStock ? "line-through" : "none",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Shade options */}
      {product.shadeOptions && (
        <div className="flex flex-col gap-3">
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#5a2a35" }}>
            Shade:{" "}
            <span style={{ color: "#c4788a" }}>{selectedShade || "Select"}</span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            {product.shadeOptions.map((shade) => (
              <button
                key={shade.name}
                onClick={() => shade.inStock && setSelectedShade(shade.name)}
                disabled={!shade.inStock}
                title={shade.name}
                className="relative rounded-full transition-all duration-200"
                style={{
                  width: 34,
                  height: 34,
                  backgroundColor: shade.hex,
                  cursor: shade.inStock ? "pointer" : "not-allowed",
                  opacity: shade.inStock ? 1 : 0.35,
                  outline: selectedShade === shade.name ? `3px solid #c4788a` : "none",
                  outlineOffset: 3,
                  border: "2px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                }}
                aria-label={shade.name}
              >
                {!shade.inStock && (
                  <span
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ fontSize: "0.6rem", color: "#888" }}
                  >
                    ×
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity selector */}
      <div className="flex flex-col gap-2">
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#5a2a35" }}>
          Quantity
        </p>
        <div className="flex items-center gap-0 w-fit rounded-full overflow-hidden" style={{ border: "1.5px solid #f0c4ce" }}>
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="flex items-center justify-center h-11 w-11 transition-colors hover:bg-[#fce8ed]"
            style={{ color: "#c4788a" }}
            aria-label="Decrease quantity"
          >
            <Minus size={15} strokeWidth={2.5} />
          </button>
          <span
            className="w-12 text-center select-none"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.95rem",
              fontWeight: 800,
              color: "#2d1a20",
              borderLeft: "1px solid #f0c4ce",
              borderRight: "1px solid #f0c4ce",
              lineHeight: "2.75rem",
            }}
          >
            {qty}
          </span>
          <button
            onClick={() => setQty(Math.min(product.stockCount, qty + 1))}
            disabled={qty >= product.stockCount}
            className="flex items-center justify-center h-11 w-11 transition-colors hover:bg-[#fce8ed] disabled:opacity-30"
            style={{ color: "#c4788a" }}
            aria-label="Increase quantity"
          >
            <Plus size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col gap-3">
        <motion.button
          onClick={handleAddToBag}
          disabled={!product.inStock}
          whileHover={product.inStock ? { scale: 1.02 } : {}}
          whileTap={product.inStock ? { scale: 0.98 } : {}}
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-bold transition-all"
          style={{
            background: product.inStock
              ? "linear-gradient(135deg,#c4788a 0%,#d4849a 100%)"
              : "#e0c0c8",
            color: "#fff",
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.9rem",
            letterSpacing: "0.04em",
            boxShadow: product.inStock ? "0 6px 24px rgba(196,120,138,0.4)" : "none",
            cursor: product.inStock ? "pointer" : "not-allowed",
          }}
        >
          <ShoppingBag size={18} />
          {product.inStock ? "Add to Bag" : "Sold Out"}
        </motion.button>

        <motion.button
          onClick={handleWishlist}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-bold transition-all"
          style={{
            backgroundColor: "transparent",
            border: `2px solid ${isWishlisted ? "#c4788a" : "#f0c4ce"}`,
            color: "#c4788a",
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.9rem",
            letterSpacing: "0.04em",
          }}
        >
          <Heart size={17} fill={isWishlisted ? "#c4788a" : "none"} strokeWidth={2} />
          {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
        </motion.button>
      </div>

      {/* Delivery + loyalty info */}
      <div
        className="flex flex-col gap-3 p-4 rounded-2xl"
        style={{ backgroundColor: "#fdf5f7", border: "1px solid #f5dde3" }}
      >
        <div className="flex items-start gap-3">
          <Truck size={15} style={{ color: "#c4788a", marginTop: 2, flexShrink: 0 }} />
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", color: "#5a3a45", lineHeight: 1.5 }}>
            {subtotal >= product.freeDeliveryThreshold
              ? <><strong>Free delivery to Lagos</strong> for this order!</>
              : <>Add <strong>{fmt(product.freeDeliveryThreshold - subtotal)}</strong> for free delivery</>
            }
          </p>
        </div>

        <div className="flex items-start gap-3">
          <span style={{ fontSize: "0.9rem", marginTop: 1 }}>💖</span>
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", color: "#5a3a45", lineHeight: 1.5 }}>
            You'll earn <strong style={{ color: "#c4788a" }}>{petalPoints} PetalPoints</strong> on this order
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Lock size={14} style={{ color: "#c4788a", marginTop: 2 }} />
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.78rem", color: "#5a3a45", lineHeight: 1.5 }}>
            Secure checkout via <strong>Paystack</strong> & <strong>Flutterwave</strong>
          </p>
        </div>
      </div>

      {/* Accordion */}
      <RadixAccordion.Root
        type="multiple"
        defaultValue={["description"]}
        className="border-t"
        style={{ borderColor: "#f0c4ce" }}
      >
        <AccordionSection value="description" title="Description">
          <p>{product.description}</p>
        </AccordionSection>

        <AccordionSection value="details" title="Product Details">
          <ul className="flex flex-col gap-1.5">
            {product.details.map((d, i) => (
              <li key={i} className="flex items-start gap-2">
                <span style={{ color: "#c4788a", marginTop: 2 }}>✦</span>
                {d}
              </li>
            ))}
          </ul>
        </AccordionSection>

        <AccordionSection value="care" title="Care Instructions">
          <ul className="flex flex-col gap-1.5">
            {product.careInstructions.map((c, i) => (
              <li key={i} className="flex items-start gap-2">
                <span style={{ color: "#c4788a", marginTop: 2 }}>✦</span>
                {c}
              </li>
            ))}
          </ul>
        </AccordionSection>

        <AccordionSection value="shipping" title="Shipping & Returns">
          <div className="flex flex-col gap-2">
            <p><strong>Lagos:</strong> Next-day delivery (order before 4pm)</p>
            <p><strong>Nationwide:</strong> 2–3 business days via GIG Logistics</p>
            <p><strong>Free returns:</strong> 14-day hassle-free returns on all orders</p>
            <p><strong>Packaging:</strong> Discreet, eco-friendly packaging in every order</p>
          </div>
        </AccordionSection>
      </RadixAccordion.Root>
    </div>
  );
}
