# Design Spec — Palolem Heights Website Rebuild

**Date:** 2026-07-02 · **Status:** Approved direction (owner gave green light to build; placeholders flagged in [07-decisions-and-assumptions.md](../07-decisions-and-assumptions.md))

## Problem

The existing site is a generic WordPress/Elementor template: no booking capability (guests are bounced to WhatsApp, Booking.com, or MakeMyTrip), no prices, dated visuals, placeholder-grade copy in places (e.g., `contact@info.com`). Every OTA booking costs 15–20% commission. The target market is international travellers visiting Palolem Beach, who expect a polished direct-booking experience.

## Goals

1. **Direct bookings** — a real booking system with live availability, so the site earns its keep instead of routing guests to commission-charging OTAs.
2. **Premium first impression** — design quality that signals "this place is well run" to foreign guests: editorial typography, restrained palette, fluid animation, fast loads.
3. **Owner independence** — an admin dashboard where the owner manages bookings, blocks dates, and adjusts prices without touching code.
4. **Security by default** — Supabase with row-level security everywhere; no secrets in the client; booking writes only through a validated, atomic server path.

## Non-goals (v1)

- Online payment collection (schema is ready; needs owner's Razorpay/Stripe account — see decisions doc)
- Multi-language content (English only; audience is international but English-fluent)
- CMS for marketing copy (copy lives in code; rooms/prices live in the database)
- Reviews/testimonials engine (future)

## Approach chosen

**Custom Next.js app + Supabase**, not a website builder or hotel-SaaS:

- *Considered: stay on WordPress + booking plugin.* Rejected — perpetuates the template look, plugin security burden, no design control.
- *Considered: hotel SaaS (Little Hotelier, Sirvoy…).* Rejected — monthly cost, generic booking widget breaks the premium feel; overkill for a 2-room-type property.
- *Chosen: Next.js on Vercel + Supabase.* Full design control, zero fixed cost at this traffic level (both have generous free tiers), owner already owns the domain, and the booking logic for a small property is simple enough to own outright.

## Scope

### Public site
- **Home** — full-screen cinematic hero, story/intro, room teasers, amenities, location & experiences (beach distances), gallery, CTA band
- **Rooms** — `/rooms` index + `/rooms/[slug]` detail pages (Premium Room, Premium Room with Balcony) with photo galleries, feature lists, price-from, embedded booking widget
- **Booking** — `/book` flow: dates → room → guest details → request submitted → `/booking/[ref]` status page
- **Experiences** — `/experiences`: South Goa guide (Palolem, Colomb, Patnem beaches, wildlife sanctuary, fort) — content that sells the location to foreigners
- **Contact** — `/contact`: form, WhatsApp, phone, map, address
- **Legal** — `/privacy`, `/terms` (rewritten from old site's policies)

### Booking system (the minimum requirement, done properly)
- Live availability calendar per room type (bookings + blocked dates + unit count)
- Atomic booking creation via a Postgres function (no double-booking race)
- Human-readable booking reference (e.g., `PH-K3F7QA`), status lookup page
- Email notifications (env-gated via Resend) + WhatsApp fallback everywhere

### Admin (`/admin`, Supabase Auth)
- Pending requests inbox — confirm / decline with one click
- Upcoming stays list + occupancy calendar
- Block/unblock date ranges (maintenance, personal use)
- Edit room prices and unit counts

## Design direction

Premium-minimal, editorial, warm. Not a template. Full direction in [01-brand-and-design-system.md](../01-brand-and-design-system.md). Key moves: oversized serif display type (Fraunces), deep palm green + warm sand palette, smooth scrolling with scroll-driven image reveals, subtle parallax and grain, tasteful WebGL/3D accents in the hero. The drone shot of Palolem Beach is the hero asset; room photos appear in controlled crops with color treatment, never full-bleed (they're decent, not luxury-grade).

## Architecture summary

Next.js App Router (RSC + server actions) on Vercel. Supabase Postgres behind RLS; public reads via anon key limited to safe data; booking creation via `SECURITY DEFINER` RPC with an advisory lock; admin gated by Supabase Auth + `admin_users` table. Site degrades gracefully to demo mode (seed data + WhatsApp booking fallback) when Supabase env vars are absent. Details in [02-architecture.md](../02-architecture.md) and [03-database-and-security.md](../03-database-and-security.md).

## Success criteria

- `npm run build` passes; Lighthouse performance ≥ 90 on home page
- A guest can complete a booking request end-to-end and see a confirmation reference
- Double-booking is impossible under concurrent submissions (enforced in Postgres, not JS)
- Owner can confirm a booking and block dates from a phone browser
- Site deploys to Vercel with documented env vars only
