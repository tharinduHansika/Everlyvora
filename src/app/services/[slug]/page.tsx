import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, webPageSchema } from "@/lib/schema";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { Reveal } from "@/components/animation/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaSection } from "@/components/sections/shared/CtaSection";

type PageProps = { params: Promise<{ slug: string }> };

// Only the services in src/data/services.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const otherServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, title: service.title, description: service.metaDescription }),
          serviceSchema({ name: service.title, description: service.metaDescription, path }),
        ]}
      />

      <HeroIntro className="pt-header">
        <div className="container-site pt-8 sm:pt-10 lg:pt-12">
          <div data-hero-item>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: service.title, path },
              ]}
            />
          </div>

          <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
            <div>
              <div data-hero-item className="flex items-center gap-3">
                <Icon name={service.icon} className="size-8 text-primary" />
                <Chip>Our services</Chip>
              </div>
              <h1 data-hero-item className="mt-5 text-display">
                {service.title}
              </h1>
              <p data-hero-item className="mt-5 max-w-[34rem] text-lead text-body">
                {service.summary}
              </p>
              <div data-hero-item className="mt-8 flex flex-wrap gap-2.5">
                <ButtonLink href={`/contact?inquiry=${service.slug}`}>Enquire about this service</ButtonLink>
                <ButtonLink href="/contact?inquiry=visit" variant="secondary">
                  Schedule a visit
                </ButtonLink>
              </div>
            </div>
            <div data-hero-item className="relative aspect-[4/3] overflow-hidden rounded-image bg-accent">
              <Image
                data-hero-media
                src={service.image.src}
                alt={service.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </HeroIntro>

      <section aria-labelledby="service-details-heading" className="section-y">
        <div className="container-site">
          <Reveal stagger className="grid gap-8 rounded-panel bg-surface p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14">
            <div>
              <h2 id="service-details-heading" data-reveal className="text-h2">
                What this service includes
              </h2>
              {service.description.map((paragraph) => (
                <p key={paragraph} data-reveal className="mt-5 text-lead text-body">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul data-reveal className="flex flex-col gap-3 self-center">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 rounded-card bg-background px-5 py-4 text-small font-ui text-heading">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={2} />
                  {highlight}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="other-services-heading" className="section-b">
        <div className="container-site">
          <Reveal stagger className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="other-services-heading" data-reveal className="text-h2">
              Explore other services
            </h2>
            <div data-reveal>
              <ButtonLink href="/services" variant="secondary">
                All services
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {otherServices.map((item) => (
              <article key={item.slug} data-reveal className="flex flex-col rounded-card bg-surface p-6 sm:p-[1.875rem]">
                <Icon name={item.icon} className="size-7 text-primary" />
                <h3 className="mt-10 text-title">{item.title}</h3>
                <p className="mt-2 text-small text-body">{item.summary}</p>
                <ArrowLink href={`/services/${item.slug}`} className="mt-5" aria-label={`Explore ${item.title}`}>
                  Explore more
                </ArrowLink>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
