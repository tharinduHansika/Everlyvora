import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/** robots.txt — allows all crawlers, blocks the API and links the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
