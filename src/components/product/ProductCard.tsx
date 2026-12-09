// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { useState } from "react";
// import { Heart, ShoppingBag } from "lucide-react";
// import { motion } from "framer-motion";
// import { useStore } from "@/store/useStore";
// import type { Product } from "@/lib/dummy-data/products";

// const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

// interface ProductCardProps {
//   product: Product;
//   className?: string;
// }

// export function ProductCard({ product, className }: ProductCardProps) {
//   const [imgHovered, setImgHovered] = useState(false);

//   const isWishlisted_fn = useStore((s) => s.isWishlisted);
//   const toggleWishlist = useStore((s) => s.toggleWishlist);
//   const addToCart = useStore((s) => s.addToCart);

//   const isWishlisted = isWishlisted_fn(product.id);

//   const handleWishlist = (e: React.MouseEvent) => {
//     e.preventDefault();
//     toggleWishlist(product);
//   };

//   const handleAddToCart = (e: React.MouseEvent) => {
//     e.preventDefault();
//     addToCart(product, undefined, 1);
//   };

//   const discount = product.originalPrice
//     ? Math.round((1 - product.price / product.originalPrice) * 100)
//     : null;

//   return (
//     <Link
//       href={`/product/${product.slug}`}
//       className={`group flex flex-col ${className ?? ""}`}
//     >
//       {/* ── Image block ── */}
//       <div
//         className="relative overflow-hidden rounded-3xl"
//         style={{ aspectRatio: "3/4" }}
//         onMouseEnter={() => setImgHovered(true)}
//         onMouseLeave={() => setImgHovered(false)}
//       >
//         <motion.div
//           className="absolute inset-0"
//           animate={{ scale: imgHovered ? 1.06 : 1 }}
//           transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
//         >
//           <Image
//             src={product.image}
//             alt={product.name}
//             fill
//             className="object-cover"
//             sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//           />
//         </motion.div>

//         {/* Hover overlay */}
//         <motion.div
//           className="absolute inset-0"
//           animate={{ opacity: imgHovered ? 1 : 0 }}
//           transition={{ duration: 0.3 }}
//           style={{
//             background:
//               "linear-gradient(to top, rgba(90,42,53,0.35) 0%, transparent 60%)",
//           }}
//         />

//         {/* Badges — top left */}
//         <div className="absolute top-3 left-3 flex flex-col gap-1.5">
//           {product.isNew && (
//             <span
//               className="px-2.5 py-1 rounded-full"
//               style={{
//                 backgroundColor: "#c4788a",
//                 color: "#fff",
//                 fontFamily: "'Nunito', sans-serif",
//                 fontSize: "0.6rem",
//                 fontWeight: 700,
//                 letterSpacing: "0.08em",
//                 textTransform: "uppercase",
//               }}
//             >
//               NEW
//             </span>
//           )}
//           {product.isBestseller && !product.isNew && (
//             <span
//               className="px-2.5 py-1 rounded-full"
//               style={{
//                 backgroundColor: "#ead5f0",
//                 color: "#5a2a35",
//                 fontFamily: "'Nunito', sans-serif",
//                 fontSize: "0.6rem",
//                 fontWeight: 700,
//                 letterSpacing: "0.08em",
//                 textTransform: "uppercase",
//               }}
//             >
//               POPULAR
//             </span>
//           )}
//           {discount && (
//             <span
//               className="px-2.5 py-1 rounded-full"
//               style={{
//                 backgroundColor: "#5a2a35",
//                 color: "#fff",
//                 fontFamily: "'Nunito', sans-serif",
//                 fontSize: "0.6rem",
//                 fontWeight: 700,
//                 letterSpacing: "0.08em",
//               }}
//             >
//               -{discount}%
//             </span>
//           )}
//         </div>

//         {/* Wishlist — top right */}
//         <motion.button
//           animate={{ opacity: imgHovered || isWishlisted ? 1 : 0, scale: imgHovered || isWishlisted ? 1 : 0.8 }}
//           transition={{ duration: 0.2 }}
//           onClick={handleWishlist}
//           className="absolute top-3 right-3 flex items-center justify-center h-9 w-9 rounded-full transition-colors"
//           style={{
//             backgroundColor: "rgba(255,248,250,0.92)",
//             border: "1px solid #f0c4ce",
//             color: isWishlisted ? "#c4788a" : "#8a5060",
//           }}
//           aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
//         >
//           <Heart
//             size={15}
//             fill={isWishlisted ? "#c4788a" : "none"}
//             strokeWidth={2}
//           />
//         </motion.button>

