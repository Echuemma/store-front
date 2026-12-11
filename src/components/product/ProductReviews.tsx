"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { Star, ThumbsUp, ThumbsDown, X, Edit3, Camera, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import { dummyReviews, ratingBreakdown, overallRating, totalReviews, type Review } from "@/lib/dummy-data/reviews";

// ─── Star display ──────────────────────────────────────────────────────────────
function StarDisplay({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = rating >= i;
        const half = !filled && rating >= i - 0.5;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id={`half-${i}`}>
                <stop offset="50%" stopColor="#c4788a" />
                <stop offset="50%" stopColor="#f5dde3" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill={filled ? "#c4788a" : half ? `url(#half-${i})` : "#f5dde3"}
              stroke={filled || half ? "#c4788a" : "#e8c4cc"}
              strokeWidth="1"
            />
          </svg>
        );
      })}
    </div>
  );
}

// ─── Interactive star rating input ─────────────────────────────────────────────
function StarRatingInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(i)}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill={(hovered || value) >= i ? "#c4788a" : "#f5dde3"}
              stroke={(hovered || value) >= i ? "#c4788a" : "#e8c4cc"}
              strokeWidth="1.2"
            />
          </svg>
        </button>
      ))}
      <span className="ml-2 text-sm" style={{ color: "#a05060", fontFamily: "'Nunito', sans-serif" }}>
        {(hovered || value) > 0
          ? ["", "Poor", "Fair", "Good", "Great", "Excellent!"][(hovered || value)]
          : "Select rating"}
      </span>
    </div>
  );
}

// ─── Rating bar ────────────────────────────────────────────────────────────────
function RatingBar({ star, pct }: { star: number; pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs w-4 text-right shrink-0" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
        {star}★
      </span>
      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#f5dde3" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: star >= 4 ? "#c4788a" : star === 3 ? "#d4a0ae" : "#e8c4cc" }}
        />
      </div>
      <span className="text-xs w-7 shrink-0" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
        {pct}%
      </span>
    </div>
  );
}

// ─── Avatar ────────────────────────────────────────────────────────────────────
function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm select-none"
      style={{ backgroundColor: "#f9d5de", color: "#c4788a", fontFamily: "'Nunito', sans-serif" }}
    >
      {initials}
    </div>
  );
}

const reviewPhotos: Record<string, string[]> = {
  r1: [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&q=75&fit=crop",
  ],
  r2: [
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=200&q=75&fit=crop",
  ],
  r4: [
    "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=75&fit=crop",
  ],
  r6: [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=200&q=75&fit=crop",
  ],
  r8: [
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=75&fit=crop",
  ],
  r10: [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=200&q=75&fit=crop",
  ],
  r11: [
    "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=200&q=75&fit=crop",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=200&q=75&fit=crop",
  ],
};

