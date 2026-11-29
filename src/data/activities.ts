import type { SiteImage } from "./types";

/**
 * CARE & WELLBEING ACTIVITIES
 * ⚠️ PLACEHOLDER CONTENT — confirm which activities actually run, and how
 *    often, before launch. Add `date` (YYYY-MM-DD) only for real, scheduled events.
 */

export type Activity = {
  slug: string;
  title: string;
  description: string;
  /** Short label shown in the first chip, e.g. "Weekly", "Social". */
  tag: string;
  /** Optional real event date (YYYY-MM-DD) — shown as a second chip. */
  date?: string;
  image: SiteImage;
};

export const activities: Activity[] = [
  {
    slug: "music-afternoons",
    title: "Music Afternoons",
    tag: "Social",
    description: "Relaxed afternoons of familiar songs, sing-alongs and music that bring back happy memories.",
    image: { src: "/images/activities/music-afternoons.jpg", alt: "Seniors smiling and singing together", width: 800, height: 900 },
  },
  {
    slug: "garden-picnics",
    title: "Garden Picnics",
    tag: "Family",
    description: "Outdoor gatherings with shared food, fresh air and time with family and friends.",
    image: { src: "/images/activities/garden-picnics.jpg", alt: "Two seniors enjoying a picnic outdoors", width: 800, height: 900 },
  },
  {
    slug: "arts-and-crafts",
    title: "Arts & Crafts",
    tag: "Creative",
    description: "Creative sessions where residents can explore painting, crafts and other hobbies in a supportive setting.",
    image: { src: "/images/activities/arts-and-crafts.jpg", alt: "Senior woman painting at an easel", width: 800, height: 900 },
  },
  {
    slug: "gentle-movement",
    title: "Gentle Movement",
    tag: "Wellness",
    description: "Light stretching and gentle movement sessions that help residents feel energised and relaxed.",
    image: { src: "/images/activities/gentle-movement.jpg", alt: "Two seniors stretching together", width: 800, height: 900 },
  },
  {
    slug: "outdoor-walks",
    title: "Outdoor Walks",
    tag: "Wellness",
    description: "Accompanied walks around the gardens to enjoy nature, sunshine and conversation.",
    image: { src: "/images/activities/outdoor-walks.jpg", alt: "Seniors walking in a sunny garden", width: 800, height: 900 },
  },
  {
    slug: "celebrations",
    title: "Celebrations & Festivals",
    tag: "Community",
    description: "Birthdays, festivals and special occasions celebrated together as one caring community.",
    image: { src: "/images/activities/celebrations.jpg", alt: "Residents celebrating a special occasion", width: 800, height: 900 },
  },
];
