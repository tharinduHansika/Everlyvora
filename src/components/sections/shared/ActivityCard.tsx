import Image from "next/image";
import type { Activity } from "@/data/activities";
import { formatDate } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/**
 * Activity / event card from the Care & Wellbeing design:
 * portrait photo next to a white card (stacked on small screens).
 */
export function ActivityCard({ activity, ctaLabel }: { activity: Activity; ctaLabel: string }) {
  return (
    <article className="grid h-full gap-2 lg:grid-cols-[minmax(0,0.78fr)_1fr]">
      <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-accent lg:aspect-auto lg:min-h-[18.75rem]">
        <Image
          src={activity.image.src}
          alt={activity.image.alt}
          fill
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>
      <div className="flex flex-col rounded-card bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <Chip variant="tint">{activity.tag}</Chip>
          {activity.date && (
            <Chip variant="tint">
              <time dateTime={activity.date}>{formatDate(activity.date)}</time>
            </Chip>
          )}
        </div>
        <h3 className="mt-8 text-title lg:mt-auto lg:pt-10">{activity.title}</h3>
        <p className="mt-2 text-small text-body">{activity.description}</p>
        <ArrowLink href={`/contact?inquiry=activities&topic=${activity.slug}`} className="mt-5" aria-label={`${ctaLabel}: ${activity.title}`}>
          {ctaLabel}
        </ArrowLink>
      </div>
    </article>
  );
}
