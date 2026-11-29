# Design implementation notes

## Reference images → pages

| Reference file (`/design-references`) | Implemented as | Notes |
| --- | --- | --- |
| `home--*` | `/` Home | Full-screen hero with transparent header, about panel, alternating services, values tabs, marquee, testimonials*, principles, team*, CTA |
| `about--*` | `/about` | Hero + stats panel, mission rows, "Why choose us", testimonials*, services teaser, principles, activities teaser |
| `services--*` (supplied as "facilities") | `/services` | Its content (service cards + FAQ) matches the Services page |
| `facilities-living--*` (supplied as "living") | `/facilities` | "Living options" cards adapted to facility spaces, values, gallery preview, testimonials* |
| `care-wellbeing--*` | `/care-wellbeing` | Activities grid; mobile/tablet "Load more" as designed. Added to the sitemap because a design was supplied |
| `contact--*` | `/contact` | Hero, details card, form. Map / hours / WhatsApp block added below (required by the spec) in the same visual language |

\* Testimonials and Team sections are built to the design but stay hidden until verified entries are added.

**Designed to match (no reference supplied):** `/services/[slug]`, `/gallery`, `/blog`, `/blog/[slug]`, `/privacy-policy`, 404 — all reuse the same tokens, chips, cards, buttons and decorations.

## Design tokens extracted from the references

| Token | Value |
| --- | --- |
| Primary (orange) | `#FF5C00` |
| Secondary / headings / footer | `#260A00` |
| Background | `#F4F1EB` |
| Surface / muted surface | `#FFFFFF` / `#F8F7F6` |
| Body text / placeholder | `#5A5449` / `#9E9689` |
| Footer divider | `#3C221A` |
| Font | Inter — headings 500, body 400 |
| Display / H2 / H3 / card title | 60 / 40 / 30 / 22 px (fluid on smaller screens) |
| Container | 1220 px content + 30 px gutters |
| Radii | pills 999 px · cards 12 px · images 16 px · panels 20 px |
| Top accent bar | 4 px orange above the header |

## Deliberate deviations
* Brand name "Elder Care" → **Everlyvora**; template contact details replaced with placeholders in `site.ts`.
* Template services (hospice, palliative, skilled nursing, memory care) replaced with the service list from the project brief, because unverified medical claims must not be published.
* Template stats (500+, 95%…) replaced with "TBC".
* Event dates removed from activities until real events are scheduled.
* Footer "Designed by…" template credit replaced with the Privacy Policy link.
* Header navigation follows the project sitemap instead of the template's "Team / All pages" items.
