import { servicesContent } from "@/data/page-content";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, webPageSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ServicesGrid } from "@/components/sections/services/ServicesGrid";
import { FaqSection } from "@/components/sections/services/FaqSection";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo, hero } = servicesContent;
const path = "/services";

export const metadata = buildMetadata({ ...seo, path, image: hero.image });

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, ...seo }),
          ...services.map((service) =>
            serviceSchema({ name: service.title, description: service.summary, path: `/services/${service.slug}` }),
          ),
        ]}
      />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Services", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} />
      <ServicesGrid />
      <FaqSection />
      <CtaSection />
    </>
  );
}
