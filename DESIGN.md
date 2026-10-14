# Design

Visual system for the Palolem Heights website. Register: brand (marketing surface); `/admin` runs the same tokens in a quieter, product key. **Market-calibrated (2026-07-02):** conventions verified against aman.com, belmond.com, singita.com, thefifearms.com, rosewoodhotels.com — see docs/01 for the study's conclusions.

## Mood

Warm ivory and soft black in daylight; deep palm green as the brand's dark interlude (hero veils, footer, reservations band). Photography carries the emotion; color stays nearly silent. "A well-run house on a green hill."

## Color

OKLCH. Strategy: **light-led warm neutrals, accent nearly absent** (the top-tier hotel register).

```css
--bg:        oklch(0.951 0.011 85);   /* warm ivory ground                  */
--surface:   oklch(0.925 0.013 85);   /* stone band (rooms section, cards)  */
--ink:       oklch(0.30 0.012 100);   /* soft black text                    */
--muted:     oklch(0.46 0.015 100);
--primary:   oklch(0.33 0.052 155);   /* deep palm green — fills, links     */
--accent:    oklch(0.58 0.115 70);    /* saffron — tiny doses (status only) */
--night:     oklch(0.21 0.028 150);   /* palm-dark interlude surfaces       */
--ink-night: oklch(0.94 0.012 95);
```

## Typography

| Role | Font | Notes |
|---|---|---|
| Display | **Cardo** 400 (+italic) | Garalde serif — the register The Fife Arms uses. Title/sentence case, large & light. |
| Body / UI | **Hanken Grotesk** | Neutral humanist grotesk. |
| Labels | Hanken 500, **0.16em tracked uppercase, 11px** (`.label-caps`) | Nav, kickers, spec rows, buttons. |

Display ceiling 4.25rem (luxury sites sit at 40–64px — big type is mid-market). Wordmark: `PALOLEM HEIGHTS` in Cardo, 0.22em tracked caps.

## Shape language — the expensive/cheap line

- **Buttons:** rectangular, `border-radius: 2px`, 1px borders, tracked-caps labels, 350ms color-swap hover (`.btn`, variants `solid / ghost / ghost-night / solid-night`). **Never pills.**
- **Images:** `rounded-[2px]` frames; quiet 1.045 hover zoom inside `overflow:hidden` (`.img-frame`/`.img-zoom`); full-bleed only for hero + section breaks.
- **Hairlines everywhere:** section dividers, spec rows (`26 m² · Sleeps 2 · Kitchenette`), fact tables.
- **Prices:** quiet — "From ₹6,500 per night" in small text; never a price-first card.
- CTA vocabulary: *Reserve, Check availability, Discover* — never "Book Now!".

## Signature moves

1. **The Descent** — homepage walks downhill: suite (60 m) → pool (30 m) → full-bleed sand, with a desktop altitude rail ticking to sea level.
2. **Distances band** — real facts in tracked caps between hairlines: `PALOLEM BEACH — 1 KM · COLOMB BAY — 1.8 KM …`
3. **Slim availability bar** on the hero base (Check-in / Check-out / Guests / Check availability) — hairline, translucent night, → `/book`.
4. **Lamplit sign** (`sign-lamplight.jpg`) as the reservations-band image; facade in "the house" section.

## Components added 2026-09-05

- **Mobile sheet** — the menu is a Radix Dialog sliding from the right on `--ease-drawer` (420ms in / 300ms out); focus-trapped, Esc closes.
- **Reserve bar** — phones only; hairline night strip (WhatsApp | Check availability) that rises after the first screen, 300ms `--ease-out`.
- **Lightbox** — Radix Dialog, scale .96 + opacity 250ms; arrow keys; used on room pages, `/the-house`, `/gallery`.
- **FAQ accordion** — Radix Accordion, hairline rows, plus-to-minus, 240ms (the only height animation).
- **Spec rows** (`.spec-row`) — term left / detail right between hairlines, everywhere a fact table appears.
- **Availability bar** — the hero strip carries real date inputs + guests and hands off to `/book`.
- **Page hero** — inner pages open with breadcrumbs → kicker → title → intro, ivory or photographic (night) register.
- shadcn/ui pattern: Radix primitives via `radix-ui`, `cn()` in `src/lib/utils.ts`, `components.json`; primitives styled to these tokens, never shadcn defaults.

## Added 2026-10-14

- **Photography:** Oct 2026 pro shoot + DJI stills lead every surface (`aerial-*`, `house-dusk*`, `pool-lamplit*`, `premium-room-*`, `balcony-room-*`, `reception`, `entrance`, `driveway`, `approach`). Raw originals live in `_media_raw/` (gitignored); exports are 2400px mozjpeg q80, metadata (drone GPS) stripped.
- **Hill film** (`HillFilm`) — the Descent's sea-level finale is a 31s graded drone cut (house → Palolem bay), muted loop, `preload="none"`, plays only while ≥25% on screen, never autoplays under reduced motion; translucent `.film-toggle` chip for pause (WCAG 2.2.2). 1600px / 960px sources via `<source media>`.
- **WhatsApp reserve card** — room pages reserve by WhatsApp only (no OTA buttons); optional dates + guests are written into the opening message. `.stepper` (scale .94 press) and `.estimate` (`@starting-style` fade).
- **Admin** — tabbed (`Requests / Rates / Blocked dates`, `.admin-tab`), all on the site tokens. `/admin/rates` rate cards show the live "From ₹ / night" line, dirty-state Save + Undo, and revalidate every page on save.
- Gotcha: `.field`/`.btn` are unlayered CSS, so they beat Tailwind utilities (which live in `@layer utilities`) — override their padding with `style`, not `pl-*`.

## Motion

Slow, subtle, felt-not-seen: 300ms–1.1s, `cubic-bezier(0.23,1,0.32,1)`. Hero: word-mask rise + slow zoom-settle. Scroll reveals arm **only after the user's first scroll** (headless renderers/crawlers always see full content); clip-unveils for imagery; no parallax gimmicks, no bounce, no magnetic buttons. Native scrolling only — no smooth-scroll library (Lenis was removed 2026-09-05: it fought skip links, anchors and scroll restoration). Full per-component `prefers-reduced-motion` fallbacks, never a global duration override.

## Layout

Max width 1440px, `px-5 sm:px-10`. Alternating rhythm: full-bleed image → asymmetric 7/5 image-text pairs → stone band → night interlude. Section padding ~7–9rem desktop. Footer = night block with tracked-caps column headers.
