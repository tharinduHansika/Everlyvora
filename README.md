# Everlyvora Elder Care Sanctuary — Website

A fast, SEO-focused business website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **React Hook Form** and **Zod**.
It runs on **Vercel** and on any standard **Node.js host** (e.g. Hostinger Business / Cloud).

---

## 1. Quick start (development)

Requirements: **Node.js 20.9 or newer** (22 LTS recommended — see `.nvmrc`).

```bash
npm install                 # install dependencies
cp .env.example .env.local  # then fill in your SMTP details
npm run dev                 # http://localhost:3000
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (always run this before deploying) |
| `npm run start` | Serve the production build (`PORT` env var supported) |
| `npm run lint` | ESLint (Next.js rules) |
| `npm run typecheck` | TypeScript type check |

## 2. Production build

```bash
npm ci
npm run build
npm run start   # serves on port 3000 (or $PORT)
```

Check the result in the browser at every width (320 → 1920 px), submit the contact form once, and open `/sitemap.xml` and `/robots.txt` before going live.

---

## 3. Project structure

```
src/
├─ app/                     Pages (one folder per URL) + API route
│  ├─ layout.tsx            Root layout: fonts, theme variables, header, footer
│  ├─ globals.css           Tailwind ⇄ theme bridge (no raw values here)
│  ├─ page.tsx              Home  /
│  ├─ about/                /about
│  ├─ services/             /services  and  /services/[slug]
│  ├─ facilities/           /facilities
│  ├─ care-wellbeing/       /care-wellbeing
│  ├─ gallery/              /gallery
│  ├─ blog/                 /blog  and  /blog/[slug]
│  ├─ contact/              /contact
│  ├─ privacy-policy/       /privacy-policy
│  ├─ not-found.tsx         Custom 404
│  ├─ api/contact/route.ts  Contact form endpoint (validation + email)
│  ├─ sitemap.ts · robots.ts · manifest.ts · icon.svg
├─ config/
│  ├─ theme.ts              ★ ALL colours, fonts, sizes, spacing, radii, shadows, animation
│  ├─ fonts.ts              Font loading (next/font)
│  ├─ site.ts               ★ Business details (name, phone, address, hours, social…)
│  └─ navigation.ts         Header / footer / sitemap links
├─ data/                    ★ All website content (edit text here, not in components)
│  ├─ page-content.ts       Headings, intro text and images for every page
│  ├─ services.ts · facilities.ts · activities.ts · gallery.ts
│  ├─ testimonials.ts · team.ts · faqs.ts · values.ts · blog.ts
├─ components/
│  ├─ layout/               Header (with mobile menu), Footer
│  ├─ ui/                   Button, Chip, SectionHeading, Icon, Logo, Breadcrumbs…
│  ├─ animation/            Reveal, ImageReveal, Parallax, HeroIntro (GSAP)
│  └─ sections/             Page sections grouped by page (+ shared/)
└─ lib/                     SEO + structured data, email, validation, rate limit, GSAP setup
design-references/          The supplied UI designs (for comparison while developing)
docs/                       Content checklist and design notes
```

## 4. Changing the look (centralised theme)

Everything visual is controlled from **`src/config/theme.ts`**:

```ts
colors: { primary: "#FF5C00", background: "#F4F1EB", … }
```

Change a value once and it updates everywhere. How it works:
`theme.ts` → converted to CSS variables (`src/lib/theme-css.ts`) → injected by `layout.tsx` → mapped to Tailwind classes in `globals.css` (`bg-primary`, `text-heading`, `text-h2`, `rounded-card`, `section-y`, …).

To change the **font**, edit `src/config/fonts.ts` (keep the same `variable` names).

## 5. Changing content

* **Business details** (phone, WhatsApp, email, address, hours, map, social links): `src/config/site.ts`
* **Page text and images**: `src/data/page-content.ts`
* **Services, facilities, activities, FAQs, values, gallery, blog**: the matching file in `src/data/`
* **Testimonials / team**: add entries to `src/data/testimonials.ts` / `team.ts`. Those sections appear automatically once the lists are not empty. Only add verified testimonials and approved team members.
* **Images**: put optimised photos in `public/images/…` and update the path + `alt` text in the data file. Replace every image labelled “PLACEHOLDER”. Next.js resizes and converts them to WebP/AVIF automatically.

👉 See **`docs/CONTENT-CHECKLIST.md`** for everything that must be confirmed before launch.

## 6. Environment variables

Copy `.env.example` → `.env.local` (development) or add the same keys in your host's dashboard (production).

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Live URL, e.g. `https://www.everlyvora.com` (canonical URLs, sitemap, Open Graph) |
| `SMTP_HOST` | Yes | SMTP server, e.g. `smtp.hostinger.com` |
| `SMTP_PORT` | Yes | `465` (SSL) or `587` (STARTTLS) |
| `SMTP_SECURE` | Yes | `true` for port 465, `false` for 587 |
| `SMTP_USER` | Yes | Mailbox username (usually the full email address) |
| `SMTP_PASS` | Yes | Mailbox password / app password — **never commit this** |
| `CONTACT_TO_EMAIL` | Yes | Where inquiries are delivered (comma-separate several addresses) |
| `CONTACT_FROM_EMAIL` | Recommended | Sender, e.g. `"Everlyvora Website <info@everlyvora.com>"` — should be the SMTP mailbox |
| `CONTACT_SEND_AUTOREPLY` | Optional | `true` (default) sends the visitor a confirmation email |

