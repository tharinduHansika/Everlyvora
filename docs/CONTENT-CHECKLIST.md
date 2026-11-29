# Pre-launch content checklist

Everything below is a **placeholder** in the code today. Per the project rules, no business facts, qualifications, testimonials or medical claims were invented. Tick each item when real, verified information has been added.

## Business details — `src/config/site.ts`
- [ ] Phone number (display + international format)
- [ ] WhatsApp number (digits with country code)
- [ ] Email address(es)
- [ ] Full street address, city, region, postcode, country (+ ISO country code)
- [ ] Map coordinates (optional) and Google Maps **embed URL** + **directions link**
- [ ] Visiting / office hours (display text **and** `openingHoursSchema`)
- [ ] Social profile URLs (icons are hidden until a URL is added)
- [ ] `ogLocale` for your market (e.g. `en_LK`, `en_GB`)
- [ ] Founding year (optional)
- [ ] Set `businessDetailsVerified: true` (adds address/phone/hours to Google structured data)
- [ ] Choose `schemaType` — keep `LocalBusiness` unless licensed for a specific type (e.g. `NursingHome`)

## Brand
- [ ] Official logo → replace the placeholder SVG in `src/components/ui/Logo.tsx` and `src/app/icon.svg`
- [ ] Default social image `public/images/og-default.jpg` (1200×630)
- [ ] Footer signature text (`siteConfig.signature`)

## Content — `src/data/`
- [ ] **Services** (`services.ts`): confirm which services are offered and their wording. Do **not** add nursing, medical, hospice, palliative or rehabilitation claims unless licensed and verified.
- [ ] **Facilities** (`facilities.ts`)
- [ ] **Activities** (`activities.ts`) — add real dates only for scheduled events
- [ ] **FAQs** (`faqs.ts`) — answers are deliberately general; add specifics (pricing approach, visiting hours, staffing) once confirmed
- [ ] **Values** (`values.ts`) and all marketing copy in `page-content.ts`
- [ ] **About page stats** (`page-content.ts → aboutContent.hero.stats`): replace "TBC" with provable figures or remove them
- [ ] **Testimonials** (`testimonials.ts`): add only genuine ones, with written permission — section appears automatically
- [ ] **Team** (`team.ts`): add only with approval — section appears automatically
- [ ] **Blog** (`blog.ts`): three sample articles — review, edit or replace
- [ ] **Privacy Policy**: review against the data-protection law that applies to you

## Photography — `public/images/`
Every image currently shows "PLACEHOLDER · name · size". Replace each with a real, optimised photo (JPG/WebP, ≤ 2000 px wide, ideally < 400 KB) at a similar aspect ratio, and update the `alt` text in the data file. Get consent before publishing photos of residents or staff.

## Technical
- [ ] `.env` values set on the host (SMTP + `NEXT_PUBLIC_SITE_URL`)
- [ ] Test the contact form end-to-end (notification + auto-reply received, not in spam)
- [ ] SPF / DKIM / DMARC DNS records for the sending domain
- [ ] `npm run build` passes; check every page at 320, 375, 430, 768, 1024, 1440, 1920 px
- [ ] Google Search Console: verify domain, submit `/sitemap.xml`
- [ ] Google Business Profile with the same name/address/phone as the website
- [ ] Run PageSpeed Insights / Lighthouse on Home and Contact after real photos are added
