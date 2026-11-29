import { absoluteUrl, siteConfig } from "@/config/site";
import type { BlogPost } from "@/data/blog";
import type { Faq } from "@/data/faqs";

/**
 * Schema.org structured data (JSON-LD) builders.
 * Rendered with <JsonLd data={…} /> from components/ui/JsonLd.tsx.
 *
 * Address, phone and geo data are only included once
 * `siteConfig.businessDetailsVerified` is true, so placeholder details are
 * never published to search engines.
 */

const ORG_ID = `${absoluteUrl("/")}#organization`;
const WEBSITE_ID = `${absoluteUrl("/")}#website`;

function socialProfiles() {
  return Object.values(siteConfig.social).filter(Boolean);
}

function verifiedContactFields() {
  if (!siteConfig.businessDetailsVerified) return {};
  const { address, contact, geo } = siteConfig;
  return {
    telephone: contact.phoneHref,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.countryCode || address.country,
    },
    ...(geo.latitude !== null && geo.longitude !== null
      ? { geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude } }
      : {}),
    ...(siteConfig.openingHoursSchema.length ? { openingHours: siteConfig.openingHoursSchema } : {}),
    ...(siteConfig.mapLink ? { hasMap: siteConfig.mapLink } : {}),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    description: siteConfig.description,
    ...(socialProfiles().length ? { sameAs: socialProfiles() } : {}),
    ...(siteConfig.foundingYear ? { foundingDate: String(siteConfig.foundingYear) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    publisher: { "@id": ORG_ID },
    inLanguage: siteConfig.locale,
  };
}

/** Local business entity for local SEO (home + contact pages). */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": siteConfig.schemaType,
    "@id": `${absoluteUrl("/")}#localbusiness`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    image: absoluteUrl(siteConfig.ogImage),
    description: siteConfig.description,
    parentOrganization: { "@id": ORG_ID },
    ...verifiedContactFields(),
  };
}

export function webPageSchema({ path, title, description }: { path: string; title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: siteConfig.locale,
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.coverImage.src),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Organization", name: post.author, url: absoluteUrl("/") },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: url,
    articleSection: post.category,
    inLanguage: siteConfig.locale,
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    serviceType: name,
  };
}
