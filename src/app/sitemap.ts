import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/config/navigation";
import { absoluteUrl } from "@/config/site";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";

/** XML sitemap at /sitemap.xml — updates automatically when content is added. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = sitemapRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const servicePages = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const posts = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...servicePages, ...posts];
}
