"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, ArrowRight } from "lucide-react";
import { useSearchStore } from "@/store/useSearchStore";
import { useDebounce } from "@/lib/useDebounce";
import { searchProducts, popularSearches } from "@/lib/search";

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG");

// ─── Skeleton rows ────────────────────────────────────────
function SearchSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {[80, 60, 70].map((w, i) => (
        <div key={i} className="flex items-center gap-3">
          <div
            className="rounded-xl shrink-0"
            style={{
              width: 44, height: 44,
              background: "linear-gradient(90deg,#fce8ed 0%,#fff0f4 40%,#f9d5de 60%,#fce8ed 100%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.8s ease-in-out infinite",
            }}
          />
          <div className="flex flex-col gap-1.5 flex-1">
            <div
              className="h-3 rounded-lg"
              style={{
                width: `${w}%`,
                background: "linear-gradient(90deg,#fce8ed 0%,#fff0f4 40%,#f9d5de 60%,#fce8ed 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.8s ease-in-out infinite",
              }}
            />
            <div
              className="h-2.5 rounded-lg"
              style={{
                width: "40%",
                background: "linear-gradient(90deg,#fce8ed 0%,#fff0f4 40%,#f9d5de 60%,#fce8ed 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Results panel ────────────────────────────────────────
function ResultsPanel({
  query,
  onClose,
}: {
  query: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const { addRecentSearch, recentSearches, removeRecentSearch, clearRecentSearches } =
    useSearchStore();

  const debouncedQuery = useDebounce(query, 300);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(() => searchProducts(""));

  useEffect(() => {
    if (query.length >= 2) setIsLoading(true);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setIsLoading(false);
      setResults(searchProducts(""));
      return;
    }
    setIsLoading(false);
    setResults(searchProducts(debouncedQuery));
  }, [debouncedQuery]);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    addRecentSearch(term);
    onClose();
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  const isEmpty = query.length < 2;
  const hasResults =
    !isEmpty && (results.products.length > 0 || results.categories.length > 0);
  const noResults =
    !isEmpty && !isLoading && results.products.length === 0;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        backgroundColor: "#fff8fa",
        border: "1px solid #f0c4ce",
        boxShadow: "0 16px 48px rgba(180,80,100,0.14)",
      }}
    >
      {/* ── Empty state: recent + popular ── */}
      {isEmpty && (
        <div className="p-5">
          {/* Recent searches */}
          {recentSearches.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <span
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#c4788a",
                  }}
                >
                  Recent Searches
                </span>
                <button
                  onClick={clearRecentSearches}
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.68rem",
                    color: "#a06070",
                    textDecoration: "underline",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {recentSearches.map((s) => (
                  <div key={s} className="flex items-center gap-2 group">
                    <button
                      onClick={() => handleSearch(s)}
                      className="flex items-center gap-2 flex-1 py-1.5 text-left hover:text-[#c4788a] transition-colors"
                    >
                      <Clock size={13} style={{ color: "#c4a0ae" }} />
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: "0.95rem",
                          color: "#4a2a35",
                        }}
                      >
                        {s}
                      </span>
                    </button>
                    <button
                      onClick={() => removeRecentSearch(s)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-[#fce8ed]"
                    >
                      <X size={12} style={{ color: "#c4a0ae" }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Popular searches */}
          <div>
            <p
              className="mb-3"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#c4788a",
              }}
            >
              Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSearch(s)}
                  className="px-3 py-1.5 rounded-full transition-colors hover:bg-[#f9d5de]"
                  style={{
                    backgroundColor: "#fce8ed",
                    border: "1px solid #f0c4ce",
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#8a5060",
                    cursor: "pointer",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Loading skeleton ── */}
      {isLoading && <SearchSkeleton />}

      {/* ── No results ── */}
      {noResults && (
        <div className="p-8 text-center">
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "1rem",
              color: "#a06070",
            }}
          >
            No results for "{debouncedQuery}"
          </p>
          <p
            className="mt-1"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.75rem",
              color: "#c4a0ae",
            }}
          >
            Try a different term or browse our categories
          </p>
        </div>
      )}

      {/* ── Results ── */}
      {hasResults && !isLoading && (
        <div>
          {/* Products */}
          {results.products.length > 0 && (
            <div>
              <p
                className="px-5 pt-4 pb-2"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#c4788a",
                }}
              >
                Products
              </p>
              {results.products.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-[#fce8ed] transition-colors"
                >
                  <div
                    className="relative rounded-xl overflow-hidden shrink-0"
                    style={{ width: 44, height: 44 }}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="truncate"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "#2d1a20",
                      }}
                    >
                      {product.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Nunito', sans-serif",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "#c4788a",
                      }}
                    >
                      {fmt(product.price)}
                    </p>
                  </div>
                  <ArrowRight size={14} style={{ color: "#c4a0ae" }} />
                </Link>
              ))}
            </div>
          )}

          {/* Category links */}
          {results.categories.length > 0 && (
            <div
              className="px-5 py-3 mt-1"
              style={{ borderTop: "1px solid #f5dde3" }}
            >
              {results.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}?q=${encodeURIComponent(debouncedQuery)}`}
                  onClick={onClose}
                  className="flex items-center gap-2 py-1.5 hover:text-[#c4788a] transition-colors"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#8a5060",
                  }}
                >
                  <ArrowRight size={13} style={{ color: "#c4788a" }} />
                  See all {cat.label} results ({cat.count})
                </Link>
              ))}
            </div>
          )}

          {/* View all CTA */}
          <div style={{ borderTop: "1px solid #f5dde3" }}>
            <button
              onClick={() => handleSearch(debouncedQuery)}
              className="w-full py-3 text-center transition-colors hover:bg-[#fce8ed]"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#c4788a",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              See all results for "{debouncedQuery}" →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main overlay ─────────────────────────────────────────
export default function SearchOverlay() {
  const { isOpen, query, closeSearch, setQuery } = useSearchStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { addRecentSearch } = useSearchStore();

  // Auto-focus input when overlay opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  // Escape to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query);
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40"
            style={{
              backgroundColor: "rgba(90,42,53,0.35)",
              backdropFilter: "blur(4px)",
            }}
            onClick={closeSearch}
          />

          {/* Overlay panel — drops from top */}
          <motion.div
            key="search-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 pb-6 md:px-10"
            style={{ backgroundColor: "#fff8fa", boxShadow: "0 8px 40px rgba(90,42,53,0.12)" }}
          >
            <div className="max-w-2xl mx-auto">
              {/* Search input row */}
              <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-4">
                <Search size={20} style={{ color: "#c4788a", flexShrink: 0 }} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for wigs, press-ons, skincare…"
                  className="flex-1 outline-none bg-transparent"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.2rem",
                    color: "#2d1a20",
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="p-1.5 rounded-full hover:bg-[#fce8ed] transition-colors"
                    style={{ color: "#c4a0ae" }}
                  >
                    <X size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors hover:bg-[#fce8ed]"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#a06070",
                    border: "1px solid #f0c4ce",
                  }}
                >
                  <X size={12} /> ESC
                </button>
              </form>

              {/* Divider */}
              <div className="h-px mb-4" style={{ backgroundColor: "#f0c4ce" }} />

              {/* Results panel */}
              <ResultsPanel query={query} onClose={closeSearch} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
