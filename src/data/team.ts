import type { SiteImage } from "./types";

/**
 * TEAM MEMBERS
 * ⚠️ Add team members only with their approval. Do not list qualifications
 *    that are not verified. The "Our team" section is hidden while empty.
 *
 * Example entry:
 * {
 *   name: "Full Name",
 *   role: "Sanctuary Manager",
 *   image: { src: "/images/team/full-name.jpg", alt: "Portrait of Full Name", width: 600, height: 660 },
 *   linkedin: "https://www.linkedin.com/in/…",
 * },
 */

export type TeamMember = {
  name: string;
  role: string;
  image: SiteImage;
  linkedin?: string;
};

export const teamMembers: TeamMember[] = [];
