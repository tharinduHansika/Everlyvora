import { facilitiesContent, homeContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { FacilitiesGrid } from "@/components/sections/facilities/FacilitiesGrid";
import { ValuesTabs } from "@/components/sections/shared/ValuesTabs";
import { GalleryGlimpse } from "@/components/sections/shared/GalleryGlimpse";
import { TestimonialsSection } from "@/components/sections/shared/TestimonialsSection";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo, hero, gallery } = facilitiesContent;
const path = "/facilities";

export const metadata = buildMetadata({ ...seo, path, image: hero.image });

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Facilities", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} />
      <FacilitiesGrid />
      <ValuesTabs {...homeContent.values} />
      <GalleryGlimpse eyebrow={gallery.eyebrow} title={gallery.title} cta={gallery.cta} />
      <TestimonialsSection {...homeContent.testimonials} />
      <CtaSection />
    </>
  );
}
