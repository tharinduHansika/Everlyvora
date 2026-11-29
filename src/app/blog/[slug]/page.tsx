import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts, getAllPosts, getPostBySlug, type BlogBlock } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { Reveal } from "@/components/animation/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Chip } from "@/components/ui/Chip";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostCard } from "@/components/sections/blog/PostCard";
import { CtaSection } from "@/components/sections/shared/CtaSection";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
  });
}

/** Renders one block of article content. */
function ArticleBlock({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "heading":
      return <h2>{block.text}</h2>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const related = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(post)} />

      <article>
        <HeroIntro className="pt-header">
          <div className="container-site pt-8 sm:pt-10 lg:pt-12">
            <div data-hero-item>
              <Breadcrumbs
                items={[
                  { name: "Home", path: "/" },
                  { name: "Blog", path: "/blog" },
                  { name: post.title, path },
                ]}
              />
            </div>
            <div className="mx-auto mt-10 max-w-[52rem] text-center">
              <div data-hero-item className="flex flex-wrap justify-center gap-2">
                <Chip>{post.category}</Chip>
                <Chip>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </Chip>
              </div>
              <h1 data-hero-item className="mt-5 text-display">
                {post.title}
              </h1>
              <p data-hero-item className="mt-5 text-xs font-ui text-body">
                By {post.author} · {post.readingMinutes} min read
              </p>
            </div>
            <div
              data-hero-item
              className="relative mt-8 aspect-[16/10] overflow-hidden rounded-image bg-accent sm:aspect-[16/8] lg:mt-12 lg:aspect-[1220/520]"
            >
              <Image data-hero-media src={post.coverImage.src} alt={post.coverImage.alt} fill priority sizes="(min-width: 1280px) 1220px, 100vw" className="object-cover" />
            </div>
          </div>
        </HeroIntro>

        <div className="container-site section-y">
          <Reveal className="ev-prose mx-auto max-w-[44rem] rounded-panel bg-surface p-6 sm:p-10 lg:p-14">
            <p className="text-quote font-heading text-heading">{post.excerpt}</p>
            {post.content.map((block, index) => (
              <ArticleBlock key={index} block={block} />
            ))}
            <div className="mt-10! flex flex-wrap items-center gap-6 border-t border-line pt-8">
              <ButtonLink href="/contact">Talk to our team</ButtonLink>
              <ArrowLink href="/blog">More articles</ArrowLink>
            </div>
          </Reveal>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="section-b">
          <div className="container-site">
            <h2 id="related-heading" className="text-h2">
              Related articles
            </h2>
            <Reveal stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <div key={item.slug} data-reveal>
                  <PostCard post={item} headingLevel="h3" />
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
