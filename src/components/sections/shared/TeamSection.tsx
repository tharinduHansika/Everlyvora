import Image from "next/image";
import { homeContent } from "@/data/page-content";
import { teamMembers } from "@/data/team";
import { Reveal } from "@/components/animation/Reveal";
import { Arc } from "@/components/ui/Decorations";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "Our team" cards. Hidden until approved team members are added to src/data/team.ts. */
export function TeamSection() {
  if (!teamMembers.length) return null;
  const { eyebrow, title } = homeContent.team;

  return (
    <section aria-labelledby="team-heading" className="section-y relative overflow-hidden">
      <Arc className="top-0 right-0 h-full w-full" />
      <div className="container-site relative">
        <Reveal stagger>
          <SectionHeading eyebrow={eyebrow} title={<span id="team-heading">{title}</span>} className="max-w-[36rem]" />
        </Reveal>
        <Reveal stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <article key={member.name} data-reveal className="rounded-card bg-surface-muted p-3.5">
              <div className="relative aspect-[352/388] overflow-hidden rounded-card bg-accent">
                <Image src={member.image.src} alt={member.image.alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4 px-0.5 pb-1">
                <div>
                  <h3 className="text-[1.125rem] tracking-[-0.01em]">{member.name}</h3>
                  <p className="text-small text-body">{member.role}</p>
                </div>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-body transition-colors hover:text-primary"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
                      <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.2 7.2H5V19h2.2v-8.8ZM6.1 5.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM19 13.9c0-2.5-1.4-3.9-3.4-3.9-1.3 0-2.1.7-2.5 1.3v-1.1H11V19h2.2v-4.6c0-1.2.5-2.1 1.7-2.1 1.1 0 1.6.8 1.6 2.1V19H19v-5.1Z" />
                    </svg>
                  </a>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
