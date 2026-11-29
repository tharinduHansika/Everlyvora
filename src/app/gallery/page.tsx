import { galleryContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Reveal } from "@/components/animation/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";
import { GalleryBrowser } from "@/components/sections/gallery/GalleryBrowser";
import { CtaSection } from "@/components/sections/shared/CtaSection";

const { seo, hero } = galleryContent;
const path = "/gallery";

export const metadata = buildMetadata({ ...seo, path });

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Gallery", path }]} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} align="center" />
      <section aria-label="Photo gallery" className="section-b pt-12 lg:pt-14">
        <Reveal className="container-site">
          <GalleryBrowser />
        </Reveal>
      </section>
      <CtaSection />
    </>
  );
}
