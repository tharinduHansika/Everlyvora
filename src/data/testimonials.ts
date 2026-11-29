import type { SiteImage } from "./types";

/**
 * TESTIMONIALS
 * ⚠️ Add ONLY genuine, verified testimonials, with written permission from the
 *    person quoted. Testimonial sections are hidden automatically while this
 *    list is empty.
 *
 * Example entry:
 * {
 *   quote: "…their exact words…",
 *   name: "Linda T.",
 *   relation: "Daughter of Resident",
 *   image: { src: "/images/testimonials/linda.jpg", alt: "Portrait of Linda", width: 600, height: 400 },
 * },
 */

export type Testimonial = {
  quote: string;
  name: string;
  relation: string;
  /** Optional portrait shown under the quote. */
  image?: SiteImage;
};

export const testimonials: Testimonial[] = [];
