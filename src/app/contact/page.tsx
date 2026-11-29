import { activities } from "@/data/activities";
import { contactContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema, webPageSchema } from "@/lib/schema";
import { Reveal } from "@/components/animation/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Chip } from "@/components/ui/Chip";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ContactDetails } from "@/components/sections/contact/ContactDetails";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { VisitSection } from "@/components/sections/contact/VisitSection";

const { seo, hero, form } = contactContent;
const path = "/contact";

export const metadata = buildMetadata({ ...seo, path });

type PageProps = {
  searchParams: Promise<{ inquiry?: string | string[]; topic?: string | string[] }>;
};

/**
 * Links across the site pre-select the form, e.g.
 *  /contact?inquiry=visit
 *  /contact?inquiry=assisted-living
 *  /contact?inquiry=activities&topic=music-afternoons
 */
export default async function ContactPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const inquiry = typeof params.inquiry === "string" ? params.inquiry : "";
  const topic = typeof params.topic === "string" ? params.topic : "";
  const activity = activities.find((item) => item.slug === topic);
  const defaultMessage = activity ? `I'd like to know more about ${activity.title}.` : "";

  return (
    <>
      <JsonLd data={[webPageSchema({ path, ...seo }), localBusinessSchema()]} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Contact", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} align="center" />

      <div className="container-site mt-10 lg:mt-11">
        <ContactDetails />
      </div>

      <section aria-labelledby="form-heading" className="section-y">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal stagger>
            <div data-reveal>
              <Chip>{form.eyebrow}</Chip>
            </div>
            <h2 id="form-heading" data-reveal className="mt-4 max-w-[31rem] text-h2">
              {form.title}
            </h2>
            <p data-reveal className="mt-5 max-w-[34rem] text-lead text-body">
              {form.text}
            </p>
          </Reveal>
          <Reveal>
            <ContactForm defaultInquiry={inquiry} defaultMessage={defaultMessage} />
          </Reveal>
        </div>
      </section>

      <VisitSection />
    </>
  );
}
