/** Shared content types used by the data files. */

export type SiteImage = {
  /** Path inside /public, e.g. "/images/home/hero.jpg" */
  src: string;
  /** Describe what is in the photo — important for accessibility and SEO. */
  alt: string;
  width: number;
  height: number;
};

/** Icon keys available to data files (mapped to Lucide icons in components/ui/Icon.tsx). */
export type IconName =
  | "home"
  | "handHeart"
  | "smile"
  | "sun"
  | "sparkles"
  | "users"
  | "bed"
  | "utensils"
  | "sofa"
  | "trees"
  | "palette"
  | "shield"
  | "heart"
  | "music"
  | "leaf"
  | "calendar";
