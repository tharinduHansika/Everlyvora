"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { theme } from "@/config/theme";
import { coreValues } from "@/data/values";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animation/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ValuesTabsProps = {
  eyebrow: string;
  title: string;
  text: string;
};

/**
 * "Our values guide everything we do" — white panel with a value list on the
 * left and a statement card + portrait on the right. Auto-advances (unless the
 * visitor prefers reduced motion or interacts with it).
 */
export function ValuesTabs({ eyebrow, title, text }: ValuesTabsProps) {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const total = coreValues.length;
  const value = coreValues[active];

  // Autoplay — disabled for reduced motion or once the visitor picks a value.
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % total), theme.animation.valuesAutoplayMs);
    return () => window.clearTimeout(timer);
  }, [active, autoplay, total]);

  // Soft cross-fade of the statement card and portrait on change.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(panel.querySelectorAll("[data-value-fade]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 });
    });
    return () => mm.revert();
  }, [active]);

  const select = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowDown" ? 1 : -1) + total) % total;
    select(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby={`${baseId}-heading`} className="section-b">
      <div className="container-site">
        <div className="rounded-panel bg-surface px-5 py-14 sm:px-8 lg:px-8 lg:py-20">
          <Reveal stagger>
            <SectionHeading
              eyebrow={eyebrow}
              title={<span id={`${baseId}-heading`}>{title}</span>}
              text={text}
              chipVariant="muted"
              className="max-w-[24rem]"
            />
          </Reveal>

          <Reveal className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-12">
            {/* Value list */}
            <div>
              <div className="flex items-center justify-between border-t border-line">
                <span
                  aria-hidden
                  className="-mt-px block h-0.5 bg-primary transition-[width] duration-500"
                  style={{ width: `${((active + 1) / total) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-right text-xs text-body" aria-hidden>
                {String(active + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </p>
              <div role="tablist" aria-orientation="vertical" aria-label={title} onKeyDown={onKeyDown} className="flex flex-col items-start">
                {coreValues.map((item, index) => (
                  <button
                    key={item.title}
                    id={`${baseId}-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={index === active ? 0 : -1}
                    onClick={() => select(index)}
                    className={cn(
                      "py-1 text-left text-h3 font-heading tracking-[-0.02em] transition-colors duration-300",
                      index === active ? "text-heading" : "text-body/80 hover:text-heading",
                    )}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Statement + portrait */}
            <div
              ref={panelRef}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active}`}
              className="grid gap-4 sm:grid-cols-[1.2fr_1fr] lg:gap-3.5"
            >
              <div data-value-fade className="flex flex-col justify-between gap-10 rounded-card bg-background p-6 sm:p-7">
                <p className="text-quote font-heading text-heading">{value.statement}</p>
                <p className="text-small text-heading/80">{value.description}</p>
              </div>
              <div data-value-fade className="relative aspect-[4/5] overflow-hidden rounded-card bg-accent sm:aspect-auto sm:min-h-[21rem]">
                <Image src={value.image.src} alt={value.image.alt} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
