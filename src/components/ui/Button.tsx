"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "soft" | "icon";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c4788a] disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#c4788a] to-[#d4849a] text-white shadow-md hover:shadow-[0_6px_24px_rgba(196,120,138,0.45)] hover:scale-[1.03] active:scale-[0.98]",
  outline:
    "border-2 border-[#f0c4ce] text-[#c4788a] bg-transparent hover:bg-[#fff0f3] hover:border-[#c4788a] hover:shadow-[0_4px_16px_rgba(196,120,138,0.2)] active:scale-[0.98]",
  ghost:
    "bg-transparent text-[#c4788a] underline-offset-4 hover:underline hover:text-[#a05070] active:scale-[0.98]",
  soft: "bg-[#fce8ed] text-[#5a2a35] hover:bg-[#f9d5de] hover:shadow-[0_4px_16px_rgba(196,120,138,0.2)] active:scale-[0.98]",
  icon: "bg-transparent text-[#8a4a5a] hover:bg-[#fce8ed] hover:text-[#c4788a] active:scale-[0.95]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "text-xs px-4 py-2 h-8",
  md: "text-sm px-6 py-2.5 h-10",
  lg: "text-base px-8 py-3 h-12",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClass =
      variant === "icon" ? iconSizes[size] : sizes[size];

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          base,
          variants[variant],
          sizeClass,
          variant !== "ghost" && variant !== "icon"
            ? "font-nunito"
            : "",
          className
        )}
        style={{ fontFamily: "'Nunito', sans-serif" }}
        {...props}
      >
        {loading ? (
          <>
            <span
              className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
              aria-hidden
            />
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";