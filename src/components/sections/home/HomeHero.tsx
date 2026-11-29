import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/data/blog";
import { homeContent } from "@/data/page-content";
import { services } from "@/data/services";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** Full-screen photo hero with the transparent header on top. */
export function HomeHero() {
  const { hero } = homeContent;
  const latestPost = getAllPosts()[0];
  const featured = hero.featuredServices
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);

  return (
    <HeroIntro className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-secondary lg:max-h-[64rem]">
      <Image
        data-hero-media
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[35%_center]"
      />
      {/* Readability overlays */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary/75 via-secondary/25 to-secondary/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary/40 to-transparent" />

      <div className="container-site flex grow flex-col justify-end pt-[calc(var(--ev-layout-header-height)+3rem)] pb-8 lg:pb-[4.25rem]">
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:gap-10">
          {/* Text */}
          <div className="min-w-0 max-w-[37rem]">
            {latestPost && (
              <Link
                data-hero-item
                href={`/blog/${latestPost.slug}`}
                className="group inline-flex max-w-full items-center gap-2 rounded-chip bg-secondary/35 py-1 pr-1 pl-3 text-xs font-ui text-on-dark backdrop-blur-md transition-colors hover:bg-secondary/55"
              >
                <span className="truncate">{latestPost.title}</span>
                <span className="shrink-0 rounded-chip bg-surface px-2 py-1 text-primary">{hero.badgeCta}</span>
              </Link>
            )}
            <h1 data-hero-item className="mt-5 text-display text-on-dark">
              {hero.title}
            </h1>
            <p data-hero-item className="mt-5 max-w-[33rem] text-lead text-on-dark/90">
              {hero.text}
            </p>
            <div data-hero-item className="mt-8 flex flex-wrap gap-2.5">
              <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          {/* Glass service cards */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:items-end lg:gap-7">
            {featured.map((service, index) => (
              <li key={service.slug} data-hero-card className={index === 1 ? "lg:-translate-y-[6.5rem]" : undefined}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-card border border-on-dark/15 bg-on-dark/15 p-4 text-on-dark backdrop-blur-md transition-colors duration-300 hover:bg-on-dark/25 lg:min-h-[15rem]"
                >
                  <Icon name={service.icon} className="size-6" />
                  <span className="mt-6 block text-title font-heading tracking-[-0.01em] lg:mt-auto lg:pt-10">{service.title}</span>
                  <span className="mt-2 text-xs leading-relaxed text-on-dark/85">{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </HeroIntro>
  );
}
