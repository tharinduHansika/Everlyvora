import Image from "next/image";
import { facilities } from "@/data/facilities";
import { facilitiesContent } from "@/data/page-content";
import { Reveal } from "@/components/animation/Reveal";
import { ArrowLink } from "@/components/ui/Button";
import { FaintCurves } from "@/components/ui/Decorations";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Photo cards with an inset white panel (Living Options design). */
export function FacilitiesGrid() {
  const { grid } = facilitiesContent;

  return (
    <section aria-labelledby="facilities-grid-heading" className="section-y relative overflow-hidden">
      <FaintCurves className="inset-0 h-full w-full" />
      <div className="container-site relative">
        <Reveal stagger>
          <SectionHeading
            eyebrow={grid.eyebrow}
            title={<span id="facilities-grid-heading">{grid.title}</span>}
            text={grid.text}
            sparkle
            className="max-w-[30rem]"
          />
        </Reveal>

        <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {facilities.map((facility) => (
            <article
              key={facility.slug}
              id={facility.slug}
              data-reveal
              className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-card bg-accent p-2.5 sm:min-h-[28.75rem]"
            >
              <Image
                src={facility.image.src}
                alt={facility.image.alt}
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="relative rounded-md bg-surface-muted p-6 sm:p-[1.875rem]">
                <h3 className="text-title">{facility.title}</h3>
                <p className="mt-3 text-small text-heading/85">{facility.description}</p>
                <ArrowLink href={grid.cardCta.href} className="mt-6" aria-label={`${grid.cardCta.label} to see our ${facility.title.toLowerCase()}`}>
                  {grid.cardCta.label}
                </ArrowLink>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