//         {/* Add to cart — slides up on hover */}
//         <motion.button
//           animate={{ y: imgHovered ? 0 : 12, opacity: imgHovered ? 1 : 0 }}
//           transition={{ duration: 0.25 }}
//           onClick={handleAddToCart}
//           className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 py-2.5 rounded-full"
//           style={{
//             backgroundColor: "rgba(255,248,250,0.95)",
//             color: "#5a2a35",
//             fontFamily: "'Nunito', sans-serif",
//             fontSize: "0.72rem",
//             fontWeight: 700,
//             letterSpacing: "0.04em",
//             border: "1px solid #f0c4ce",
//           }}
//           aria-label={`Add ${product.name} to cart`}
//         >
//           <ShoppingBag size={13} />
//           Add to Cart
//         </motion.button>
//       </div>

//       {/* ── Info block ── */}
//       <div className="flex flex-col gap-1 mt-3 px-1">
//         {/* Variant label */}
//         {product.variant && (
//           <p
//             style={{
//               fontFamily: "'Nunito', sans-serif",
//               fontSize: "0.65rem",
//               color: "#b09090",
//               letterSpacing: "0.04em",
//             }}
//           >
//             {product.variant}
//           </p>
//         )}

//         {/* Name */}
//         <h3
//           className="group-hover:text-[#c4788a] transition-colors duration-200 leading-snug"
//           style={{
//             fontFamily: "'Cormorant Garamond', Georgia, serif",
//             fontSize: "1rem",
//             fontWeight: 600,
//             color: "#2d1a20",
//           }}
//         >
//           {product.name}
//         </h3>

//         {/* Stars */}
//         <div className="flex items-center gap-1">
//           <div className="flex">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <svg key={i} width={11} height={11} viewBox="0 0 24 24">
//                 <path
//                   d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
//                   fill={i < Math.floor(product.rating) ? "#c4788a" : "#f0c4ce"}
//                 />
//               </svg>
//             ))}
//           </div>
//           <span
//             style={{
//               fontFamily: "'Nunito', sans-serif",
//               fontSize: "0.68rem",
//               color: "#a06070",
//             }}
//           >
//             ({product.reviewCount})
//           </span>
//         </div>

//         {/* Price row */}
//         <div className="flex items-center gap-2 mt-0.5">
//           <span
//             style={{
//               fontFamily: "'Cormorant Garamond', Georgia, serif",
//               fontSize: "1.05rem",
//               fontWeight: 700,
//               color: "#c4788a",
//             }}
//           >
//             {fmt(product.price)}
//           </span>
//           {product.originalPrice && (
//             <span
//               style={{
//                 fontFamily: "'Nunito', sans-serif",
//                 fontSize: "0.75rem",
//                 color: "#b09090",
//                 textDecoration: "line-through",
//               }}
//             >
//               {fmt(product.originalPrice)}
//             </span>
//           )}
//         </div>
//       </div>
//     </Link>
//   );
// }


"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Heart, ShoppingBag, Eye, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { fireToast } from "@/components/ui/Toast";
import { QuickViewModal } from "./QuickViewModal";
import type { Product } from "@/lib/dummy-data/products";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

interface ProductCardProps {
  product: Product;
  soldOut?: boolean;
  className?: string;
}

function BadgePill({ label, bg, color }: { label: string; bg: string; color: string }) {
  return (
    <span
      className="px-2.5 py-1 rounded-full leading-none"
      style={{
        backgroundColor: bg, color,
        fontFamily: "'Nunito', sans-serif",
        fontSize: "0.58rem", fontWeight: 800,
        letterSpacing: "0.09em", textTransform: "uppercase",
      }}
    >
      {label}
    </span>
  );
}

function Stars({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-px">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width={12} height={12} viewBox="0 0 24 24">
            <path
              d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
              fill={i < Math.round(rating) ? "#c4788a" : "#f0c4ce"}
            />
          </svg>
        ))}
      </div>
      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.68rem", color: "#a06070" }}>
        ({count})
      </span>
    </div>
  );
}

