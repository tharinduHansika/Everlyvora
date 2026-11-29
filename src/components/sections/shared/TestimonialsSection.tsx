"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animation/Reveal";
import { Arc } from "@/components/ui/Decorations";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TestimonialsSectionProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
  /**
   * slider: left heading + arrows, quote cards with portraits (Home, Facilities)
   * cards:  centred heading + orange arc, quote cards with avatars (About)
   */
  variant?: "slider" | "cards";
};

/**
 * Testimonials — renders NOTHING until verified testimonials are added to
 * src/data/testimonials.ts.
 */
export function TestimonialsSection({
  eyebrow = "Testimonials",
  title = "What our families say",
  text,
  variant = "slider",
}: TestimonialsSectionProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  if (!testimonials.length) return null;

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.clientWidth + 20), behavior: "smooth" });
  };

  if (variant === "cards") {
    return (
      <section aria-labelledby="testimonials-heading" className="section-y relative overflow-hidden">
        <Arc className="top-[-6rem] right-0 h-[38rem] w-full" />
        <div className="container-site relative">
          <Reveal stagger>
            <SectionHeading eyebrow={eyebrow} title={<span id="testimonials-heading">{title}</span>} text={text} />
          </Reveal>
          <Reveal stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} data-reveal className="flex flex-col justify-between rounded-card bg-surface-muted p-6 sm:p-8">
                <blockquote className="text-quote font-heading text-heading">“{item.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 text-xs">
                  {item.image && (
                    <Image src={item.image.src} alt="" width={44} height={44} className="size-11 rounded-md object-cover" />
                  )}
                  <span>
                    <span className="block font-ui text-heading">{item.name}</span>
                    <span className="text-body">{item.relation}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="testimonials-heading" className="section-y">
      <div className="container-site">
        <Reveal stagger className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow={eyebrow} title={<span id="testimonials-heading">{title}</span>} text={text} align="left" />
          {testimonials.length > 1 && (
            <div data-reveal className="hidden shrink-0 gap-2 sm:flex">
              <ArrowButton direction={-1} onClick={() => scrollBy(-1)} />
              <ArrowButton direction={1} onClick={() => scrollBy(1)} />
            </div>
          )}
        </Reveal>

        <Reveal>
          <ul
            ref={trackRef}
            className="no-scrollbar mt-10 -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2 lg:mt-12"
          >
            {testimonials.map((item) => (
              <li
                key={item.name}
                className="flex w-full shrink-0 snap-start flex-col gap-5 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
              >
                <figure className="flex grow flex-col justify-between rounded-card bg-surface-muted p-6 sm:p-7">
                  <blockquote className="text-[1.0625rem] leading-snug font-ui text-heading">“{item.quote}”</blockquote>
                  <figcaption className="mt-8 text-xs text-body">
                    <span className="font-ui text-heading">{item.name},</span> {item.relation}
                  </figcaption>
                </figure>
                {item.image && (
                  <div className="relative aspect-[3/2] overflow-hidden rounded-image bg-accent">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        {testimonials.length > 1 && (
          <div className="mt-6 flex justify-center gap-2 sm:hidden">
            <ArrowButton direction={-1} onClick={() => scrollBy(-1)} />
            <ArrowButton direction={1} onClick={() => scrollBy(1)} />
          </div>
        )}
      </div>
    </section>
  );
}

function ArrowButton({ direction, onClick }: { direction: 1 | -1; onClick: () => void }) {
  const Icon = direction === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 1 ? "Next testimonial" : "Previous testimonial"}
      className={cn(
        "flex size-14 items-center justify-center rounded-full transition-[background-color,transform] duration-300 hover:-translate-y-0.5",
        direction === 1 ? "bg-surface text-heading" : "bg-surface-muted text-subtle hover:text-heading",
      )}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
