import Link from "next/link";
import { footerNavigation, legalNavigation } from "@/config/navigation";
import { formatAddress, siteConfig } from "@/config/site";
import { mailtoLink, telLink } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";

/** Dark footer from the reference designs. */
export function Footer() {
  const year = new Date().getFullYear();
  const linkClass = "text-small font-ui text-on-dark/90 transition-colors hover:text-primary";

  return (
    <footer className="overflow-hidden bg-footer text-on-dark">
      <div className="container-site pt-16 pb-8 lg:pt-24">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:gap-8 lg:grid-cols-[minmax(0,29.5rem)_minmax(0,1fr)] lg:gap-0">
          {/* Brand + social */}
          <div>
            <Logo tone="light" placement="footer" />
            <SocialIcons className="mt-5 -ml-2" />
          </div>

          {/* Contact details */}
          <div>
            <p className="max-w-[26rem] text-contact font-heading leading-[1.1] tracking-[-0.02em] text-on-dark">
              Compassionate care, tailored for your loved ones.
            </p>

            <address className="mt-6 not-italic">
              <p className="max-w-[42rem] text-contact leading-[1.1] tracking-[-0.01em] text-contact">{formatAddress()}</p>
              <ul className="mt-4 space-y-3 text-contact leading-[1.1] tracking-[-0.01em]">
                <li>
                  <a href={telLink()} className="text-contact transition-opacity hover:opacity-80">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={mailtoLink()} className="break-all text-contact transition-opacity hover:opacity-80">
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </address>

            {/* Decorative signature */}
            <p aria-hidden className="mt-8 origin-left -rotate-6 font-signature text-[3.5rem] leading-none text-on-dark sm:text-[5.5rem]">
              {siteConfig.signature}
            </p>

            <nav aria-label="Footer" className="mt-10">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-7">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line-dark pt-6 text-xs font-ui text-on-dark/90 sm:flex-row sm:items-center sm:justify-between">
          <p>
            ©{year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