`NEXT_PUBLIC_SITE_URL` is read at **build time** — rebuild after changing it.

## 7. Contact form — how it works

1. The form (`ContactForm.tsx`) validates in the browser with **React Hook Form + Zod**.
2. It posts JSON to **`/api/contact`**, which validates again on the server with the same Zod schema.
3. Spam protection: hidden honeypot field, minimum fill time (3 s), per-IP rate limit (5 messages / 10 min), body size limit.
4. **Nodemailer** sends (a) a notification to `CONTACT_TO_EMAIL` with *Reply-To* set to the visitor and (b) an optional confirmation to the visitor. All user input is escaped and header-safe.
5. If SMTP is not configured, the form shows a friendly message asking visitors to call or WhatsApp instead.

Links such as `/contact?inquiry=visit` or `/contact?inquiry=assisted-living` pre-select the service dropdown.
WhatsApp (`wa.me`) and click-to-call (`tel:`) links are generated from `site.ts`.

**Test it:** fill in `.env.local`, run `npm run dev`, wait a few seconds on the form (the 3-second bot check), submit, and check both inboxes.

## 8. SEO features

* Unique title, description and canonical URL per page (`src/lib/seo.ts`)
* Open Graph + X/Twitter cards (default image `public/images/og-default.jpg`, 1200×630)
* `/sitemap.xml` (pages, service pages, blog posts — automatic) and `/robots.txt`
* Structured data (JSON-LD): Organization, WebSite, WebPage, LocalBusiness, BreadcrumbList, Service, FAQPage, Article
* Address / phone / opening hours are added to LocalBusiness **only after** `businessDetailsVerified: true` in `site.ts`
* Semantic HTML, single H1 per page, descriptive alt text, self-hosted fonts, optimised images

After launch: add the site to **Google Search Console**, submit the sitemap, and create/verify a **Google Business Profile** with the same name, address and phone (NAP) as `site.ts`.

## 9. Animations & accessibility

GSAP animations live in `src/components/animation/` and use `useGSAP` (automatic clean-up on unmount). Every animation is wrapped in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, so visitors who prefer reduced motion see content without movement. Timings live in `theme.animation`.

Accessibility: skip link, visible focus rings, keyboard-friendly menu (Esc closes), accessible accordion / tabs / lightbox (native `<dialog>`), 44 px+ touch targets, labelled form fields with inline errors.

---

## 10. Deploying to Vercel (primary)

1. Push the project to a **GitHub** repository (`.env.local` is git-ignored).
2. In Vercel: **Add New → Project → Import** the repository. The framework is detected as Next.js — keep the defaults (`npm run build`).
3. **Settings → Environment Variables**: add every variable from section 6 (Production, and Preview if you want the form to work in previews).
4. Deploy. Every push to `main` deploys production; every pull request gets its own **preview URL**.
5. **Settings → Domains**: add `everlyvora.com` and `www.everlyvora.com` and update DNS as Vercel instructs.
6. Make sure `NEXT_PUBLIC_SITE_URL` matches the final domain, then redeploy.

## 11. Deploying to Hostinger (alternative)

**Plan check:** Hostinger's managed Node.js web apps run on **Business** web hosting and **Cloud** plans (Cloud Startup, Professional, Enterprise, Enterprise Plus). Single/Premium shared plans do **not** support Node.js apps. Supported Node versions are 18, 20, 22 and 24 — choose **22** (this project needs ≥ 20.9). VPS plans also work but need manual setup. *Re-confirm in hPanel before purchasing, as plans change.*

### Option A — Managed Node.js web app (recommended)

1. hPanel → **Websites → Add website → Node.js Apps**.
2. Choose **Import from GitHub** (auto-deploys on push) or **Upload** a `.zip` of the project (exclude `node_modules` and `.next`).
3. Build settings: Framework **Next.js**, Node **22.x**, build command `npm run build`, start command `npm run start` (or leave the detected defaults).
4. Add the environment variables from section 6 in the app's **Environment variables** panel.
5. Deploy, then connect your domain and enable SSL in hPanel.

### Option B — VPS

```bash
# on the server (Ubuntu), with Node 22 installed via nvm
git clone <your-repo> everlyvora && cd everlyvora
cp .env.example .env.local && nano .env.local   # fill in values
npm ci && npm run build
npm install -g pm2
pm2 start npm --name everlyvora -- start        # runs on port 3000
pm2 save && pm2 startup
```

Put **Nginx** in front as a reverse proxy to `http://127.0.0.1:3000` and add SSL with Certbot.

### Email on Hostinger

If the mailbox is hosted at Hostinger: `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER`/`SMTP_PASS` = the mailbox login. Add SPF/DKIM DNS records (hPanel → Emails) so messages aren't marked as spam. The same settings work when the site is hosted on Vercel.

## 12. Notes for maintainers

* No database, accounts or payments — by design.
* The rate limiter is in-memory (per server instance). For stricter limits on Vercel, swap `src/lib/rate-limit.ts` for a shared store (e.g. Upstash Redis).
* Keep components small and data in `src/data`. Never hardcode colours/sizes in components — add a token to `theme.ts` instead.
