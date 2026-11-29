import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mailtoLink, telLink } from "@/lib/utils";
import { Reveal } from "@/components/animation/Reveal";

/** White card with Location · Phone · Email columns (contact design). */
export function ContactDetails() {
  const { contact, address } = siteConfig;

  const linkClass = "transition-colors hover:text-primary";

  return (
    <Reveal stagger className="grid gap-10 rounded-panel bg-surface px-6 py-12 text-center sm:grid-cols-3 sm:gap-6 sm:px-6 lg:px-16 lg:py-20">
      <Item icon={<MapPin className="size-5" />} title="Location">
        <address className="not-italic">
          {address.street}
          <br />
          {[address.city, address.region, address.postalCode].filter(Boolean).join(", ")}
          <br />
          {address.country}
        </address>
      </Item>

      <Item icon={<Phone className="size-5" />} title="Phone">
        <a href={telLink()} className={linkClass}>
          {contact.phoneDisplay}
        </a>
        {contact.secondaryPhoneDisplay && (
          <a href={telLink(contact.secondaryPhoneHref)} className={`mt-2 block ${linkClass}`}>
            {contact.secondaryPhoneDisplay}
          </a>
        )}
      </Item>

      <Item icon={<Mail className="size-5" />} title="Email">
        <a href={mailtoLink()} className={`break-all ${linkClass}`}>
          {contact.email}
        </a>
        {contact.secondaryEmail && (
          <a href={mailtoLink(contact.secondaryEmail)} className={`mt-2 block break-all ${linkClass}`}>
            {contact.secondaryEmail}
          </a>
        )}
      </Item>
    </Reveal>
  );
}

function Item({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div data-reveal className="flex flex-col items-center">
      <span aria-hidden className="flex size-12 items-center justify-center rounded-input bg-background text-primary">
        {icon}
      </span>
      <h2 className="mt-5 text-[1.125rem] font-ui tracking-normal">{title}</h2>
      <div className="mt-3 flex flex-col text-lead leading-relaxed text-body">{children}</div>
    </div>
  );
}