function PhotoPlaceholder({ reviewId }: { reviewId: string }) {
  const photos = reviewPhotos[reviewId];
  if (!photos) return null;

  return (
    <div className="flex gap-2 mt-2">
      {photos.map((photo, index) => (
        <div key={photo} className="w-16 h-16 rounded-xl overflow-hidden" style={{ backgroundColor: "#f5dde3" }}>
          <img
            src={photo}
            alt={`Customer review photo ${index + 1}`}
            className="w-full h-full object-cover"
            onError={(event) => {
              if (index === 1) event.currentTarget.src = photos[0];
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ─── Review card ───────────────────────────────────────────────────────────────
function ReviewCard({ review }: { review: Review & { helpful: { yes: number; no: number } } }) {
  const [helpful, setHelpful] = useState({ yes: review.helpful.yes, no: review.helpful.no });
  const [voted, setVoted] = useState<"yes" | "no" | null>(null);

  const vote = (type: "yes" | "no") => {
    if (voted) return;
    setHelpful((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    setVoted(type);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="rounded-2xl p-5 flex flex-col gap-3"
      style={{
        backgroundColor: "#fff8fa",
        boxShadow: "0 2px 16px rgba(196,120,138,0.08)",
        borderLeft: "3px solid #f9d5de",
        border: "1px solid #f5dde3",
        borderLeftWidth: 3,
        borderLeftColor: "#c4788a",
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <StarDisplay rating={review.rating} size={13} />
          <span className="text-xs" style={{ color: "#a05060", fontFamily: "'Nunito', sans-serif" }}>
            {review.date}
          </span>
          {review.verified && (
            <span
              className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ backgroundColor: "#f0faf5", color: "#3a8a60", fontFamily: "'Nunito', sans-serif" }}
            >
              ✓ Verified Purchase
            </span>
          )}
        </div>
      </div>

      {/* Reviewer */}
      <div className="flex items-center gap-2.5">
        <Avatar initials={review.initials} />
        <div>
          <p className="font-bold text-sm" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
            {review.reviewer}
          </p>
          <p className="text-xs" style={{ color: "#a05060", fontFamily: "'Nunito', sans-serif" }}>
            Purchased: {review.productPurchased}
          </p>
        </div>
      </div>

      {/* Headline */}
      <p className="font-bold text-base leading-snug" style={{ color: "#3d1a24", fontFamily: "'Lora', Georgia, serif" }}>
        {review.headline}
      </p>

      {/* Body */}
      <p className="text-sm leading-relaxed" style={{ color: "#5a2a35", fontFamily: "'Nunito', sans-serif" }}>
        {review.body}
      </p>

      {/* Photo thumbnails */}
      {review.hasPhoto && <PhotoPlaceholder reviewId={review.id} />}

      {/* Helpful */}
      <div className="flex items-center gap-3 pt-1 border-t" style={{ borderColor: "#f5dde3" }}>
        <span className="text-xs" style={{ color: "#a05060", fontFamily: "'Nunito', sans-serif" }}>
          Helpful?
        </span>
        <button
          onClick={() => vote("yes")}
          disabled={!!voted}
          className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full transition-all ${
            voted === "yes"
              ? "font-bold"
              : "hover:bg-pink-50"
          }`}
          style={{
            color: voted === "yes" ? "#c4788a" : "#7a4050",
            fontFamily: "'Nunito', sans-serif",
            backgroundColor: voted === "yes" ? "#f9d5de" : undefined,
          }}
        >
          <ThumbsUp size={12} />
          Yes ({helpful.yes})
        </button>
        <button
          onClick={() => vote("no")}
          disabled={!!voted}
          className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full transition-all ${
            voted === "no" ? "font-bold" : "hover:bg-pink-50"
          }`}
          style={{
            color: voted === "no" ? "#7a4050" : "#a07080",
            fontFamily: "'Nunito', sans-serif",
            backgroundColor: voted === "no" ? "#f5dde3" : undefined,
          }}
        >
          <ThumbsDown size={12} />
          No ({helpful.no})
        </button>
      </div>
    </motion.div>
  );
}

// ─── Write a Review Modal ──────────────────────────────────────────────────────
function WriteReviewModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (r: Partial<Review>) => void;
}) {
  const [rating, setRating] = useState(0);
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = () => {
    if (rating === 0) { toast.error("Please select a star rating 🌟"); return; }
    if (headline.trim().length < 3) { toast.error("Please add a headline"); return; }
    if (body.trim().length < 20) { toast.error("Review must be at least 20 characters"); return; }

    onSubmit({ rating, headline: headline.trim(), body: body.trim() });
    toast.success("Thank you for your review! 💕");
    setRating(0); setHeadline(""); setBody("");
    onClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{ backgroundColor: "rgba(61, 26, 36, 0.4)", backdropFilter: "blur(6px)" }}
          />
        </Dialog.Overlay>
        <Dialog.Content asChild>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ pointerEvents: "none" }}
          >
            <div
              className="w-full max-w-lg rounded-3xl overflow-hidden"
              style={{
                backgroundColor: "#fff8fa",
                boxShadow: "0 24px 80px rgba(196,120,138,0.25)",
                pointerEvents: "auto",
              }}
            >
              {/* Decorative top strip */}
              <div className="h-1.5 w-full" style={{ background: "linear-gradient(90deg, #c4788a, #e8a0b0, #f9d5de)" }} />

              <div className="p-6 flex flex-col gap-5">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <Dialog.Title
                    className="text-2xl font-normal"
                    style={{ fontFamily: "'Italiana', Georgia, serif", color: "#3d1a24" }}
                  >
                    Share Your Experience 🌸
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      className="p-1.5 rounded-full transition-colors hover:bg-pink-100"
                      style={{ color: "#a05060" }}
                    >
                      <X size={18} />
                    </button>
                  </Dialog.Close>
                </div>

                {/* Star rating */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
                    Overall Rating *
                  </label>
                  <StarRatingInput value={rating} onChange={setRating} />
                </div>

                {/* Headline */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
                    Review Title *
                  </label>
                  <input
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="Sum up your experience in a sentence"
                    className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                    style={{
                      backgroundColor: "#fff0f4",
                      border: "1.5px solid #f5dde3",
                      color: "#3d1a24",
                      fontFamily: "'Nunito', sans-serif",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#c4788a")}
                    onBlur={(e) => (e.target.style.borderColor = "#f5dde3")}
                  />
                </div>

                {/* Body */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold" style={{ color: "#3d1a24", fontFamily: "'Nunito', sans-serif" }}>
                    Your Review * <span className="font-normal text-xs" style={{ color: "#a05060" }}>({body.length} / 20 min)</span>
                  </label>
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Tell us what you loved, what to expect, and why you'd recommend it…"
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all resize-none"
                    style={{
                      backgroundColor: "#fff0f4",
                      border: "1.5px solid #f5dde3",
                      color: "#3d1a24",
                      fontFamily: "'Nunito', sans-serif",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#c4788a")}
                    onBlur={(e) => (e.target.style.borderColor = "#f5dde3")}
                  />
                  {body.length > 0 && body.length < 20 && (
                    <p className="text-xs" style={{ color: "#c4788a", fontFamily: "'Nunito', sans-serif" }}>
                      {20 - body.length} more characters needed
                    </p>
                  )}
                </div>

                {/* Add photo (UI only) */}
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80 self-start"
                  style={{
                    border: "1.5px dashed #c4788a",
                    color: "#c4788a",
                    backgroundColor: "#fff0f4",
                    fontFamily: "'Nunito', sans-serif",
                  }}
                >
                  <Camera size={15} />
                  Add a Photo
                </button>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  className="w-full py-3 rounded-full font-bold text-sm tracking-wide transition-all hover:opacity-90 active:scale-98"
                  style={{
                    background: "linear-gradient(135deg, #c4788a 0%, #a05060 100%)",
                    color: "#fff",
                    fontFamily: "'Nunito', sans-serif",
                    boxShadow: "0 4px 20px rgba(196,120,138,0.35)",
                  }}
                >
                  Submit Review 🌸
                </button>
              </div>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// ─── Main ProductReviews component ─────────────────────────────────────────────
type SortKey = "recent" | "helpful" | "highest" | "lowest";
type FilterKey = "all" | "5" | "4" | "3below";

export default function ProductReviews() {
  const [localReviews, setLocalReviews] = useState<Review[]>(dummyReviews);
  const [modalOpen, setModalOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>("recent");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  // Filter + sort
  const processed = useMemo(() => {
    let list = [...localReviews];

    if (filter === "5") list = list.filter((r) => r.rating === 5);
    else if (filter === "4") list = list.filter((r) => r.rating === 4);
    else if (filter === "3below") list = list.filter((r) => r.rating <= 3);

    if (sort === "recent") list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    else if (sort === "helpful") list.sort((a, b) => b.helpful.yes - a.helpful.yes);
    else if (sort === "highest") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "lowest") list.sort((a, b) => a.rating - b.rating);

    return list;
  }, [localReviews, sort, filter]);

  const visible = processed.slice(0, page * PER_PAGE);
  const hasMore = visible.length < processed.length;

  const addReview = (partial: Partial<Review>) => {
    const newReview: Review = {
      id: `r${Date.now()}`,
      reviewer: "You",
      initials: "YO",
      rating: partial.rating ?? 5,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      headline: partial.headline ?? "",
      body: partial.body ?? "",
      helpful: { yes: 0, no: 0 },
      verified: false,
      hasPhoto: false,
      productPurchased: "Your recent purchase",
    };
    setLocalReviews((prev) => [newReview, ...prev]);
  };

  const sortLabels: Record<SortKey, string> = {
    recent: "Most Recent",
    helpful: "Most Helpful",
    highest: "Highest Rated",
    lowest: "Lowest Rated",
  };

  const filterLabels: Record<FilterKey, string> = {
    all: "All Stars",
    "5": "⭐⭐⭐⭐⭐",
    "4": "⭐⭐⭐⭐",
    "3below": "⭐⭐⭐ & Below",
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-16">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p
          className="text-xs tracking-[0.18em] uppercase mb-1"
          style={{ color: "#c4788a", fontFamily: "'Nunito', sans-serif" }}
        >
          ✦ What Our Clients Say
        </p>
        <h2
          className="text-4xl sm:text-5xl"
          style={{ fontFamily: "'Italiana', Georgia, serif", color: "#3d1a24" }}
        >
          Customer Reviews
        </h2>
      </motion.div>

      {/* Rating summary + breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-8 sm:items-center mb-10 p-6 rounded-3xl"
        style={{ backgroundColor: "#fff0f4", border: "1px solid #f5dde3" }}
      >
        {/* Big score */}
        <div className="flex flex-col items-center sm:items-start gap-1 shrink-0">
          <span
            className="text-7xl leading-none font-normal"
            style={{ fontFamily: "'Italiana', Georgia, serif", color: "#c4788a" }}
          >
            {overallRating}
          </span>
          <StarDisplay rating={overallRating} size={20} />
          <p className="text-sm mt-1" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
            Based on {totalReviews} reviews
          </p>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px self-stretch" style={{ backgroundColor: "#f5dde3" }} />

        {/* Bars */}
        <div className="flex-1 flex flex-col gap-2">
          {([5, 4, 3, 2, 1] as const).map((star) => (
            <RatingBar key={star} star={star} pct={ratingBreakdown[star]} />
          ))}
        </div>

        {/* Write a review button */}
        <div className="flex sm:flex-col items-center justify-center shrink-0">
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
            style={{
              border: "2px solid #c4788a",
              color: "#c4788a",
              backgroundColor: "transparent",
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            <Edit3 size={15} />
            Write a Review ✏️
          </button>
        </div>
      </motion.div>

      {/* Filter + Sort bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-3 mb-6 flex-wrap"
      >
        {/* Sort */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold shrink-0" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
            Sort:
          </span>
          {(["recent", "helpful", "highest", "lowest"] as SortKey[]).map((s) => (
            <button
              key={s}
              onClick={() => { setSort(s); setPage(1); }}
              className="text-xs px-3 py-1.5 rounded-full font-semibold transition-all"
              style={{
                backgroundColor: sort === s ? "#c4788a" : "#fff0f4",
                color: sort === s ? "#fff" : "#7a4050",
                fontFamily: "'Nunito', sans-serif",
                border: sort === s ? "none" : "1px solid #f5dde3",
              }}
            >
              {sortLabels[s]}
            </button>
          ))}
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold shrink-0" style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
            Filter:
          </span>
          {(["all", "5", "4", "3below"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setPage(1); }}
              className="text-xs px-3 py-1.5 rounded-full font-semibold transition-all"
              style={{
                backgroundColor: filter === f ? "#f9d5de" : "#fff0f4",
                color: filter === f ? "#c4788a" : "#7a4050",
                fontFamily: "'Nunito', sans-serif",
                border: filter === f ? "1.5px solid #c4788a" : "1px solid #f5dde3",
              }}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Reviews grid */}
      <AnimatePresence mode="wait">
        {visible.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center"
          >
            <p className="text-4xl mb-2">🌸</p>
            <p style={{ color: "#7a4050", fontFamily: "'Nunito', sans-serif" }}>
              No reviews found for this filter.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`${sort}-${filter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {visible.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
              >
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Load more */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center mt-8"
        >
          <button
            onClick={() => setPage((p) => p + 1)}
            className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #c4788a, #a05060)",
              color: "#fff",
              fontFamily: "'Nunito', sans-serif",
              boxShadow: "0 4px 20px rgba(196,120,138,0.3)",
            }}
          >
            Load More Reviews
            <ChevronDown size={15} />
          </button>
        </motion.div>
      )}

      {/* Write review modal */}
      <AnimatePresence>
        {modalOpen && (
          <WriteReviewModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onSubmit={addReview}
          />
        )}
      </AnimatePresence>
    </section>
  );
}