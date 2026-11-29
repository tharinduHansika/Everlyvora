import { activities } from "@/data/activities";
import { aboutContent, wellbeingContent } from "@/data/page-content";
import { Reveal } from "@/components/animation/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActivityCard } from "@/components/sections/shared/ActivityCard";

/** Two activity cards linking to the Care & Wellbeing page. */
export function ActivitiesTeaser() {
  const { activitiesTeaser } = aboutContent;

  return (
    <section aria-labelledby="activities-teaser-heading" className="section-y">
      <div className="container-site">
        <Reveal stagger>
          <SectionHeading
            eyebrow={activitiesTeaser.eyebrow}
            title={<span id="activities-teaser-heading">{activitiesTeaser.title}</span>}
            className="max-w-[34rem]"
          />
        </Reveal>
        <Reveal stagger className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-3.5">
          {activities.slice(0, 2).map((activity) => (
            <div key={activity.slug} data-reveal>
              <ActivityCard activity={activity} ctaLabel={wellbeingContent.list.cardCta} />
            </div>
          ))}
        </Reveal>
        <div className="mt-10 text-center">
          <ButtonLink href={activitiesTeaser.cta.href}>{activitiesTeaser.cta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
