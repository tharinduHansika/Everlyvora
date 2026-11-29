import { servicesContent } from "@/data/page-content";
import { services } from "@/data/services";
import { Reveal } from "@/components/animation/Reveal";
import { ArrowLink } from "@/components/ui/Button";
import { Arc } from "@/components/ui/Decorations";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Icon cards for every service, with the orange arc sweeping behind them. */
export function ServicesGrid() {
  const { grid } = servicesContent;

  return (
    <section aria-labelledby="services-grid-heading" className="section-y relative overflow-hidden">
      <Arc className="right-0 bottom-[12%] h-[70%] w-full" />

      <div className="container-site relative">
        <Reveal stagger>
          <SectionHeading eyebrow={grid.eyebrow} title={<span id="services-grid-heading">{grid.title}</span>} text={grid.text} sparkle />
        </Reveal>

        <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-5">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              data-reveal
              className="group flex flex-col rounded-card bg-surface p-6 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-[1.875rem] lg:min-h-[17.5rem]"
            >
              <Icon name={service.icon} className="size-7 text-primary" />
              <h3 className="mt-10 text-title sm:mt-auto sm:pt-12">{service.title}</h3>
              <p className="mt-2 text-small text-body">{service.summary}</p>
              <ArrowLink href={`/services/${service.slug}`} className="mt-5" aria-label={`Explore ${service.title}`}>
                Explore more
              </ArrowLink>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
