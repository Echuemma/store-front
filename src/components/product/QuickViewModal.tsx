"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Heart, Star } from "lucide-react";
import { useStore } from "@/store/useStore";
import { fireToast } from "@/components/ui/Toast";
import type { Product } from "@/lib/dummy-data/products";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

interface QuickViewModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const addToCart    = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isWishlisted = useStore((s) => s.isWishlisted);

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleCart = () => {
    addToCart(product, undefined, 1);
    fireToast("cart-add", `${product.name} added to bag`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    fireToast(
      wishlisted ? "wishlist-remove" : "wishlist-add",
      wishlisted ? "Removed from wishlist" : `${product.name} saved ❤️`
    );
  };

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            {/* Backdrop */}
            <Dialog.Overlay asChild>
              <motion.div
                key="qv-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50"
                style={{
                  backgroundColor: "rgba(90,42,53,0.4)",
                  backdropFilter: "blur(6px)",
                }}
              />
            </Dialog.Overlay>

            {/* Modal */}
            <Dialog.Content asChild>
              <motion.div
                key="qv-content"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 10 }}
                transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full outline-none"
                style={{ maxWidth: 760 }}
              >
                <div
                  className="relative mx-4 overflow-hidden rounded-3xl"
                  style={{
                    backgroundColor: "#fff8fa",
                    boxShadow: "0 32px 80px rgba(90,42,53,0.2)",
                  }}
                >
                  {/* Decorative top strip */}
                  <div
                    className="h-1 w-full"
                    style={{
                      background: "linear-gradient(90deg,#c4788a,#d4849a,#c4788a)",
                    }}
                  />

                  {/* Close */}
                  <Dialog.Close
                    className="absolute top-4 right-4 z-10 flex items-center justify-center h-8 w-8 rounded-full transition-colors hover:bg-[#fce8ed]"
                    style={{ color: "#c0a0b0" }}
                    aria-label="Close"
                  >
                    <X size={16} />
                  </Dialog.Close>

                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div
                      className="relative shrink-0"
                      style={{
                        width: "100%",
                        maxWidth: 280,
                        aspectRatio: "3/4",
                        minHeight: 240,
                      }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="280px"
                      />
                      {/* Sold out overlay */}
                      {product.isSale === false && (
                        <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                          <span
                            className="px-4 py-2 rounded-full"
                            style={{
                              backgroundColor: "#5a2a35",
                              color: "#fff",
                              fontFamily: "'Nunito', sans-serif",
                              fontSize: "0.75rem",
                              fontWeight: 800,
                              letterSpacing: "0.1em",
                            }}
                          >
                            SOLD OUT
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex flex-col p-7 flex-1">
                      {/* Category */}
                      <span
                        style={{
                          fontFamily: "'Nunito', sans-serif",
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#c4788a",
                        }}
                      >
                        {product.category}
                      </span>

                      {/* Name */}
                      <h2
                        className="mt-1 mb-1"
                        style={{
                          fontFamily: "'Italiana', Georgia, serif",
                          fontSize: "1.7rem",
                          color: "#2d1a20",
                          lineHeight: 1.1,
                        }}
                      >
                        {product.name}
                      </h2>

                      {/* Variant */}
                      {product.variant && (
                        <p
                          className="mb-3"
                          style={{
                            fontFamily: "'Nunito', sans-serif",
                            fontSize: "0.72rem",
                            color: "#a06070",
                          }}
                        >
                          {product.variant}
                        </p>
                      )}

                      {/* Stars */}
                      <div className="flex items-center gap-1.5 mb-4">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              fill={i < Math.floor(product.rating) ? "#c4788a" : "#f0c4ce"}
                              stroke="none"
                            />
                          ))}
                        </div>
                        <span
                          style={{
                            fontFamily: "'Nunito', sans-serif",
                            fontSize: "0.72rem",
                            color: "#a06070",
                          }}
                        >
                          {product.rating} ({product.reviewCount} reviews)
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-3 mb-6">
                        <span
                          style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "#c4788a",
                          }}
                        >
                          {fmt(product.price)}
                        </span>
                        {product.originalPrice && (
                          <>
                            <span
                              style={{
                                fontFamily: "'Nunito', sans-serif",
                                fontSize: "0.9rem",
                                color: "#b09090",
                                textDecoration: "line-through",
                              }}
                            >
                              {fmt(product.originalPrice)}
                            </span>
                            {discount && (
                              <span
                                className="px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: "#fce8ed",
                                  color: "#c4788a",
                                  fontFamily: "'Nunito', sans-serif",
                                  fontSize: "0.68rem",
                                  fontWeight: 700,
                                }}
                              >
                                -{discount}%
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full"
                            style={{
                              backgroundColor: "#fce8ed",
                              fontFamily: "'Nunito', sans-serif",
                              fontSize: "0.65rem",
                              fontWeight: 600,
                              color: "#8a5060",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 mt-auto">
                        <button
                          onClick={handleCart}
                          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
                          style={{
                            background: "linear-gradient(135deg,#c4788a,#d4849a)",
                            color: "#fff",
                            fontFamily: "'Nunito', sans-serif",
                            fontSize: "0.85rem",
                            boxShadow: "0 4px 16px rgba(196,120,138,0.35)",
                          }}
                        >
                          <ShoppingBag size={16} />
                          Add to Bag
                        </button>

                        <button
                          onClick={handleWishlist}
                          className="flex items-center justify-center h-12 w-12 rounded-full transition-all hover:scale-110 active:scale-95 shrink-0"
                          style={{
                            backgroundColor: wishlisted ? "#fce8ed" : "#fff8fa",
                            border: "2px solid",
                            borderColor: wishlisted ? "#c4788a" : "#f0c4ce",
                            color: "#c4788a",
                          }}
                        >
                          <Heart
                            size={18}
                            fill={wishlisted ? "#c4788a" : "none"}
                            strokeWidth={2}
                          />
                        </button>
                      </div>

                      {/* View full page */}
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={onClose}
                        className="mt-4 text-center transition-colors hover:text-[#c4788a]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontStyle: "italic",
                          fontSize: "0.9rem",
                          color: "#a06070",
                          textDecoration: "underline",
                          textUnderlineOffset: "3px",
                        }}
                      >
                        View full product page →
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}