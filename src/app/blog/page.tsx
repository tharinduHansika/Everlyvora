import { getAllPosts } from "@/data/blog";
import { blogContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Reveal } from "@/components/animation/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PostCard } from "@/components/sections/blog/PostCard";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo, hero } = blogContent;
const path = "/blog";

export const metadata = buildMetadata({ ...seo, path });

export default function BlogPage() {
  const [featured, ...rest] = getAllPosts();

  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Blog", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} align="center" />

      <section aria-label="Articles" className="section-b pt-12 lg:pt-14">
        <div className="container-site">
          {featured ? (
            <>
              <Reveal>
                <PostCard post={featured} featured />
              </Reveal>
              {rest.length > 0 && (
                <Reveal stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <div key={post.slug} data-reveal>
                      <PostCard post={post} />
                    </div>
                  ))}
                </Reveal>
              )}
            </>
          ) : (
            <p className="text-center text-lead text-body">New articles are coming soon.</p>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
