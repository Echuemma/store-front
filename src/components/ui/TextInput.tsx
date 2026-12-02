import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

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

        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200",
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
          }}
          {...props}
        />

        {error && (
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.72rem",
              color: "#c0392b",
            }}
          >
            {error}
          </p>
        )}
        {hint && !error && (
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.72rem",
              color: "#a06070",
            }}
          >
            {hint}
          </p>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";