import Image from "next/image";
import { aboutContent } from "@/data/page-content";
import { services } from "@/data/services";
import { Reveal } from "@/components/animation/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/** "Tailored care, every step of the way" — three image cards + "All services". */
export function ServicesTeaser() {
  const { servicesTeaser } = aboutContent;

  return (
    <section aria-labelledby="services-teaser-heading" className="section-y">
      <div className="container-site">
        <Reveal stagger className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div data-reveal>
              <Chip>{servicesTeaser.eyebrow}</Chip>
            </div>
            <h2 id="services-teaser-heading" data-reveal className="mt-4 max-w-[22rem] text-h2">
              {servicesTeaser.title}
            </h2>
          </div>
          <div data-reveal className="hidden sm:block">
            <ButtonLink href={servicesTeaser.cta.href}>{servicesTeaser.cta.label}</ButtonLink>
          </div>
        </Reveal>

        <Reveal stagger className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-5 lg:mt-11 lg:grid-cols-3">
          {services.slice(0, 3).map((service, index) => (
            <article key={service.slug} data-reveal className={index === 2 ? "sm:hidden lg:block" : undefined}>
              <div className="relative aspect-[392/297] overflow-hidden rounded-card bg-accent">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <h3 className="mt-5 text-title">{service.title}</h3>
              <p className="mt-2 max-w-[24rem] text-xs leading-relaxed text-body">{service.summary}</p>
              <ArrowLink href={`/services/${service.slug}`} className="mt-4 text-xs" aria-label={`Explore ${service.title}`}>
                Explore more
              </ArrowLink>
            </article>
          ))}
        </Reveal>

        <div className="mt-8 sm:hidden">
          <ButtonLink href={servicesTeaser.cta.href}>{servicesTeaser.cta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
