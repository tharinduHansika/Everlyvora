import { aboutContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutMission } from "@/components/sections/about/AboutMission";
import { WhyChooseUs } from "@/components/sections/about/WhyChooseUs";
import { ServicesTeaser } from "@/components/sections/about/ServicesTeaser";
import { ActivitiesTeaser } from "@/components/sections/about/ActivitiesTeaser";
import { TestimonialsSection } from "@/components/sections/shared/TestimonialsSection";
import { PrinciplesSection } from "@/components/sections/shared/PrinciplesSection";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo } = aboutContent;
const path = "/about";

export const metadata = buildMetadata({ ...seo, path, image: { ...aboutContent.hero.image } });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "About", path }]} />
      <AboutHero />
      <AboutMission />
      <WhyChooseUs />
      <TestimonialsSection
        variant="cards"
        title="Voices of trust and gratitude"
        text="Hear from families and residents about their experiences with Everlyvora."
      />
      <ServicesTeaser />
      <PrinciplesSection />
      <ActivitiesTeaser />
      <CtaSection />
    </>
  );
}
