"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  value: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultValue?: string;
  variant?: "underline" | "pill";
  className?: string;
}

export function Tabs({
  tabs,
  defaultValue,
  variant = "underline",
  className,
}: TabsProps) {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.value);

  return (
    <RadixTabs.Root
      value={active}
      onValueChange={setActive}
      className={cn("flex flex-col", className)}
    >
      {/* ── Underline variant ── */}
      {variant === "underline" && (
        <RadixTabs.List
          className="flex items-center gap-0 border-b"
          style={{ borderColor: "#f0c4ce" }}
        >
          {tabs.map((tab) => (
            <RadixTabs.Trigger
              key={tab.value}
              value={tab.value}
              className={cn(
                "relative px-5 py-3 outline-none transition-colors duration-200",
                "data-[state=inactive]:text-[#a06070] data-[state=active]:text-[#5a2a35]"
              )}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1rem",
                fontWeight: active === tab.value ? 600 : 400,
                letterSpacing: "0.02em",
              }}
            >
              {tab.label}

              {/* Animated underline */}
              {active === tab.value && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ backgroundColor: "#c4788a" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
      )}

      {/* ── Pill variant ── */}
      {variant === "pill" && (
        <RadixTabs.List
          className="flex items-center gap-1 p-1 rounded-full self-start"
          style={{ backgroundColor: "#fce8ed" }}
        >
          {tabs.map((tab) => (
            <RadixTabs.Trigger
              key={tab.value}
              value={tab.value}
              className="relative px-5 py-2 rounded-full outline-none z-10 transition-colors duration-200"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: active === tab.value ? "#fff" : "#a06070",
                letterSpacing: "0.03em",
              }}
            >
              {/* Background pill */}
              {active === tab.value && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ backgroundColor: "#c4788a" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {tab.label}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
      )}

      {/* Tab content */}
      {tabs.map((tab) => (
        <RadixTabs.Content
          key={tab.value}
          value={tab.value}
          className="outline-none mt-5 data-[state=inactive]:hidden"
        >
          {tab.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}