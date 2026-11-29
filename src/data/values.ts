import type { SiteImage } from "./types";

/**
 * CORE VALUES — used in the "Our values guide everything we do" tabs and
 * the "Our principles" pills.
 * ⚠️ Review the wording with the business.
 */

export type CoreValue = {
  title: string;
  statement: string;
  description: string;
  image: SiteImage;
};

export const coreValues: CoreValue[] = [
  {
    title: "Compassion",
    statement: "We believe in offering care with empathy, understanding and kindness, treating every senior as a valued individual.",
    description: "Every interaction is guided by warmth, patience and genuine care.",
    image: { src: "/images/values/compassion.jpg", alt: "Smiling senior woman portrait", width: 600, height: 720 },
  },
  {
    title: "Respect",
    statement: "We honour each resident's life story, choices and privacy, and we listen to what matters to them.",
    description: "Residents are partners in their own care and daily routines.",
    image: { src: "/images/values/respect.jpg", alt: "Senior man portrait in natural light", width: 600, height: 720 },
  },
  {
    title: "Integrity",
    statement: "We are open and honest with residents and families, and we always do what we say we will do.",
    description: "Clear communication builds the trust families rely on.",
    image: { src: "/images/values/integrity.jpg", alt: "Senior woman with a calm expression", width: 600, height: 720 },
  },
  {
    title: "Excellence",
    statement: "We continually look for ways to improve the comfort, safety and happiness of everyone in our care.",
    description: "High standards in every detail, every day.",
    image: { src: "/images/values/excellence.jpg", alt: "Senior man smiling warmly", width: 600, height: 720 },
  },
  {
    title: "Community",
    statement: "We nurture friendships and family connections so every resident feels they belong.",
    description: "A sanctuary is a place where people feel at home together.",
    image: { src: "/images/values/community.jpg", alt: "Group of seniors laughing together", width: 600, height: 720 },
  },
];
