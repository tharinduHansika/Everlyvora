import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { cn, formatDate } from "@/lib/utils";
import { Chip } from "@/components/ui/Chip";

/**
 * Blog card in the style of the activity cards: photo above a white card
 * with category + date chips. `featured` lays it out side by side on desktop.
 */
export function PostCard({ post, featured = false, headingLevel = "h2" }: { post: BlogPost; featured?: boolean; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <article className={cn("group relative grid h-full gap-2", featured && "lg:grid-cols-[1.15fr_1fr]")}>
      <div className={cn("relative aspect-[16/10] overflow-hidden rounded-card bg-accent", featured && "lg:aspect-auto lg:min-h-[24rem]")}>
        <Image
          src={post.coverImage.src}
          alt={post.coverImage.alt}
          fill
          sizes={featured ? "(min-width: 1024px) 650px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col rounded-card bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <Chip variant="tint">{post.category}</Chip>
          <Chip variant="tint">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </Chip>
        </div>
        <Heading className={cn("mt-6", featured ? "text-h3 lg:mt-auto lg:pt-10" : "text-title")}>
          {/* The stretched link makes the whole card clickable */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 text-small text-body">{post.excerpt}</p>
        <span aria-hidden className="mt-5 inline-flex items-center gap-2 text-small font-ui text-heading transition-colors group-hover:text-primary">
          Read article
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
