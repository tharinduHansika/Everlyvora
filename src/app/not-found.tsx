import type { Metadata } from "next";
import { notFoundContent } from "@/data/page-content";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Arc, Sparkle } from "@/components/ui/Decorations";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** Custom 404 page. */
export default function NotFound() {
  return (
    <section className="pt-header relative overflow-hidden">
      <Arc faint className="right-0 bottom-0 h-[70%] w-full" />
      <div className="container-site relative flex min-h-[70svh] flex-col items-center justify-center py-20 text-center">
        <Chip>Error 404</Chip>
        <p aria-hidden className="mt-6 font-heading text-[clamp(6rem,4rem+10vw,12rem)] leading-none font-medium tracking-[-0.04em] text-heading">
          4<span className="text-primary">0</span>4
        </p>
        <div className="relative mt-6">
          <Sparkle className="absolute -top-4 -left-12 hidden size-10 sm:block" />
          <h1 className="text-h2">{notFoundContent.title}</h1>
        </div>
        <p className="mt-4 max-w-[30rem] text-lead text-body">{notFoundContent.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
