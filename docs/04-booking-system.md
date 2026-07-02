# Booking System

## Model: request-to-book (v1)

The guest requests dates; the owner confirms within 24h; payment at the property. Chosen because it matches how the hotel already operates (WhatsApp-first), requires no payment-gateway onboarding, and still guarantees inventory correctness. See [07-decisions-and-assumptions.md](07-decisions-and-assumptions.md) for the upgrade path to instant booking with online payment.

## Guest flow

```
/rooms/[slug] or /book
   │  1. Pick dates on availability calendar (unavailable nights disabled)
   │  2. Pick room type + guest count → price summary (₹/night × nights)
   │  3. Details: name, email, phone/WhatsApp, country, requests
   │  4. Submit → server action → create_booking RPC
   ▼
/booking/[ref]   ← confirmation screen with the reference code
        "Request received — we confirm within 24 hours."
        + email to guest (if Resend configured) + WhatsApp link to chat
```

Status page is retrievable any time via ref + email (`/booking/lookup`).

## Booking states

```
            ┌──────────┐  owner confirms   ┌───────────┐  stay ends  ┌───────────┐
 guest ───▶ │ pending  │ ────────────────▶ │ confirmed │ ──────────▶ │ completed │
 submits    └──────────┘                   └───────────┘             └───────────┘
                 │  owner declines               │ owner/guest cancels
                 ▼                               ▼
            ┌──────────┐                   ┌───────────┐
            │ declined │                   │ cancelled │
            └──────────┘                   └───────────┘
```

- `pending` and `confirmed` both **hold inventory**.
- `declined` / `cancelled` release it immediately.
- `completed` is cosmetic (set by owner, or implied once `check_out` passes).

## Owner flow (`/admin`)

1. Email/password login (Supabase Auth). Non-admin accounts see nothing (RLS).
2. **Inbox** — pending requests, newest first: dates, room, guest, nights, amount, requests. One-tap Confirm / Decline (+ optional note). Triggers guest email when configured.
3. **Calendar** — month occupancy grid per room type: booked / pending / blocked.
4. **Blocks** — add/remove blocked ranges per room type or property-wide.
5. **Rooms** — edit nightly price, unit count, max guests. (Copy/photos stay in code by design.)

Everything is phone-friendly; the owner will run this from WhatsApp-adjacent mobile time.

## Edge cases handled

| Case | Behaviour |
|---|---|
| Two guests race for the last unit | Advisory lock in `create_booking`; loser gets "no longer available", calendar refreshes |
| Back-to-back stays (A leaves, B arrives same day) | Half-open `[check_in, check_out)` ranges — no false conflict |
| Same guest double-submits | Duplicate (email, room, check_in) pending request rejected in-function |
| Bot spam | Honeypot field; fingerprint rate limit (4/hr); length-capped fields |
| Supabase not configured | Demo mode: calendar informational, booking CTA falls back to WhatsApp deep link with pre-filled message |
| Email not configured | Booking still succeeds; owner sees it in admin; guest gets on-screen ref |
| Guest wants to change dates | v1: contact via WhatsApp/email with ref; owner cancels + guest rebooks |

## Emails (env-gated)

| Trigger | To | Content |
|---|---|---|
| Request created | guest | ref, dates, room, amount, "confirm within 24h", WhatsApp link |
| Request created | owner (`BOOKING_NOTIFY_EMAIL`) | full request + admin deep link |
| Confirmed / declined | guest | status, directions & check-in info on confirm |

All templates plain, branded, mobile-first HTML in `lib/email/`.
