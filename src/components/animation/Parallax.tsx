"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { theme } from "@/config/theme";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  /** Classes for the outer (clipping) element — give it a position and size, e.g. "absolute inset-0". */
  className?: string;
  /** Movement in percent of the element's height. */
  amount?: number;
};

/**
 * Subtle scroll parallax for background images.
 * The inner layer is slightly taller than the frame and moves while scrolling.
 */
export function Parallax({ children, className, amount = theme.animation.parallaxAmount }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = ref.current;
      const layer = frame?.querySelector<HTMLElement>("[data-parallax-layer]");
      if (!frame || !layer) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          layer,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("overflow-hidden", className ?? "relative")}>
      {/* Extra height prevents gaps at the edges while the layer moves */}
      <div data-parallax-layer className="absolute inset-x-0" style={{ top: `-${amount}%`, bottom: `-${amount}%` }}>
        {children}
      </div>
    </div>
  );
}
