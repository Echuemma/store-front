import { cn } from "@/lib/utils";

interface PetalDividerProps {
  ornament?: boolean;
  className?: string;
}

export function PetalDivider({
  ornament = true,
  className,
}: PetalDividerProps) {
  if (!ornament) {
    return (
      <hr
        className={cn("border-none h-px", className)}
        style={{ backgroundColor: "#f0c4ce" }}
      />
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-1 h-px" style={{ backgroundColor: "#f0c4ce" }} />
      <span
        style={{ fontSize: "0.9rem", lineHeight: 1, userSelect: "none" }}
        aria-hidden
      >
        🌸
      </span>
      <div className="flex-1 h-px" style={{ backgroundColor: "#f0c4ce" }} />
    </div>
  );
}