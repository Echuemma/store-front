"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as RadixTabs from "@radix-ui/react-tabs";
import { Search, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/dummy-data/products";
import { popularSearches } from "@/lib/search";
import { useSearchStore } from "@/store/useSearchStore";

// ─── Sort options ─────────────────────────────────────────
const sortOptions = [
  { value: "relevance", label: "Most Relevant" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest First" },
];

const tabDefs = [
  { value: "all", label: "All" },
  { value: "hair", label: "Hair 💇‍♀️" },
  { value: "nails", label: "Nails 💅" },
  { value: "accessories", label: "Accessories ✨" },
];

// ─── Empty state ──────────────────────────────────────────
function EmptyState({ query, onSuggestion }: { query: string; onSuggestion: (s: string) => void }) {
  return (
    <div className="flex flex-col items-center text-center py-20">
      {/* Rose magnifying glass SVG */}
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mb-6">
        <circle cx="34" cy="34" r="22" stroke="#f0c4ce" strokeWidth="4" />
        <circle cx="34" cy="34" r="14" fill="#fce8ed" />
        <line
          x1="50"
          y1="50"
          x2="68"
          y2="68"
          stroke="#c4788a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="34" cy="34" r="6" fill="#c4788a" opacity="0.4" />
        <path
          d="M27 30 Q34 24 41 30"
          stroke="#c4788a"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </svg>

      <h2
        style={{
          fontFamily: "'Italiana', Georgia, serif",
          fontSize: "2rem",
          color: "#2d1a20",
          marginBottom: 8,
        }}
      >
        No results for "{query}"
      </h2>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "1rem",
          color: "#8a5a68",
          marginBottom: 32,
          maxWidth: 360,
        }}
      >
        We couldn't find anything matching your search. Try one of these popular terms:
      </p>

      <div className="flex flex-wrap gap-2 justify-center">
        {popularSearches.map((s) => (
          <button
            key={s}
            onClick={() => onSuggestion(s)}
            className="px-4 py-2 rounded-full transition-colors hover:bg-[#f9d5de]"
            style={{
              backgroundColor: "#fce8ed",
              border: "1px solid #f0c4ce",
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.8rem",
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
  );
}

// ─── Sort dropdown ────────────────────────────────────────
function SortDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const current = sortOptions.find((o) => o.value === value);

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-4 pr-9 py-2.5 rounded-xl outline-none cursor-pointer transition-colors"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "#5a2a35",
          backgroundColor: "#fce8ed",
          border: "1px solid #f0c4ce",
        }}
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: "#c4788a" }}
      />
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────
export default function SearchPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addRecentSearch } = useSearchStore();

  const rawQuery = searchParams.get("q") ?? "";
  const [activeTab, setActiveTab] = useState("all");
  const [sort, setSort] = useState("relevance");

  // Filter products by query
  const queryMatched = useMemo(() => {
    const q = rawQuery.toLowerCase().trim();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.category.includes(q) ||
        (p.variant?.toLowerCase().includes(q) ?? false)
    );
  }, [rawQuery]);

  // Filter by tab
  const tabFiltered = useMemo(() => {
    if (activeTab === "all") return queryMatched;
    return queryMatched.filter((p) => p.category === activeTab);
  }, [queryMatched, activeTab]);

  // Sort
  const sorted = useMemo(() => {
    const arr = [...tabFiltered];
    switch (sort) {
      case "price-asc": return arr.sort((a, b) => a.price - b.price);
      case "price-desc": return arr.sort((a, b) => b.price - a.price);
      case "rating": return arr.sort((a, b) => b.rating - a.rating);
      case "newest": return arr.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default: return arr;
    }
  }, [tabFiltered, sort]);

  const handleSuggestion = (term: string) => {
    addRecentSearch(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fff8fa" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

        {/* ── Page header ── */}
        <div className="mb-10">
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#c4788a",
              marginBottom: 6,
            }}
          >
            ✦ SEARCH RESULTS
          </p>
          <h1
            style={{
              fontFamily: "'Italiana', Georgia, serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#2d1a20",
              lineHeight: 1.1,
            }}
          >
            {rawQuery ? (
              <>Results for{" "}
                <span style={{ color: "#c4788a" }}>"{rawQuery}"</span>
              </>
            ) : (
              "All Products"
            )}
          </h1>
          {queryMatched.length > 0 && (
            <p
              className="mt-2"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.95rem",
                color: "#8a5a68",
              }}
            >
              {queryMatched.length} product{queryMatched.length !== 1 ? "s" : ""} found
            </p>
          )}
        </div>

        {/* ── Tabs + Sort row ── */}
        <RadixTabs.Root value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            {/* Underline tabs */}
            <RadixTabs.List
              className="flex items-center gap-0"
              style={{ borderBottom: "2px solid #f0c4ce" }}
            >
              {tabDefs.map((tab) => (
                <RadixTabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="relative px-5 py-3 outline-none transition-colors"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1rem",
                    fontWeight: activeTab === tab.value ? 600 : 400,
                    color: activeTab === tab.value ? "#5a2a35" : "#a06070",
                  }}
                >
                  {tab.label}
                  {activeTab === tab.value && (
                    <motion.span
                      layoutId="search-tab-underline"
                      className="absolute bottom-[-2px] left-0 right-0 h-0.5 rounded-full"
                      style={{ backgroundColor: "#c4788a" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </RadixTabs.Trigger>
              ))}
            </RadixTabs.List>

            {/* Sort */}
            <SortDropdown value={sort} onChange={setSort} />
          </div>

          {/* ── Tab content ── */}
          {tabDefs.map((tab) => (
            <RadixTabs.Content key={tab.value} value={tab.value} className="outline-none">
              <AnimatePresence mode="wait">
                {sorted.length === 0 ? (
                  <EmptyState query={rawQuery} onSuggestion={handleSuggestion} />
                ) : (
                  <motion.div
                    key={`${tab.value}-${sort}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7"
                  >
                    {sorted.map((product, i) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </RadixTabs.Content>
          ))}
        </RadixTabs.Root>
      </div>
    </div>
  );
}