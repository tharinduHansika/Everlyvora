/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SITE-WIDE BUSINESS INFORMATION
 * ──────────────────────────────────────────────────────────────────────────
 *  ⚠️  Everything marked `TODO: VERIFY` is a PLACEHOLDER.
 *      Replace it with confirmed business information before launch.
 *      Do not publish invented addresses, phone numbers, certifications,
 *      or medical claims.
 *
 *  When ALL contact details below are real, set `businessDetailsVerified`
 *  to `true`. Until then, address/phone/geo are kept OUT of the Schema.org
 *  structured data so search engines never index placeholder details.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Everlyvora Elder Care Sanctuary",
  shortName: "Everlyvora",
  tagline: "Elder Care Sanctuary",
  description:
    "Everlyvora Elder Care Sanctuary offers a warm, safe and caring home for seniors, with personalised support that helps every resident live with dignity, comfort and independence.",

  /** Live URL. Overridden by NEXT_PUBLIC_SITE_URL when set. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.everlyvora.com",
  locale: "en",
  ogLocale: "en_US", // TODO: VERIFY — e.g. "en_LK" / "en_GB" for your market

  /** Flip to `true` once every contact detail below is confirmed. */
  businessDetailsVerified: false,

  /**
   * Schema.org business type. "LocalBusiness" is the safe default.
   * Use a more specific type (e.g. "NursingHome") ONLY if the sanctuary
   * is licensed for it.
   */
  schemaType: "LocalBusiness",

  contact: {
    phoneDisplay: "+94 12 345 6789", // TODO: VERIFY
    phoneHref: "+94 12 345 6789", // TODO: VERIFY — international format, no spaces
    secondaryPhoneDisplay: "", // optional second number
    secondaryPhoneHref: "",
    whatsappNumber: "+94 12 345 6789", // TODO: VERIFY — digits only, with country code
    whatsappMessage: "Hello Everlyvora, I would like to learn more about your elder care services.",
    email: "info@everlyvora.com", // TODO: VERIFY
    secondaryEmail: "", // e.g. careers@everlyvora.com
  },

  address: {
    street: "Karapitiya", // TODO: VERIFY
    city: "Galle", // TODO: VERIFY
    region: "", // TODO: VERIFY
    postalCode: "80000", // TODO: VERIFY
    country: "Sri Lanka", // TODO: VERIFY
    countryCode: "", // TODO: VERIFY — ISO code, e.g. "LK"
  },

  /** Optional map coordinates for structured data. */
  geo: {
    latitude: null as number | null,
    longitude: null as number | null,
  },

  /**
   * Google Maps embed URL. In Google Maps: Share → Embed a map → copy the
   * `src` value of the iframe. Leave empty to show a placeholder card.
   */
  mapEmbedUrl: "",
  /** Link that opens the location in Google Maps (directions). */
  mapLink: "",

  /** Visiting / office hours. TODO: VERIFY */
  openingHours: [
    { days: "Monday – Friday", hours: "To be confirmed" },
    { days: "Saturday – Sunday", hours: "To be confirmed" },
  ],
  /**
   * Machine-readable hours for structured data (Schema.org format),
   * e.g. ["Mo-Fr 08:00-18:00", "Sa-Su 09:00-17:00"]. Leave empty until confirmed.
   */
  openingHoursSchema: [] as string[],

  /** Leave a URL empty to hide that icon. */
  social: {
    x: "",
    linkedin: "",
    facebook: "",
    instagram: "",
  },

  /** logo*/
  logo: {
    dark: "/branding/logo.svg" as string,
    light: "" as string,
    width: 640,    // 3rd number of the viewBox in logo.svg
    height: 160,   // 4th number of the viewBox in logo.svg
    /** Logo height on screen, in px. Width follows the logo's own proportions. */
    sizes: {
      headerMobile: 80,  // header on phones and tablets (keep under ~48)
      headerDesktop: 101, // header on laptops and desktops, 1024px+ (keep under ~60)
      footerMobile: 75,  // footer on phones and tablets
      footerDesktop: 150, // footer on laptops and desktops, 1024px+
    },
  },

  /** Text shown as the handwritten signature in the footer. */
  signature: "Everlyvora",

  /** Default social-sharing image (1200×630) inside /public. */
  ogImage: "/images/og-default.jpg",

  /** Year the sanctuary was founded — TODO: VERIFY (leave null to hide). */
  foundingYear: null as number | null,
} as const;

/** Full address on one line, used in the footer and contact page. */
export function formatAddress() {
  const { street, city, region, postalCode, country } = siteConfig.address;
  return [street, city, `${region} ${postalCode}`.trim(), country].filter(Boolean).join(", ");
}

/** Absolute URL helper for canonical links, sitemap and structured data. */
export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
