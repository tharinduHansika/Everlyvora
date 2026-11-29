import { Clock, MapPin, MessageCircle, Navigation } from "lucide-react";
import { formatAddress, siteConfig } from "@/config/site";
import { contactContent } from "@/data/page-content";
import { whatsappLink } from "@/lib/utils";
import { Reveal } from "@/components/animation/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/**
 * Map + opening hours + WhatsApp. The Google Map loads lazily and only when
 * `siteConfig.mapEmbedUrl` is set; otherwise a tidy placeholder is shown.
 */
export function VisitSection() {
  const { visit } = contactContent;

  return (
    <section aria-labelledby="visit-heading" className="section-b">
      <div className="container-site">
        <Reveal stagger className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div data-reveal className="flex flex-col rounded-panel bg-surface p-6 sm:p-8 lg:p-10">
            <div>
              <Chip variant="muted">{visit.eyebrow}</Chip>
            </div>
            <h2 id="visit-heading" className="mt-4 text-h2">
              {visit.title}
            </h2>
            <p className="mt-4 flex items-start gap-3 text-lead text-body">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
              {formatAddress()}
            </p>

            <h3 className="mt-8 flex items-center gap-2 text-[1.125rem] font-ui tracking-normal">
              <Clock aria-hidden className="size-5 text-primary" /> Opening hours
            </h3>
            <dl className="mt-3 divide-y divide-line">
              {siteConfig.openingHours.map((item) => (
                <div key={item.days} className="flex justify-between gap-4 py-2.5 text-small">
                  <dt className="text-heading">{item.days}</dt>
                  <dd className="text-right text-body">{item.hours}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2.5 lg:mt-auto lg:pt-8">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary")}>
                <MessageCircle aria-hidden className="size-4" />
                {visit.whatsappLabel}
              </a>
              {siteConfig.mapLink && (
                <a
                  href={siteConfig.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("soft")}
                >
                  <Navigation aria-hidden className="size-4" />
                  {visit.directionsLabel}
                </a>
              )}
            </div>
          </div>

          <div data-reveal className="relative min-h-[20rem] overflow-hidden rounded-panel bg-accent sm:min-h-[26rem]">
            {siteConfig.mapEmbedUrl ? (
              <iframe
                src={siteConfig.mapEmbedUrl}
                title={`Map showing the location of ${siteConfig.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                <MapPin aria-hidden className="size-10 text-primary" strokeWidth={1.5} />
                <p className="max-w-[22rem] text-small text-body">
                  Map coming soon. {/* Set siteConfig.mapEmbedUrl to show the Google Map here. */}
                  Contact us for directions to the sanctuary.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
