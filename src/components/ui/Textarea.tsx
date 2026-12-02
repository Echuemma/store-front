"use client";

import { forwardRef, TextareaHTMLAttributes, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  autoGrow?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { label, error, hint, autoGrow = true, className, id, onChange, ...props },
    ref
  ) => {
    const innerRef = useRef<HTMLTextAreaElement>(null);
    const resolvedRef = (ref as React.RefObject<HTMLTextAreaElement>) ?? innerRef;
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    const grow = () => {
      const el = resolvedRef.current;
      if (!el || !autoGrow) return;
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    };

    useEffect(() => {
      grow();
    }, []);

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "#5a2a35",
              letterSpacing: "0.03em",
            }}
          >
            {label}
          </label>
        )}

        <textarea
          ref={resolvedRef}
          id={inputId}
          rows={3}
          onChange={(e) => {
            grow();
            onChange?.(e);
          }}
          className={cn(
            "w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200 resize-none overflow-hidden",
            "placeholder:text-[#c4a0ae]",
            error
              ? "border-2 border-red-300 bg-red-50"
              : "border border-[#f0c4ce] bg-[#fff8fa] focus:border-[#c4788a] focus:ring-2 focus:ring-[#c4788a]/20",
            className
          )}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1rem",
            color: "#2d1a20",
            minHeight: 90,
          }}
          {...props}
        />

        {error && (
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.72rem", color: "#c0392b" }}>
            {error}
          </p>
        )}
        {hint && !error && (
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.72rem", color: "#a06070" }}>
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";