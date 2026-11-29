import Link from "next/link";
import { formatAddress, siteConfig } from "@/config/site";
import { privacyContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { formatDate, mailtoLink } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/shared/PageHero";

const { seo, lastUpdated } = privacyContent;
const path = "/privacy-policy";

export const metadata = buildMetadata({ ...seo, path });

/**
 * ⚠️ TEMPLATE PRIVACY POLICY — written for a simple business website with a
 * contact form. Have it reviewed against the data-protection law that applies
 * to the business (e.g. Sri Lanka PDPA, UK/EU GDPR) before launch.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path, ...seo })} />
      <Breadcrumbs visuallyHidden items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path }]} />
      <PageHero eyebrow="Legal" title="Privacy Policy" text={`Last updated ${formatDate(lastUpdated)}`} align="center" />

      <div className="container-site section-b pt-12 lg:pt-14">
        <div className="ev-prose mx-auto max-w-[48rem] rounded-panel bg-surface p-6 sm:p-10 lg:p-14">
          <p>
            {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what personal
            information we collect through this website, how we use it and the choices you have.
          </p>

          <h2>Information we collect</h2>
          <p>When you use our contact form, we collect the details you choose to share with us:</p>
          <ul>
            <li>your first and last name;</li>
            <li>your email address and (optionally) phone number;</li>
            <li>the service you are interested in and your message.</li>
          </ul>
          <p>
            Like most websites, our hosting provider may also record basic technical information such as your IP address,
            browser type and the pages you visit, for security and to keep the site running properly.
          </p>

          <h2>How we use your information</h2>
          <ul>
            <li>to respond to your inquiry and arrange visits or calls;</li>
            <li>to send you a confirmation that we received your message;</li>
            <li>to protect the website from spam and misuse.</li>
          </ul>
          <p>We do not sell your personal information, and we do not use it for marketing without your permission.</p>

          <h2>How your information is shared</h2>
          <p>
            Your message is delivered to our team by email through our email service provider. Our website is hosted by a
            third-party hosting provider. These providers process data only to deliver their services to us.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep inquiry emails only for as long as needed to respond to you and to manage any care arrangements that
            follow, unless the law requires us to keep them longer.
          </p>

          <h2>Cookies</h2>
          <p>
            This website does not use advertising or tracking cookies. If we add analytics in future, we will update this
            policy and ask for your consent where required.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us to access, correct or delete the personal information we hold about you, or to stop using it.
            To make a request, please contact us using the details below.
          </p>

          <h2>Contact us</h2>
          <p>
            Email: <a href={mailtoLink()}>{siteConfig.contact.email}</a>
            <br />
            Address: {formatAddress()}
            <br />
            Or use our <Link href="/contact">contact page</Link>.
          </p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy from time to time. The date at the top of the page shows when it last changed.</p>
        </div>
      </div>
    </>
  );
}
