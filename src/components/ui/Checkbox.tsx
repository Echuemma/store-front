"use client";

import * as RadixCheckbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps {
  id?: string;
  label?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  id,
  label,
  checked,
  onCheckedChange,
  disabled,
  className,
}: CheckboxProps) {
  const checkboxId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex items-center gap-2.5">
      <RadixCheckbox.Root
        id={checkboxId}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-200 outline-none shrink-0",
          "border-[#f0c4ce] bg-[#fff8fa]",
          "focus-visible:ring-2 focus-visible:ring-[#c4788a]/40",
          "data-[state=checked]:bg-[#c4788a] data-[state=checked]:border-[#c4788a]",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
      >
        <RadixCheckbox.Indicator>
          <Check size={12} color="#fff" strokeWidth={3} />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>

      {label && (
        <label
          htmlFor={checkboxId}
          className="cursor-pointer select-none"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.95rem",
            color: "#5a2a35",
          }}
        >
          {label}
        </label>
      )}
    </div>
  );
}