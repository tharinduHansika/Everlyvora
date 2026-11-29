import type { SiteImage } from "./types";

/**
 * PHOTO GALLERY
 * ⚠️ PLACEHOLDER IMAGES — replace with real, optimised photographs
 *    (recommended: JPG/WebP, max 2000px wide, under ~400 KB each).
 *    Always obtain consent before publishing photos of residents.
 */

export const galleryCategories = [
  "Interior",
  "Exterior",
  "Accommodation",
  "Common Areas",
  "Activities",
  "Facilities",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = SiteImage & {
  id: string;
  category: GalleryCategory;
  /** Short caption shown in the lightbox. */
  caption: string;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "Activities", caption: "Celebrating together", src: "/images/gallery/gallery-01.jpg", alt: "Residents and family celebrating a birthday", width: 1200, height: 800 },
  { id: "g2", category: "Common Areas", caption: "Afternoon conversations", src: "/images/gallery/gallery-02.jpg", alt: "Residents chatting around a table", width: 900, height: 800 },
  { id: "g3", category: "Activities", caption: "Games afternoon", src: "/images/gallery/gallery-03.jpg", alt: "Residents playing a board game", width: 900, height: 800 },
  { id: "g4", category: "Interior", caption: "A bright reading corner", src: "/images/gallery/gallery-04.jpg", alt: "Reading corner with armchair", width: 900, height: 800 },
  { id: "g5", category: "Exterior", caption: "Our gardens", src: "/images/gallery/gallery-05.jpg", alt: "Garden pathway with seating", width: 1200, height: 800 },
  { id: "g6", category: "Activities", caption: "Music and laughter", src: "/images/gallery/gallery-06.jpg", alt: "Residents enjoying a music session", width: 900, height: 800 },
  { id: "g7", category: "Accommodation", caption: "Resident bedroom", src: "/images/gallery/gallery-07.jpg", alt: "Comfortable resident bedroom", width: 900, height: 800 },
  { id: "g8", category: "Facilities", caption: "Dining room", src: "/images/gallery/gallery-08.jpg", alt: "Dining room set for lunch", width: 1200, height: 800 },
  { id: "g9", category: "Common Areas", caption: "Main lounge", src: "/images/gallery/gallery-09.jpg", alt: "Main lounge with sofas", width: 900, height: 800 },
  { id: "g10", category: "Exterior", caption: "The sanctuary entrance", src: "/images/gallery/gallery-10.jpg", alt: "Entrance to the sanctuary", width: 900, height: 800 },
  { id: "g11", category: "Facilities", caption: "Activity room", src: "/images/gallery/gallery-11.jpg", alt: "Activity room with craft tables", width: 1200, height: 800 },
  { id: "g12", category: "Accommodation", caption: "Shared room", src: "/images/gallery/gallery-12.jpg", alt: "Shared room with two beds", width: 900, height: 800 },
];
