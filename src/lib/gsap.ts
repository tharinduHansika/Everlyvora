"use client";

/**
 * Central GSAP setup. Import gsap / ScrollTrigger / useGSAP from here so the
 * plugins are registered exactly once.
 *
 * `useGSAP` automatically reverts animations and ScrollTriggers when a
 * component unmounts, so no manual cleanup is needed for animations created
 * inside it.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { theme } from "@/config/theme";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ duration: theme.animation.duration, ease: theme.animation.ease });
}

/** Media query used to run animations only when the user allows motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
