/**
 * Website navigation. Edit labels / order here — the header, mobile menu,
 * footer and sitemap all read from this file.
 */

export type NavItem = {
  label: string;
  href: string;
};

/** Main header navigation (desktop + mobile menu). */
export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Facilities", href: "/facilities" },
  { label: "Care & Wellbeing", href: "/care-wellbeing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

/** Primary call-to-action shown in the header. */
export const headerCta: NavItem = { label: "Contact us", href: "/contact" };

/** Footer link row. */
export const footerNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Facilities", href: "/facilities" },
  { label: "Care & Wellbeing", href: "/care-wellbeing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** Legal links in the footer bottom bar. */
export const legalNavigation: NavItem[] = [{ label: "Privacy Policy", href: "/privacy-policy" }];

/** Static routes used by the XML sitemap (blog posts are added automatically). */
export const sitemapRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/facilities", priority: 0.8, changeFrequency: "monthly" },
  { path: "/care-wellbeing", priority: 0.7, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
];
