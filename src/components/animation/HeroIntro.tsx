"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { theme } from "@/config/theme";

type HeroIntroProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Page-load entrance for hero sections.
 *  - `data-hero-media`: background image, zooms out softly
 *  - `data-hero-item`:  text/buttons, fade up in sequence
 *  - `data-hero-card`:  floating cards, rise in after the text
 */
export function HeroIntro({ children, className }: HeroIntroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: theme.animation.ease } });

        tl.from("[data-hero-media]", { scale: 1.08, duration: 1.8, ease: "power2.out", clearProps: "transform" }, 0)
          .from(
            "[data-hero-item]",
            { autoAlpha: 0, y: 32, stagger: 0.12, duration: theme.animation.duration, clearProps: "transform,opacity,visibility" },
            0.15,
          )
          .from(
            "[data-hero-card]",
            { autoAlpha: 0, y: 48, stagger: 0.15, duration: theme.animation.duration, clearProps: "transform,opacity,visibility" },
            0.5,
          );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
