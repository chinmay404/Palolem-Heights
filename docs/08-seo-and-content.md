# SEO & Content Architecture (2026-09-05 redesign)

What the site does to be found, and where each kind of content lives.

## Page map

| Route | Purpose | Structured data |
|---|---|---|
| `/` | Hero + availability bar, welcome, the Descent, rooms, house, explore teaser, FAQ teaser, reviews pointer, reservations | `Hotel` (with `containsPlace` → both `HotelRoom`s and `Offer`s, `geo`, `sameAs` OTA links, amenities) |
| `/rooms` | Both suites + side-by-side comparison table | `BreadcrumbList` |
| `/rooms/[slug]` | Room story, spec rows, "good to know", lightbox gallery, sticky booking card | `HotelRoom` + `Offer`, `BreadcrumbList` |
| `/the-house` | Pool, kitchenettes, breakfast chapters; facts; gallery | `BreadcrumbList` |
| `/gallery` | Every photograph, grouped, with lightbox | `BreadcrumbList` |
| `/explore` | Nine nearby places grouped by distance | `ItemList`, `BreadcrumbList` |
| `/explore/[slug]` | One place: story, spec rows, directions link, prev/next | `Beach` / `Park` / `LandmarksOrHistoricalBuildings` / `TouristAttraction`, `BreadcrumbList` |
| `/getting-here` | Airports, stations, road; pickups; map | `BreadcrumbList` |
| `/faq` | Grouped accordion | `FAQPage`, `BreadcrumbList` |
| `/contact` | WhatsApp / phone / email / address / map | `BreadcrumbList` |
| `/book` | Booking flow | canonical only |

Old WordPress URLs 301 to their successors in `next.config.ts` (`/premium-rooms`, `/ultra-premium-rooms`, `/amenities`, `/experiences`, `/about`, feeds).

## Per-page metadata

`src/lib/seo.ts → pageMetadata()` sets title, description, canonical, Open Graph (1200×630 image, `en_IN`), Twitter card and robots on every page. The default share image is `public/images/og-default.jpg` (aerial crop). Root layout adds keywords, theme-color, manifest and `max-image-preview: large`.

Titles follow `<specific page title> · Palolem Heights`; descriptions carry the searchable facts (distances, price floor, "breakfast included", "Canacona, South Goa").

## Content sources

| Content | Lives in | Why |
|---|---|---|
| Hard facts (address, phones, distances, nav, geo) | `src/content/site.ts` | one source of truth |
| Room copy + photo lists | `src/content/rooms.ts` (+ DB rows for price/units) | code photos are merged with DB photos in `lib/data/rooms.ts` |
| Nearby places | `src/content/explore.ts` | one object → page + sitemap + footer + structured data |
| FAQ | `src/content/faq.ts` | one list → `/faq`, home teaser, `FAQPage` JSON-LD |
| Arrival routes | `src/content/arrival.ts` | |

Adding a place or a question is a content edit only.

## Honesty rules that shaped it

- No fabricated testimonials: `ReviewsBand` links to Booking.com and Google reviews instead. Replace with real quotes only with guest permission.
- Distances are approximate and say so in code comments; verify against Google Maps before quoting.
- `site.geo` is an approximate pin — set the exact one from Google Business Profile.

## Still to do (owner or next session)

1. Google Business Profile: claim, set the pin, add the same photos, then link it from `sameAs`.
2. Google Search Console + Bing Webmaster: submit `/sitemap.xml` after deploy.
3. `aggregateRating` in the `Hotel` schema once a reviews source exists.
4. Pro photography (see docs/05) — the single largest SEO/conversion lever left.
5. Hreflang is out of scope while the site is English-only.

## AI optimisation (AIO) — added 2026-09-05

Being the answer when a traveller asks an assistant "where to stay in Palolem with a kitchen":

- **`/llms.txt`** — a Markdown brief generated from the same content files as the pages (facts, rooms + prices, distances, places, arrival routes, every FAQ, page list). Regenerates hourly.
- **`robots.txt`** names the AI crawlers explicitly (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot, Amazonbot, CCBot, meta-externalagent, DuckAssistBot) with the same allow/disallow as search engines.
- **Entity graph** — root layout emits `Organization` + `WebSite` linked by `@id` to the home page's `Hotel`; rooms link back with `containedInPlace`; FAQ is `FAQPage`; places carry `geo`. Assistants resolve one consistent entity instead of guessing.
- **Answer-first copy** — every page opens with the direct answer (distance, price floor, what is included) before the story; FAQ answers are self-contained sentences that quote well.
- **Search Console / Bing** — set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` in `.env.local` and the meta tags appear.

Owner actions that move the needle most: Google Business Profile with the same name/address/phone as the site, a handful of real reviews, and consistent listings on Booking.com/MakeMyTrip (assistants cross-check these).

## Booking engine mode

`NEXT_PUBLIC_BOOKING_MODE=ota` (current) blurs the request-to-book flow behind an "under work" panel that carries the guest's dates into a Booking.com deep link and a pre-written WhatsApp message; room pages show an OTA reserve card. Flip to `live` once Supabase is reachable again.
