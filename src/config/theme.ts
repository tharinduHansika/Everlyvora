/**
 * ──────────────────────────────────────────────────────────────────────────
 *  EVERLYVORA — CENTRAL THEME CONFIGURATION
 * ──────────────────────────────────────────────────────────────────────────
 *  Every website-wide visual value lives here. Values are extracted from the
 *  supplied UI reference designs (see /design-references).
 *
 *  How it works:
 *   1. This object is converted to CSS variables (`--ev-*`) in
 *      `src/lib/theme-css.ts` and injected into <head> by the root layout.
 *   2. `src/app/globals.css` maps those variables to Tailwind utilities
 *      (e.g. `bg-primary`, `text-heading`, `text-h2`, `rounded-card`).
 *
 *  ➜ To change a colour, size or spacing across the whole site, change ONE
 *    value below. Do not hardcode these values inside components.
 *
 *  Fonts: the font *files* are loaded in `src/config/fonts.ts` (Next.js needs
 *  them declared there). This file decides which loaded font is used where.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const theme = {
  colors: {
    /** Brand orange — buttons, chips, links, decorative arcs. */
    primary: "#127139",
    /** Darker orange for hover / pressed states. */
    primaryHover: "#194923",
    /** Deep brown — headings, footer background, dark UI. */
    secondary: "#B37E32",
    /** Soft warm tone for faint decorative lines and subtle fills. */
    accent: "#EFE3D8",

    /** Page background (warm cream). */
    background: "#F4F1EB",
    /** Main card / panel surface. */
    surface: "#FFFFFF",
    /** Muted card surface (testimonials, FAQ items, form panel). */
    surfaceMuted: "#F8F7F6",
    /** Footer background. */
    footer: "#0C2210",

    /** Heading text. */
    heading: "#260A00",
    /** Paragraph / body text. */
    body: "#5A5449",
    /** Placeholder & low-emphasis text. */
    subtle: "#9E9689",
    /** Text on dark or image backgrounds. */
    onDark: "#FFFFFF",
    /** Borders and dividers on light backgrounds. */
    line: "#0C2210",
    /** Dividers on the dark footer. */
    lineDark: "#75BF44",
  },

  fonts: {
    /** Inter is used for headings and body text in the reference designs. */
    heading: "var(--font-loaded-inter), ui-sans-serif, system-ui, sans-serif",
    body: "var(--font-loaded-inter), ui-sans-serif, system-ui, sans-serif",
    /** Handwritten signature in the footer. */
    signature: "var(--font-loaded-signature), cursive",
  },

  fontWeights: {
    heading: 500,
    body: 400,
    ui: 500, // buttons, nav, chips, labels
  },

  /**
   * Fluid type scale: clamp(min, preferred, max).
   * Mobile (≈375px) uses the min, desktop (≈1280px+) the max.
   */
  fontSizes: {
    display: "clamp(2.5rem, 1.55rem + 3.4vw, 3.75rem)", // 40 → 60px  hero / page H1
    h2: "clamp(1.875rem, 1.45rem + 1.5vw, 2.5rem)", // 30 → 40px  section headings
    h3: "clamp(1.5rem, 1.25rem + 0.9vw, 1.875rem)", // 24 → 30px  feature headings
    title: "clamp(1.25rem, 1.15rem + 0.35vw, 1.375rem)", // 20 → 22px  card titles
    quote: "clamp(1.125rem, 1rem + 0.45vw, 1.375rem)", // 18 → 22px  statements / quotes
    contact: "clamp(1.375rem, 1.05rem + 1.1vw, 1.875rem)", // 22 → 30px  footer contact lines
    lead: "clamp(1rem, 0.95rem + 0.2vw, 1.125rem)", // 16 → 18px  intro paragraphs
    body: "1rem", // 16px
    small: "0.9375rem", // 15px  card text, nav
    xs: "0.875rem", // 14px  chips, labels, buttons
  },

  lineHeights: {
    heading: "1.12",
    body: "1.6",
  },

  letterSpacing: {
    heading: "-0.02em",
    body: "0",
  },

  layout: {
    /** Maximum content width (excluding side padding). */
    containerMax: "1220px",
    /** Horizontal page padding: mobile / tablet / desktop. */
    gutterMobile: "1rem",
    gutterTablet: "1.25rem",
    gutterDesktop: "1.875rem",
    /** Vertical section spacing: mobile / desktop. */
    sectionYMobile: "4.5rem",
    sectionYDesktop: "7.5rem",
    /** Header height (used to offset content under the fixed header). */
    headerHeight: "5.75rem",
  },

  radii: {
    chip: "999px",
    button: "999px",
    input: "0.625rem", // 10px
    card: "0.75rem", // 12px
    image: "1rem", // 16px
    panel: "1.25rem", // 20px
  },

  shadows: {
    card: "0 1px 2px rgba(38, 10, 0, 0.04)",
    raised: "0 18px 40px -24px rgba(38, 10, 0, 0.35)",
    focus: "0 0 0 3px rgba(255, 92, 0, 0.35)",
  },

  /** GSAP animation defaults — used by every animation component. */
  animation: {
    duration: 0.9, // seconds
    durationFast: 0.35,
    ease: "power3.out",
    stagger: 0.1,
    revealDistance: 40, // px elements travel while fading in
    revealStart: "top 85%", // ScrollTrigger start position
    parallaxAmount: 12, // % an image moves in parallax sections
    marqueeSeconds: 40, // time for one marquee loop
    valuesAutoplayMs: 6000, // time per slide in the "Our values" tabs
  },
} as const;

export type Theme = typeof theme;
