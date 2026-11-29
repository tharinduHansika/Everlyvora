import Image from "next/image";
import { aboutContent } from "@/data/page-content";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { Chip } from "@/components/ui/Chip";

/** About page hero: heading, then a large photo panel with overlay text and key figures. */
export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <HeroIntro className="pt-header">
      <div className="container-site pt-10 sm:pt-12 lg:pt-14">
        <div className="max-w-[55rem]">
          <div data-hero-item>
            <Chip>{hero.eyebrow}</Chip>
          </div>
          <h1 data-hero-item className="mt-4 text-display">
            {hero.title}
          </h1>
          <p data-hero-item className="mt-5 max-w-[42rem] text-lead text-body">
            {hero.text}
          </p>
        </div>

        <div
          data-hero-item
          className="relative isolate mt-8 flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-image bg-secondary p-6 sm:min-h-[26rem] sm:p-10 lg:mt-10 lg:min-h-[30rem] lg:p-12"
        >
          <Image
            data-hero-media
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="(min-width: 1280px) 1220px, 100vw"
            className="-z-20 object-cover object-[80%_center]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary/55 via-secondary/25 to-transparent" />

          <p className="max-w-[30rem] text-quote font-heading tracking-[-0.01em] text-on-dark">{hero.overlayText}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-14">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-on-dark/85">{stat.label}</dt>
                <dd className="text-h3 font-heading text-on-dark">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </HeroIntro>
  );
}
