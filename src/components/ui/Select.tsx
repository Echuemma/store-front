"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function Select({
  options,
  value,
  onValueChange,
  placeholder = "Select an option",
  label,
  error,
  disabled,
  className,
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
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

      <RadixSelect.Root
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <RadixSelect.Trigger
          className={cn(
            "inline-flex items-center justify-between w-full rounded-xl px-4 py-2.5 outline-none transition-all duration-200",
            "border border-[#f0c4ce] bg-[#fff8fa]",
            "focus:border-[#c4788a] focus:ring-2 focus:ring-[#c4788a]/20",
            "data-[placeholder]:text-[#c4a0ae]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-red-300 bg-red-50",
            className
          )}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1rem",
            color: "#2d1a20",
          }}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon>
            <ChevronDown size={16} style={{ color: "#c4788a" }} />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content
            className="z-50 overflow-hidden rounded-2xl shadow-xl"
            style={{
              backgroundColor: "#fff8fa",
              border: "1px solid #f0c4ce",
              boxShadow: "0 12px 40px rgba(180,80,100,0.15)",
            }}
            position="popper"
            sideOffset={6}
          >
            <RadixSelect.ScrollUpButton className="flex items-center justify-center py-1">
              <ChevronUp size={14} style={{ color: "#c4788a" }} />
            </RadixSelect.ScrollUpButton>

            <RadixSelect.Viewport className="p-2">
              {options.map((opt) => (
                <RadixSelect.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className={cn(
                    "relative flex items-center gap-2 rounded-xl px-4 py-2.5 outline-none cursor-pointer transition-colors",
                    "data-[highlighted]:bg-[#fce8ed] data-[highlighted]:text-[#5a2a35]",
                    "data-[disabled]:opacity-40 data-[disabled]:cursor-not-allowed"
                  )}
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "0.95rem",
                    color: "#2d1a20",
                  }}
                >
                  <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                  <RadixSelect.ItemIndicator className="ml-auto">
                    <Check size={14} style={{ color: "#c4788a" }} />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>

            <RadixSelect.ScrollDownButton className="flex items-center justify-center py-1">
              <ChevronDown size={14} style={{ color: "#c4788a" }} />
            </RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>

      {error && (
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: "0.72rem", color: "#c0392b" }}>
          {error}
        </p>
      )}
    </div>
  );
}