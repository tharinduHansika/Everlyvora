"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { theme } from "@/config/theme";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /**
   * When true, every descendant with a `data-reveal` attribute animates in
   * one after another. When false, the whole block animates as one.
   */
  stagger?: boolean;
  delay?: number;
  /** Distance in px elements travel upwards while fading in. */
  y?: number;
  id?: string;
};

/**
 * Scroll-triggered fade-up reveal.
 * Respects `prefers-reduced-motion` (content simply appears).
 */
export function Reveal({ children, className, stagger = false, delay = 0, y = theme.animation.revealDistance, id }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = ref.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = stagger ? gsap.utils.toArray<HTMLElement>("[data-reveal]", container) : [container];
        if (!items.length) return;

        gsap.from(items, {
          autoAlpha: 0,
          y,
          delay,
          stagger: stagger ? theme.animation.stagger : 0,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: container, start: theme.animation.revealStart, once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} id={id}>
      {children}
    </div>
  );
}
