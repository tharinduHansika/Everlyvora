import { ctaContent } from "@/data/page-content";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Sparkle } from "@/components/ui/Decorations";

/** "Get started with care today!" call-to-action shown above the footer. */
export function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="section-y">
      <Reveal stagger className="container-site text-center">
        <h2 id="cta-heading" data-reveal className="text-display">
          {ctaContent.title}
        </h2>
        <p data-reveal className="mx-auto mt-5 max-w-[34rem] text-lead text-body">
          {ctaContent.text}
        </p>
        <div data-reveal className="relative mt-8 inline-flex flex-wrap items-center justify-center gap-2.5">
          <Sparkle className="absolute -top-6 -left-8 size-9 sm:-left-10" />
          <ButtonLink href={ctaContent.primaryCta.href}>{ctaContent.primaryCta.label}</ButtonLink>
          <ButtonLink href={ctaContent.secondaryCta.href} variant="secondary">
            {ctaContent.secondaryCta.label}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
