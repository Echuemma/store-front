import { cn } from "@/lib/utils";

type BadgeVariant = "new" | "bestseller" | "sale" | "lowStock" | "soldOut";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<
  BadgeVariant,
  { bg: string; text: string; border?: string }
> = {
  new: {
    bg: "#c4788a",
    text: "#fff",
  },
  bestseller: {
    bg: "#ead5f0",
    text: "#5a2a35",
  },
  sale: {
    bg: "#5a2a35",
    text: "#fff",
  },
  lowStock: {
    bg: "#fde8d0",
    text: "#5a3a1a",
    border: "#f5c9a0",
  },
  soldOut: {
    bg: "#c0a0b0",
    text: "#fff",
  },
};

export function Badge({
  variant = "new",
  children,
  className,
}: BadgeProps) {
  const v = variants[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 font-bold tracking-widest",
        className
      )}
      style={{
        backgroundColor: v.bg,
        color: v.text,
        border: v.border ? `1px solid ${v.border}` : undefined,
        fontFamily: "'Nunito', sans-serif",
        fontSize: "0.6rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        lineHeight: 1,
        height: 20,
      }}
    >
      {children}
    </span>
  );
}