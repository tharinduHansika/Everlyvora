import Image from "next/image";
import { Check } from "lucide-react";
import { aboutContent } from "@/data/page-content";
import { cn } from "@/lib/utils";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "Caring beyond limits" heading followed by two alternating feature rows. */
export function AboutMission() {
  const { mission, features } = aboutContent;

  return (
    <section aria-labelledby="mission-heading" className="section-y">
      <div className="container-site">
        <Reveal stagger>
          <SectionHeading
            eyebrow={mission.eyebrow}
            title={<span id="mission-heading">{mission.title}</span>}
            text={mission.text}
            sparkle
            className="max-w-[26rem]"
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-14 lg:mt-11 lg:gap-[4.375rem] lg:px-12">
          {features.map((feature, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={feature.title}
                className={cn(
                  "grid items-center gap-6 md:gap-10 lg:gap-12",
                  imageFirst ? "md:grid-cols-[1.5fr_1fr]" : "md:grid-cols-[1fr_1.5fr]",
                )}
              >
                <Reveal stagger className={cn(imageFirst && "md:order-2")}>
                  <h3 data-reveal className="text-h3">
                    {feature.title}
                  </h3>
                  <p data-reveal className="mt-5 max-w-[22.5rem] text-lead text-body">
                    {feature.text}
                  </p>
                  <ul data-reveal className="mt-5 space-y-2.5">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-small font-ui text-heading">
                        <Check aria-hidden className="size-5 text-primary" strokeWidth={2} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div data-reveal className="mt-8">
                    <ButtonLink href={feature.cta.href} variant="secondary">
                      {feature.cta.label}
                    </ButtonLink>
                  </div>
                </Reveal>

                <ImageReveal
                  from={imageFirst ? "left" : "right"}
                  className={cn("order-first aspect-[67/42] rounded-image bg-accent", !imageFirst && "md:order-none")}
                >
                  <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(min-width: 1024px) 670px, (min-width: 768px) 60vw, 100vw" className="object-cover" />
                </ImageReveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
