import Image from "next/image";
import type { SiteImage } from "@/data/types";
import { cn } from "@/lib/utils";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { Chip } from "@/components/ui/Chip";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text?: string;
  /** Wide rounded image under the heading (About, Services, Facilities, Care & Wellbeing). */
  image?: SiteImage;
  align?: "left" | "center";
  className?: string;
};

/**
 * Inner-page hero: chip + H1 + intro, optionally followed by a wide image.
 * Used by every inner page so the hierarchy is identical across the site.
 */
export function PageHero({ eyebrow, title, text, image, align = "left", className }: PageHeroProps) {
  const centered = align === "center";

  return (
    <HeroIntro className={cn("pt-header", className)}>
      <div className="container-site pt-10 sm:pt-12 lg:pt-14">
        <div className={cn(centered ? "mx-auto max-w-[52rem] text-center" : "max-w-[55rem]")}>
          <div data-hero-item>
            <Chip>{eyebrow}</Chip>
          </div>
          <h1 data-hero-item className="mt-4 text-display">
            {title}
          </h1>
          {text && (
            <p data-hero-item className={cn("mt-5 text-lead text-body", centered ? "mx-auto max-w-[38rem]" : "max-w-[42rem]")}>
              {text}
            </p>
          )}
        </div>

        {image && (
          <div
            data-hero-item
            className="relative mt-8 aspect-[4/3] overflow-hidden rounded-image bg-accent sm:aspect-[16/7] lg:mt-10 lg:aspect-[1220/400]"
          >
            <Image
              data-hero-media
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1220px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </HeroIntro>
  );
}
