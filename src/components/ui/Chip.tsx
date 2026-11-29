import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small orange label ("About us", "Services", "Upcoming").
 *  - light: white chip — for cream backgrounds
 *  - muted: cream chip — for white backgrounds
 *  - tint:  soft orange chip — for cards
 */
type ChipProps = {
  children: ReactNode;
  variant?: "light" | "muted" | "tint";
  className?: string;
};

const variants = {
  light: "bg-surface",
  muted: "bg-background",
  tint: "bg-primary/10",
};

export function Chip({ children, variant = "light", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-chip px-2.5 py-1 text-xs font-ui leading-none text-primary",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
