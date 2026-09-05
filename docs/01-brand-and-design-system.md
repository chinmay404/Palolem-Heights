# Brand & Design System

> The authoritative visual spec lives in [/DESIGN.md](../DESIGN.md) and strategy in [/PRODUCT.md](../PRODUCT.md) (repo root — read by design tooling). This doc records the direction and the *why*.

## Positioning

**"The quiet height above Palolem."** A hillside boutique retreat one kilometre above South Goa's most beautiful beach. Brand voice: calm, confident, specific — never shouty, never hotel-brochure generic. We sell *place* (South Goa, palms, water) and *ease* (kitchenettes, a private pool, a host on WhatsApp).

Audience: international travellers researching Palolem, mostly on phones, often at night from colder countries. The site must feel like the most personally, professionally run option in the village.

## Design direction (final — market-calibrated 2026-07-02)

After the first build read "generic/AI-ish" (owner feedback), we studied eight top-tier hotel sites (aman.com, belmond.com, rosewoodhotels.com, singita.com, nihi.com, thefifearms.com, ahilyabythesea.com, caboserai.com) and rebuilt to the conventions that make hotel sites read *expensive*:

- **Color:** light-led warm ivory (`oklch(0.951 0.011 85)` — Aman's section tone is literally `#f3eee7`) with soft-black ink; **deep palm green** as the brand's dark interlude (footer, hero veils, reservations band); accent color nearly absent. Photography and typography carry the hierarchy.
- **Type:** **Cardo** (garalde serif, the family The Fife Arms uses) for display in title/sentence case, ceiling 4.25rem; **Hanken Grotesk** for body; tracked-caps 11px labels (`.label-caps`) for nav, kickers and spec rows.
- **Shape:** rectangular 1px-bordered buttons with tracked-caps labels (**never pills**), 2px corner radii, hairline dividers, room **spec rows** (`30 m² · Sleeps 2 · Private balcony`), quiet "From ₹—" prices.
- **CTA vocabulary:** *Reserve, Check availability, Discover* — "Book Now!" reads mid-market.

### The cheap-tells we removed after market study
Pill buttons + saturated CTA fills, price-first room cards, chip clouds, dark-drenched body, oversized display type, magnetic-button gimmicks. (Earlier drafts also dropped Fraunces + cream — 2026 AI-default tells per design tooling.)

## Signature moves

1. **The Descent** — homepage narrative scrolls downhill (suite 60 m → pool 30 m → full-bleed sand), with a desktop altitude rail ticking to sea level.
2. **Distances band** — real facts in tracked caps between hairlines: `PALOLEM BEACH — 1 KM · COLOMB BAY — 1.8 KM …`
3. **Slim hero availability bar** — Check-in / Check-out / Guests / Check availability on a hairline, translucent-night strip (the luxury compromise between "no widget" and a fat booking engine).
4. **The lamplit sign** photo anchors the reservations band; the facade anchors "the house."

## Motion language

Felt, not seen (the Aman register): 300ms–1.1s color/transform fades on `cubic-bezier(0.23,1,0.32,1)`; hero word-mask rise + slow zoom settle; clip-unveils on imagery; quiet 1.045 image hover zooms; native scrolling (Lenis removed 2026-09-05 — it fought programmatic scrolls and hijacks the most frequent action on the site). Scroll reveals arm only after the user's first real scroll, so crawlers, print and headless renderers always see full content. Full `prefers-reduced-motion` fallbacks.

## Voice & copy rules

- Specific beats superlative: "a kilometre above the sand" > "luxurious paradise".
- Short sentences. Present tense. Second person.
- Banned words (old-site template speak): *luxuriate, indulge, nestled, exquisite, delightful*.
- Prices honest and visible, INR primary.
- Every dead end offers WhatsApp — it's how Goa communicates.

## Performance budget

Hero LCP < 250KB, total JS lean (LazyMotion, no three.js unless a section earns it), Lighthouse mobile ≥ 90. Guests are on Indian mobile networks and hotel Wi-Fi — fast *is* premium.