export function ProductCard({ product, soldOut = false, className }: ProductCardProps) {
  const [hovered,       setHovered]       = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [heartPulse,    setHeartPulse]    = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const addToCart      = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const storedIsWishlisted = useStore((s) => s.isWishlisted)(product.id);
  const isWishlisted = hasMounted && storedIsWishlisted;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    toggleWishlist(product);
    if (!isWishlisted) {
      setHeartPulse(true);
      setTimeout(() => setHeartPulse(false), 600);
      fireToast("wishlist-add", `${product.name} saved ❤️`);
    } else {
      fireToast("wishlist-remove", "Removed from wishlist");
    }
  };

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    addToCart(product, undefined, 1);
    fireToast("cart-add", `${product.name} added to bag 🛍️`);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    setQuickViewOpen(true);
  };

  const handleNotify = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    fireToast("wishlist-add", "We'll notify you when it's back! 🔔");
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -6, boxShadow: "0 8px 40px rgba(212,132,154,0.30)" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`flex flex-col rounded-2xl ${className ?? ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ willChange: "transform" }}
      >
        <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">

          {/* IMAGE */}
          <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>

            {/* Zooming image */}
            <motion.div
              className="absolute inset-0"
              animate={{ scale: hovered ? 1.06 : 1 }}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Image
                src={product.image} alt={product.name} fill
                className="object-cover"
                style={{ filter: soldOut ? "grayscale(100%)" : "none", opacity: soldOut ? 0.6 : 1 }}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </motion.div>

            {/* Gradient on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ background: "linear-gradient(to top, rgba(45,26,32,0.45) 0%, transparent 55%)" }}
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {soldOut && <BadgePill label="Sold Out" bg="#5a2a35" color="#fff" />}
              {!soldOut && product.isNew && <BadgePill label="New" bg="#c4788a" color="#fff" />}
              {!soldOut && product.isBestseller && !product.isNew && <BadgePill label="Popular" bg="#ead5f0" color="#5a2a35" />}
              {!soldOut && discount !== null && <BadgePill label={`-${discount}%`} bg="#5a2a35" color="#fff" />}
            </div>

            {/* Wishlist heart */}
            <motion.button
              onClick={handleWishlist}
              animate={{
                opacity: hovered || isWishlisted ? 1 : 0,
                scale: heartPulse ? [1, 1.45, 1] : hovered || isWishlisted ? 1 : 0.7,
              }}
              transition={heartPulse ? { duration: 0.5, times: [0, 0.4, 1] } : { duration: 0.2 }}
              className="absolute top-3 right-3 z-10 flex items-center justify-center h-9 w-9 rounded-full"
              style={{
                backgroundColor: "rgba(255,248,250,0.92)",
                border: `1px solid ${isWishlisted ? "#c4788a" : "#f0c4ce"}`,
                backdropFilter: "blur(4px)",
              }}
              aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
            >
              <Heart size={15} fill={isWishlisted ? "#c4788a" : "none"} stroke={isWishlisted ? "#c4788a" : "#8a5060"} strokeWidth={2} />
            </motion.button>

            {/* Action bar */}
            <motion.div
              initial={false}
              animate={{ y: hovered ? 0 : "100%", opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute bottom-0 left-0 right-0 z-10 flex gap-2 p-3"
            >
              {soldOut ? (
                <button
                  onClick={handleNotify}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full"
                  style={{
                    backgroundColor: "rgba(255,248,250,0.96)", border: "1px solid #f0c4ce",
                    color: "#5a2a35", fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.72rem", fontWeight: 700, backdropFilter: "blur(8px)",
                  }}
                >
                  <Bell size={13} /> Notify Me
                </button>
              ) : (
                <>
                  <button
                    onClick={handleAddToBag}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full"
                    style={{
                      background: "linear-gradient(135deg,#c4788a,#d4849a)", color: "#fff",
                      fontFamily: "'Nunito', sans-serif", fontSize: "0.72rem", fontWeight: 700,
                      boxShadow: "0 4px 12px rgba(196,120,138,0.4)",
                    }}
                  >
                    <ShoppingBag size={13} /> Add to Bag
                  </button>
                  <button
                    onClick={handleQuickView}
                    className="flex items-center justify-center h-10 w-10 shrink-0 rounded-full"
                    style={{
                      backgroundColor: "rgba(255,248,250,0.96)", border: "1px solid #f0c4ce",
                      color: "#8a5060", backdropFilter: "blur(8px)",
                    }}
                    aria-label="Quick view"
                  >
                    <Eye size={15} />
                  </button>
                </>
              )}
            </motion.div>
          </div>

          {/* INFO */}
          <div className="flex flex-col gap-1.5 pt-3 px-1 pb-1">
            {product.variant && (
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.63rem", color: "#b09090", letterSpacing: "0.04em" }}>
                {product.variant}
              </p>
            )}
            <h3
              className="leading-snug transition-colors duration-200"
              style={{
                fontFamily: "'Lora', Georgia, serif", fontSize: "0.95rem", fontWeight: 500,
                color: hovered ? "#c4788a" : "#2d1a20",
                display: "-webkit-box", WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical", overflow: "hidden",
              }}
            >
              {product.name}
            </h3>
            <Stars rating={product.rating} count={product.reviewCount} />
            <div className="flex items-center gap-2 mt-0.5">
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.05rem", fontWeight: 700, color: soldOut ? "#b09090" : "#c4788a" }}>
                {fmt(product.price)}
              </span>
              {product.originalPrice && (
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.75rem", color: "#c4a0ae", textDecoration: "line-through" }}>
                  {fmt(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </Link>
      </motion.div>

      <QuickViewModal product={product} open={quickViewOpen} onClose={() => setQuickViewOpen(false)} />
    </>
  );
}

export default ProductCard;