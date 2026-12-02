"use client";

import * as RadixSwitch from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

interface SwitchProps {
  id?: string;
  label?: string;
  description?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
  className,
}: SwitchProps) {
  const switchId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <RadixSwitch.Root
        id={switchId}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent",
          "transition-all duration-200 outline-none cursor-pointer",
          "focus-visible:ring-2 focus-visible:ring-[#c4788a]/40 focus-visible:ring-offset-2",
          "data-[state=unchecked]:bg-[#f0c4ce]",
          "data-[state=checked]:bg-[#c4788a]",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        <RadixSwitch.Thumb
          className={cn(
            "block h-4 w-4 rounded-full bg-white shadow-sm",
            "transition-transform duration-200",
            "data-[state=unchecked]:translate-x-0.5",
            "data-[state=checked]:translate-x-5"
          )}
        />
      </RadixSwitch.Root>

      {(label || description) && (
        <label htmlFor={switchId} className="flex flex-col cursor-pointer">
          {label && (
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.95rem",
                color: "#2d1a20",
              }}
            >
              {label}
            </span>
          )}
          {description && (
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.72rem",
                color: "#a06070",
              }}
            >
              {description}
            </span>
          )}
        </label>
      )}
    </div>
  );
}