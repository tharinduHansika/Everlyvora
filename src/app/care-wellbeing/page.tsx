import { wellbeingContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ActivitiesList } from "@/components/sections/wellbeing/ActivitiesList";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo, hero } = wellbeingContent;
const path = "/care-wellbeing";

export const metadata = buildMetadata({ ...seo, path, image: hero.image });

export default function CareWellbeingPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Care & Wellbeing", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} />
      <ActivitiesList />
      <CtaSection />
    </>
  );
}
