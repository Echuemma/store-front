"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  value: string;
  trigger: React.ReactNode;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  className?: string;
}

export function Accordion({
  items,
  type = "single",
  defaultValue,
  className,
}: AccordionProps) {
  return (
    <RadixAccordion.Root
      type={type as any}
      defaultValue={defaultValue as any}
      collapsible={type === "single" ? true : undefined}
      className={cn("flex flex-col divide-y", className)}
      style={{ borderColor: "#f0c4ce" }}
    >
      {items.map((item) => (
        <RadixAccordion.Item
          key={item.value}
          value={item.value}
          className="group outline-none"
          style={{ borderColor: "#f0c4ce" }}
        >
          <RadixAccordion.Trigger
            className={cn(
              "flex w-full items-center justify-between py-4 text-left outline-none",
              "transition-colors duration-200",
              "hover:text-[#c4788a]",
              "data-[state=open]:text-[#c4788a]"
            )}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1rem",
              color: "#2d1a20",
            }}
          >
            <span>{item.trigger}</span>
            <ChevronDown
              size={17}
              className="shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.87,0,0.13,1)] group-data-[state=open]:rotate-180"
              style={{ color: "#c4788a" }}
            />
          </RadixAccordion.Trigger>

          <RadixAccordion.Content
            className={cn(
              "overflow-hidden",
              "data-[state=open]:animate-accordion-down",
              "data-[state=closed]:animate-accordion-up"
            )}
          >
            <div
              className="pb-4"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.95rem",
                color: "#8a5a68",
                lineHeight: 1.7,
              }}
            >
              {item.content}
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}