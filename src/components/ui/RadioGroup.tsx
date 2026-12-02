"use client";

import * as RadixRadioGroup from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onValueChange,
  label,
  orientation = "vertical",
  className,
}: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "#5a2a35",
            letterSpacing: "0.03em",
          }}
        >
          {label}
        </p>
      )}

      <RadixRadioGroup.Root
        value={value}
        onValueChange={onValueChange}
        orientation={orientation}
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
          className
        )}
      >
        {options.map((opt) => (
          <div key={opt.value} className="flex items-start gap-2.5">
            <RadixRadioGroup.Item
              value={opt.value}
              disabled={opt.disabled}
              id={`radio-${opt.value}`}
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 outline-none transition-all duration-200 mt-0.5",
                "border-[#f0c4ce] bg-[#fff8fa]",
                "focus-visible:ring-2 focus-visible:ring-[#c4788a]/40",
                "data-[state=checked]:border-[#c4788a]",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              <RadixRadioGroup.Indicator
                className="flex h-2.5 w-2.5 items-center justify-center rounded-full"
                style={{ backgroundColor: "#c4788a" }}
              />
            </RadixRadioGroup.Item>

            <label
              htmlFor={`radio-${opt.value}`}
              className="flex flex-col cursor-pointer"
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "0.95rem",
                  color: "#2d1a20",
                }}
              >
                {opt.label}
              </span>
              {opt.description && (
                <span
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "0.72rem",
                    color: "#a06070",
                  }}
                >
                  {opt.description}
                </span>
              )}
            </label>
          </div>
        ))}
      </RadixRadioGroup.Root>
    </div>
  );
}