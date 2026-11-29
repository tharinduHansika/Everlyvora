import Image from "next/image";
import { homeContent } from "@/data/page-content";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/** "About us" intro: heading row + image panel with an overlapping white card. */
export function HomeAbout() {
  const { about } = homeContent;

  return (
    <section aria-labelledby="home-about-heading" className="section-y bg-surface">
      <div className="container-site">
        <Reveal stagger className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            <div data-reveal>
              <Chip variant="muted">{about.eyebrow}</Chip>
            </div>
            <h2 id="home-about-heading" data-reveal className="mt-4 max-w-[36rem] text-h2">
              {about.title}
            </h2>
          </div>
          <p data-reveal className="max-w-[36rem] text-lead text-body lg:pb-1">
            {about.text}
          </p>
        </Reveal>

        <div className="relative mt-10 overflow-hidden rounded-image bg-background p-2.5 lg:mt-11 lg:min-h-[28.5rem]">
          {/* Photo: full panel on desktop, below the card on mobile */}
          <ImageReveal className="relative aspect-[4/3] rounded-card bg-accent sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none">
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="(min-width: 1024px) 1220px, 100vw"
              className="object-cover object-[75%_center]"
            />
          </ImageReveal>

          <Reveal className="relative mt-2.5 flex flex-col justify-between gap-10 rounded-card bg-surface p-6 sm:p-7 lg:mt-0 lg:min-h-[27.25rem] lg:w-[46%]">
            <ul className="flex -space-x-2" aria-label="Members of our team">
              {about.avatars.map((avatar, index) => (
                <li
                  key={avatar.src}
                  className="relative h-[5.9rem] w-[4.75rem] overflow-hidden rounded-md border-2 border-surface bg-accent shadow-card"
                  style={{ zIndex: about.avatars.length - index }}
                >
                  <Image src={avatar.src} alt={avatar.alt} fill sizes="76px" className="object-cover" />
                </li>
              ))}
            </ul>
            <div>
              <p className="max-w-[29rem] text-quote font-heading tracking-[-0.01em] text-heading">{about.cardText}</p>
              <ButtonLink href={about.cta.href} className="mt-6">
                {about.cta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
