import Image from "next/image";
import type { CSSProperties } from "react";
import { theme } from "@/config/theme";
import { homeContent } from "@/data/page-content";

/**
 * Endless scrolling strip of phrases and rounded photos.
 * Pure CSS animation (see `.ev-marquee-track` in globals.css) — it pauses on
 * hover and stops completely for visitors who prefer reduced motion.
 */
export function Marquee() {
  const { phrases, images } = homeContent.marquee;
  const items = phrases.map((phrase, index) => ({ phrase, image: images[index % images.length] }));

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-5 pr-5">
      {items.map(({ phrase, image }) => (
        <li key={phrase} className="flex shrink-0 items-center gap-5">
          <span className="rounded-chip bg-surface px-6 py-3 text-h3 font-heading leading-tight tracking-[-0.02em] whitespace-nowrap text-heading sm:px-7">
            {phrase}
          </span>
          <span className="relative block h-[4.25rem] w-[9.25rem] shrink-0 overflow-hidden rounded-chip bg-accent">
            <Image src={image.src} alt="" fill sizes="148px" className="object-cover" />
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ev-marquee overflow-hidden py-2">
      <div
        className="ev-marquee-track flex w-max"
        style={{ "--ev-marquee-duration": `${theme.animation.marqueeSeconds}s` } as CSSProperties}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
