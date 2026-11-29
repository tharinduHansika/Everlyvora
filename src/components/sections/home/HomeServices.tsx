import Image from "next/image";
import { homeContent } from "@/data/page-content";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Curl, FaintCurves, Squiggle } from "@/components/ui/Decorations";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Alternating text / image rows for the featured services. */
export function HomeServices() {
  const content = homeContent.services;
  const featured = services.slice(0, content.limit);

  return (
    <section aria-labelledby="home-services-heading" className="section-y relative overflow-hidden">
      <FaintCurves className="inset-0 h-full w-full" />

      <div className="container-site relative">
        <Reveal stagger>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={<span id="home-services-heading">{content.title}</span>}
            text={content.text}
            sparkle
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-14 lg:mt-12 lg:gap-16 lg:px-12">
          {featured.map((service, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className={cn(
                  "grid items-center gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-12",
                  imageFirst
                    ? "lg:grid-cols-[minmax(0,40.75rem)_minmax(0,1fr)]"
                    : "lg:grid-cols-[minmax(0,1fr)_minmax(0,40.75rem)]",
                )}
              >
                <Reveal stagger className={cn(imageFirst && "lg:pl-6")}>
                  <div data-reveal>
                    <Icon name={service.icon} className="size-8 text-primary" />
                  </div>
                  <h3 data-reveal className="mt-4 text-h3">
                    {service.title}
                  </h3>
                  <p data-reveal className="mt-3 max-w-[24rem] text-small text-body">
                    {service.summary}
                  </p>
                  <div data-reveal className="mt-8">
                    <ButtonLink href={`/services/${service.slug}`} variant="secondary">
                      Learn more
                    </ButtonLink>
                  </div>
                </Reveal>

                {/* Image shows first on mobile; alternates sides from tablet up */}
                <div className={cn("relative order-first", !imageFirst && "sm:order-none")}>
                  <ImageReveal from={imageFirst ? "left" : "right"} className="aspect-[3/2] rounded-image bg-accent">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(min-width: 1024px) 652px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </ImageReveal>
                  {index === 0 && <Squiggle className="absolute top-1/2 -left-10 hidden h-48 w-24 lg:block" />}
                  {index === 2 && <Curl className="absolute -bottom-2 -left-12 hidden h-20 w-28 lg:block" />}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <ButtonLink href={content.cta.href}>{content.cta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
