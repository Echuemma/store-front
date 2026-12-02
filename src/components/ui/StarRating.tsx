"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// ─── Star SVG ──────────────────────────────────────────
type FillType = "full" | "half" | "empty";

function Star({
  fill,
  size = 16,
}: {
  fill: FillType;
  size?: number;
}) {
  const id = `half-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {fill === "half" && (
        <defs>
          <linearGradient id={id}>
            <stop offset="50%" stopColor="#c4788a" />
            <stop offset="50%" stopColor="#f0c4ce" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
        fill={
          fill === "full"
            ? "#c4788a"
            : fill === "half"
            ? `url(#${id})`
            : "#f0c4ce"
        }
        stroke={fill === "empty" ? "#f0c4ce" : "none"}
        strokeWidth={fill === "empty" ? 1 : 0}
      />
    </svg>
  );
}

// ─── Display (read-only) ───────────────────────────────
interface StarRatingProps {
  rating: number;
  count?: number;
  size?: number;
  showCount?: boolean;
  className?: string;
}

export function StarRating({
  rating,
  count,
  size = 16,
  showCount = true,
  className,
}: StarRatingProps) {
  const stars: FillType[] = Array.from({ length: 5 }, (_, i) => {
    if (rating >= i + 1) return "full";
    if (rating >= i + 0.5) return "half";
    return "empty";
  });

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {stars.map((fill, i) => (
          <Star key={i} fill={fill} size={size} />
        ))}
      </div>

      {showCount && (
        <div className="flex items-center gap-1">
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "#5a2a35",
            }}
          >
            {rating.toFixed(1)}
          </span>
          {count !== undefined && (
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.75rem",
                color: "#a06070",
              }}
            >
              ({count.toLocaleString()})
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Interactive (for reviews) ────────────────────────
interface StarRatingInputProps {
  value: number;
  onChange: (value: number) => void;
  size?: number;
  className?: string;
}

export function StarRatingInput({
  value,
  onChange,
  size = 24,
  className,
}: StarRatingInputProps) {
  const [hovered, setHovered] = useState(0);

  const display = hovered || value;

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      onMouseLeave={() => setHovered(0)}
      role="radiogroup"
      aria-label="Star rating"
    >
      {Array.from({ length: 5 }, (_, i) => {
        const starVal = i + 1;
        const fill: FillType = display >= starVal ? "full" : "empty";

        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={value === starVal}
            aria-label={`${starVal} star${starVal !== 1 ? "s" : ""}`}
            className="transition-transform duration-100 hover:scale-110 outline-none focus-visible:scale-110"
            onMouseEnter={() => setHovered(starVal)}
            onClick={() => onChange(starVal)}
          >
            <Star fill={fill} size={size} />
          </button>
        );
      })}

      {value > 0 && (
        <span
          className="ml-1.5"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.8rem",
            color: "#c4788a",
            fontWeight: 600,
          }}
        >
          {["", "Poor", "Fair", "Good", "Great", "Excellent"][value]}
        </span>
      )}
    </div>
  );
}