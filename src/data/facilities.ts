import type { SiteImage } from "./types";

/**
 * FACILITIES & LIVING ENVIRONMENT
 * ⚠️ PLACEHOLDER CONTENT — confirm each facility (and replace the images
 *    with real photographs of the sanctuary) before launch.
 */

export type Facility = {
  slug: string;
  title: string;
  description: string;
  image: SiteImage;
};

export const facilities: Facility[] = [
  {
    slug: "bedrooms",
    title: "Comfortable Bedrooms",
    description:
      "Bright, peaceful rooms that residents can make their own with personal photographs and keepsakes.",
    image: { src: "/images/facilities/bedrooms.jpg", alt: "Bright, comfortable resident bedroom", width: 900, height: 700 },
  },
  {
    slug: "dining",
    title: "Dining Room",
    description:
      "A welcoming dining space where residents share freshly prepared meals, conversation and good company.",
    image: { src: "/images/facilities/dining.jpg", alt: "Welcoming dining room with tables set for residents", width: 900, height: 700 },
  },
  {
    slug: "common-areas",
    title: "Common Living Areas",
    description:
      "Relaxing lounges for reading, conversation, television and spending time with friends and visiting family.",
    image: { src: "/images/facilities/common-areas.jpg", alt: "Relaxing lounge with sofas and natural light", width: 900, height: 700 },
  },
  {
    slug: "gardens",
    title: "Outdoor Gardens",
    description:
      "Peaceful outdoor spaces with seating and shade, perfect for fresh air, gentle walks and quiet moments.",
    image: { src: "/images/facilities/gardens.jpg", alt: "Peaceful garden with seating and greenery", width: 900, height: 700 },
  },
  {
    slug: "recreation",
    title: "Recreational Spaces",
    description:
      "Dedicated spaces for activities, hobbies, music and celebrations that bring residents together.",
    image: { src: "/images/facilities/recreation.jpg", alt: "Activity room set up for a group session", width: 900, height: 700 },
  },
  {
    slug: "safety",
    title: "Safety & Accessibility",
    description:
      "Thoughtfully designed spaces that help residents move around safely, comfortably and with confidence.",
    image: { src: "/images/facilities/safety.jpg", alt: "Accessible hallway with handrails and good lighting", width: 900, height: 700 },
  },
];
