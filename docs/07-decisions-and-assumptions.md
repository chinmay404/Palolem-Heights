# Decisions & Assumptions

Decisions taken autonomously during the 2026-07-02 rebuild, with rationale. **Items marked ⚠️ need the owner's confirmation** — all are editable without code changes or with trivial ones.

## Decisions

### D1 — Request-to-book, not instant payment (v1)
Online payments need the owner's own payment-gateway account (Razorpay KYC or invite-only Stripe India) and API keys — impossible to set up on the owner's behalf. Request-to-book matches current WhatsApp-driven operations, still enforces real availability, and converts better than "no booking at all". The `bookings` table already carries `payment_status` / `total_amount_inr`, so adding Razorpay later is: add checkout step → mark `paid` via webhook → auto-confirm. No schema change.

### D2 — Prices and inventory live in the database, not code
The old site published no prices. Rather than block, seed data ships with placeholder rates the owner edits in `/admin` (or Supabase Studio). Marketing copy, by contrast, stays in code — it changes rarely and benefits from design-controlled typesetting.

### D3 — Repo root is `d:\Palolem Heights`, app in `web/`
Keeps `docs/` version-controlled beside the app. The old mirror stays untouched and gitignored. On Vercel set **Root Directory = `web`**.

### D4 — Premium feel via typography/motion, not stock photos
Room photography is mid-range; no stock images are added (they read as fake to seasoned travellers). Design leans on type, color, and motion; photos appear in controlled crops. A pro photo shoot is the single highest-ROI content upgrade (list in [05-content-inventory.md](05-content-inventory.md)).

### D5 — Pending requests hold inventory
Prevents the awkward "two guests approved for one room" scenario at the cost of a pending request temporarily blocking a night. Owner should confirm/decline within 24h; stale pending bookings are visible in admin.

### D6 — English only, INR pricing
The audience is international but Palolem's visitors book in English; INR is what they legally pay. i18n and currency hints are future work, not v1 complexity.

## ⚠️ Placeholders awaiting owner confirmation

| # | Placeholder | Where to change |
|---|---|---|
| A1 | **Premium Room: ₹4,500/night** | `/admin` → Rooms, or seed migration |
| A2 | **Premium Room with Balcony: ₹6,500/night** | same |
| A3 | **Unit counts: 6 Premium, 4 Balcony** — total 10 rooms, a guess | same |
| A4 | **Max guests: 2 per room (+child note in copy)** | same |
| A5 | Breakfast included in rate (old site implies it) | copy in `src/content/` |
| A6 | Check-in 12:00–23:00 / out 11:00 carried over from old terms | copy |
| A7 | Email `info@palolemheights.com` is live and monitored | — |
| A8 | WhatsApp number is 7387761163 for bookings | `src/content/site.ts` |

## Future roadmap (explicitly out of v1)

1. **Online payments** — Razorpay (supports international cards, UPI): checkout on confirm, webhook → `payment_status='paid'`
2. **Cloudflare Turnstile** on the booking form if spam appears
3. **iCal sync** with Booking.com/MMT to prevent OTA double-bookings (currently manual via blocked dates)
4. **Reviews** — curated guest quotes table + Google Reviews link
5. **Pro photography** + `next/image` blur placeholders regenerated
6. Seasonal pricing (rate calendar table — schema note in migration comments)

## Added 2026-09-05

| # | Placeholder | Where to change |
|---|---|---|
| A9 | `site.geo` lat/lng is approximate | `src/content/site.ts` |
| A10 | Explore distances/times are rounded; Butterfly Beach, Galgibaga, Chaudi, Cotigao, Netravali values are from general knowledge, not measured | `src/content/explore.ts` |
| A11 | Airport/station times in `arrival.ts` are typical daytime estimates | `src/content/arrival.ts` |
| A12 | FAQ states "backup power for essentials", "pool not heated", "UPI accepted" — confirm | `src/content/faq.ts` |
| A13 | Supabase host in `.env.local` (`azmlcsntljjdbgonrvok.supabase.co`) does not resolve as of 2026-09-05 — project paused/deleted or URL changed; site runs in demo fallback until fixed | Supabase dashboard → `.env.local` |

### D7 — Reveals fail open
Scroll reveals hide only what is fully below the fold at the user's first scroll, and any element the viewport has already passed is shown immediately. Smooth-scroll libraries (Lenis) and anchor jumps otherwise leave content invisible.

## Added 2026-09-05 (redesign + SEO + content pages)

### D7 — Native scrolling, no Lenis
Lenis fought programmatic scrolls (skip link, anchors, scroll restoration) and hijacks the most frequent action on the page. Removed; scroll-linked effects use Motion's `useScroll` on native scroll.

### D8 — shadcn/ui pattern, not shadcn look
Radix primitives (`radix-ui`), `cn()` and `components.json` are in place so future components can be added with the CLI, but every primitive is styled to DESIGN.md tokens. Accordion (FAQ), Dialog (lightbox, mobile sheet).

### D9 — No fabricated social proof
The reviews band links to Booking.com and Google. Real quotes go in only with the guest's permission.

### D10 — Content in code, keyed by slug
`explore.ts`, `faq.ts`, `arrival.ts`: one object drives page, sitemap, footer and structured data. Room photos in code are merged with DB photos so new images show before the DB row is edited.

## ⚠️ New placeholders awaiting owner confirmation

| # | Placeholder | Where |
|---|---|---|
| B1 | Map pin `site.geo` (approximate) | `src/content/site.ts` |
| B2 | Distances/times on `/explore/*` and `/getting-here` are rounded from maps — verify | `src/content/explore.ts`, `arrival.ts` |
| B3 | Ten suites (6 + 4) stated on `/the-house` and home | `HouseIntro.tsx`, `the-house/page.tsx` |
| B4 | Pool "partly covered, lit in season, guests only", breakfast contents, pickup service, backup power | `faq.ts`, `Amenities.tsx`, `the-house/page.tsx` |
| B5 | Kitchenette includes a hob | `faq.ts`, `the-house/page.tsx` |
| B6 | Payment accepts UPI/cards | `seo.ts` Hotel schema, room page |
