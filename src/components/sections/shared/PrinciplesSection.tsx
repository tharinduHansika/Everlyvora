import Image from "next/image";
import { Play } from "lucide-react";
import { homeContent } from "@/data/page-content";
import { coreValues } from "@/data/values";
import { Parallax } from "@/components/animation/Parallax";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/** Full-width photo with "Our principles" heading and outlined value pills. */
export function PrinciplesSection() {
  const { eyebrow, title, cta, image } = homeContent.principles;

  return (
    <section aria-labelledby="principles-heading" className="relative isolate overflow-hidden bg-secondary">
      <Parallax className="absolute inset-0 -z-10">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover object-[70%_center]" />
      </Parallax>
      {/* Gradient keeps text readable on any photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary/70 via-secondary/35 to-transparent" />

      <Reveal stagger className="container-site flex min-h-[38rem] flex-col justify-end pt-28 pb-14 sm:min-h-[40rem] lg:min-h-[52rem] lg:pb-16">
        <div data-reveal>
          <Chip>{eyebrow}</Chip>
        </div>
        <h2 id="principles-heading" data-reveal className="mt-4 max-w-[34rem] text-h2 text-on-dark">
          {title}
        </h2>
        <ul data-reveal className="mt-8 flex flex-wrap gap-2.5" aria-label="Our principles">
          {coreValues.slice(0, 4).map((value) => (
            <li
              key={value.title}
              className="rounded-chip border border-on-dark/80 px-4 py-1.5 text-h3 font-heading leading-tight tracking-[-0.01em] text-on-dark backdrop-blur-[2px]"
            >
              {value.title}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-8">
          <ButtonLink href={cta.href} variant="secondary">
            <Play aria-hidden className="size-3.5 text-primary" strokeWidth={2.5} />
            {cta.label}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
