import { homeContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomeAbout } from "@/components/sections/home/HomeAbout";
import { HomeServices } from "@/components/sections/home/HomeServices";
import { ValuesTabs } from "@/components/sections/shared/ValuesTabs";
import { Marquee } from "@/components/sections/shared/Marquee";
import { TestimonialsSection } from "@/components/sections/shared/TestimonialsSection";
import { PrinciplesSection } from "@/components/sections/shared/PrinciplesSection";
import { TeamSection } from "@/components/sections/shared/TeamSection";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo } = homeContent;

export const metadata = buildMetadata({ title: seo.title, description: seo.description, path: "/", absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ path: "/", title: seo.title, description: seo.description }), localBusinessSchema()]} />
      <HomeHero />
      <HomeAbout />
      <HomeServices />
      <ValuesTabs {...homeContent.values} />
      <Marquee />
      <TestimonialsSection {...homeContent.testimonials} />
      <div className="section-b" aria-hidden />
      <PrinciplesSection />
      <TeamSection />
      <CtaSection />
    </>
  );
}
