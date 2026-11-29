"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { theme } from "@/config/theme";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  children: ReactNode;
  /** Classes for the clipping wrapper (set size / radius here). */
  className?: string;
  /** Direction the image is uncovered from. */
  from?: "bottom" | "left" | "right";
};

const clipStart = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Uncovers an image with a clip-path wipe while it gently zooms out.
 * Put a Next.js <Image fill /> (or any element) inside.
 */
export function ImageReveal({ children, className, from = "bottom" }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = ref.current;
      if (!wrapper) return;
      const inner = wrapper.firstElementChild;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrapper, start: theme.animation.revealStart, once: true },
        });
        tl.fromTo(
          wrapper,
          { clipPath: clipStart[from] },
          { clipPath: "inset(0% 0% 0% 0%)", duration: theme.animation.duration * 1.3, ease: "power3.inOut", clearProps: "clipPath" },
        );
        if (inner) {
          tl.from(inner, { scale: 1.15, duration: theme.animation.duration * 1.6, ease: "power2.out", clearProps: "transform" }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}
