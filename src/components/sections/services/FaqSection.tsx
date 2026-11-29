import { faqs } from "@/data/faqs";
import { servicesContent } from "@/data/page-content";
import { faqSchema } from "@/lib/schema";
import { Reveal } from "@/components/animation/Reveal";
import { Chip } from "@/components/ui/Chip";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/sections/shared/FaqAccordion";

/** FAQ heading row + two-column accordion (+ FAQPage structured data). */
export function FaqSection() {
  const { faq } = servicesContent;

  return (
    <section aria-labelledby="faq-heading" className="section-b">
      <JsonLd data={faqSchema(faqs)} />
      <div className="container-site">
        <Reveal stagger className="grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
          <div>
            <div data-reveal>
              <Chip>{faq.eyebrow}</Chip>
            </div>
            <h2 id="faq-heading" data-reveal className="mt-4 max-w-[33rem] text-h2">
              {faq.title}
            </h2>
          </div>
          <p data-reveal className="max-w-[34rem] text-lead text-body md:justify-self-end">
            {faq.text}
          </p>
        </Reveal>
        <Reveal stagger className="mt-10 lg:mt-11">
          <FaqAccordion faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
