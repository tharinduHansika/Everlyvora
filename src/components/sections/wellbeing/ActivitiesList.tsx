"use client";

import { useState } from "react";
import { activities } from "@/data/activities";
import { wellbeingContent } from "@/data/page-content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActivityCard } from "@/components/sections/shared/ActivityCard";

/**
 * "Engage, Connect, Enjoy" activity grid.
 * Desktop shows everything; phones and tablets show the first few with a
 * "Load more" button (as in the mobile / tablet designs).
 */
export function ActivitiesList() {
  const { list } = wellbeingContent;
  const [expanded, setExpanded] = useState(false);
  const hasMore = activities.length > list.initialMobileCount;

  return (
    <section aria-labelledby="activities-heading" className="section-y">
      <div className="container-site">
        <Reveal stagger>
          <SectionHeading
            eyebrow={list.eyebrow}
            title={<span id="activities-heading">{list.title}</span>}
            text={list.text}
            sparkle
            className="max-w-[34rem]"
          />
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-x-4 lg:gap-y-4">
          {activities.map((activity, index) => (
            <li
              key={activity.slug}
              className={cn(!expanded && index >= list.initialMobileCount && "hidden lg:block")}
            >
              <ActivityCard activity={activity} ctaLabel={list.cardCta} />
            </li>
          ))}
        </ul>

        {hasMore && !expanded && (
          <div className="mt-8 text-center lg:hidden">
            <Button onClick={() => setExpanded(true)}>Load more</Button>
          </div>
        )}
      </div>
    </section>
  );
}
