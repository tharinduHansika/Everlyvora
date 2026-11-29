import Image from "next/image";
import { aboutContent } from "@/data/page-content";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { Reveal } from "@/components/animation/Reveal";
import { Chip } from "@/components/ui/Chip";

/** White panel: heading row, then card · photo · card. */
export function WhyChooseUs() {
  const { whyChoose } = aboutContent;
  const [first, second] = whyChoose.cards;

  const card = (item: { title: string; text: string }) => (
    <div data-reveal className="flex flex-col justify-between gap-10 rounded-card bg-background p-6 sm:p-7 lg:min-h-[15.6rem]">
      <h3 className="text-title">{item.title}</h3>
      <p className="text-xs leading-relaxed text-body">{item.text}</p>
    </div>
  );

  return (
    <section aria-labelledby="why-heading" className="section-b">
      <div className="container-site">
        <div className="rounded-panel bg-surface p-4 sm:p-6 lg:px-6 lg:pt-12 lg:pb-6">
          <Reveal stagger className="grid gap-5 px-1 pt-6 md:grid-cols-2 md:items-end md:gap-10 lg:pt-6">
            <div>
              <div data-reveal>
                <Chip variant="muted">{whyChoose.eyebrow}</Chip>
              </div>
              <h2 id="why-heading" data-reveal className="mt-4 max-w-[26rem] text-h2">
                {whyChoose.title}
              </h2>
            </div>
            <p data-reveal className="max-w-[32rem] text-lead text-body">
              {whyChoose.text}
            </p>
          </Reveal>

          <Reveal stagger className="mt-8 grid gap-3 md:grid-cols-[1fr_0.85fr_1fr] lg:mt-10 lg:gap-2.5">
            {card(first)}
            <ImageReveal className="aspect-[4/3] rounded-card bg-accent md:aspect-auto md:min-h-[15.6rem]">
              <Image src={whyChoose.image.src} alt={whyChoose.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
            </ImageReveal>
            {card(second)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
