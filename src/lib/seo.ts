import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

type BuildMetadataOptions = {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Used for the canonical URL. */
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  /** Use "article" for blog posts. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Set true when the title already contains the brand name. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/**
 * Builds consistent page metadata: title, description, canonical URL,
 * Open Graph and Twitter/X card tags.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? { src: siteConfig.ogImage, alt: siteConfig.name, width: 1200, height: 630 };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  const openGraphBase = {
    url,
    title: fullTitle,
    description,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    images: [{ url: ogImage.src, alt: ogImage.alt, width: ogImage.width, height: ogImage.height }],
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph:
      type === "article"
        ? { ...openGraphBase, type: "article", publishedTime, modifiedTime }
        : { ...openGraphBase, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.src],
    },
  };
}
