import Image from "next/image";
import { galleryItems } from "@/data/gallery";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

type GalleryGlimpseProps = {
  eyebrow: string;
  title: string;
  cta?: { label: string; href: string };
};

/**
 * Six-photo preview grid from the Facilities design:
 * row 1 = wide · narrow · narrow, row 2 = narrow · wide · narrow.
 */
const desktopSpans = ["lg:col-span-6", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6", "lg:col-span-4"];

export function GalleryGlimpse({ eyebrow, title, cta }: GalleryGlimpseProps) {
  const photos = galleryItems.slice(0, 6);

  return (
    <section aria-labelledby="glimpse-heading" className="section-b">
      <div className="container-site">
        <Reveal stagger>
          <SectionHeading eyebrow={eyebrow} title={<span id="glimpse-heading">{title}</span>} className="max-w-[24rem]" />
        </Reveal>
        <Reveal stagger className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-12 lg:grid-cols-14 lg:gap-3.5">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              data-reveal
              className={`relative aspect-[4/3] overflow-hidden rounded-card bg-accent sm:aspect-square lg:aspect-auto lg:h-[14.25rem] ${desktopSpans[index]}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          ))}
        </Reveal>
        {cta && (
          <div className="mt-10 text-center">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
