import { cn } from "@/lib/utils";

/**
 * Decorative SVG doodles from the reference designs.
 * All are aria-hidden and use `currentColor` (orange by default).
 */

type DecorationProps = { className?: string };

/** Three short strokes ("sparkle") shown beside centred section headings. */
export function Sparkle({ className }: DecorationProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      fill="none"
      className={cn("pointer-events-none text-primary", className)}
    >
      <path d="M8 4 L18 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M27 6 L25.5 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M3 30 C9 33 14 33 19 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Loose hand-drawn zig-zag that overlaps image corners. */
export function Squiggle({ className }: DecorationProps) {
  return (
    <svg aria-hidden viewBox="0 0 100 200" fill="none" className={cn("pointer-events-none text-primary", className)}>
      <path
        d="M6 150 C14 110 18 60 22 20 C30 60 34 110 42 140 C48 100 52 70 58 50 C66 100 74 150 86 196"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small curl + strokes doodle used next to the lower corner of images. */
export function Curl({ className }: DecorationProps) {
  return (
    <svg aria-hidden viewBox="0 0 120 80" fill="none" className={cn("pointer-events-none text-primary", className)}>
      <path
        d="M4 16 C14 2 30 6 26 18 C22 30 8 22 18 12 C30 2 44 10 52 26 L60 44"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M68 40 L80 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M74 46 L94 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M66 62 C80 66 92 66 108 64" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Large orange arc that sweeps behind card grids (testimonials, services, team).
 * Position it with absolute classes from the parent section.
 */
export function Arc({ className, faint = false }: DecorationProps & { faint?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 700"
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute", faint ? "text-accent" : "text-primary", className)}
    >
      <path
        d="M-40 640 C 260 720, 520 600, 760 380 S 1180 40, 1480 20"
        stroke="currentColor"
        strokeWidth={faint ? 2 : 7}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Soft concentric curves in the background of the home services section. */
export function FaintCurves({ className }: DecorationProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 1600"
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute text-accent", className)}
    >
      <path d="M-100 320 C 300 120, 700 160, 1540 700" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M-100 820 C 400 1100, 900 1000, 1540 380" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M-100 1500 C 300 1200, 900 1150, 1540 1400" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
