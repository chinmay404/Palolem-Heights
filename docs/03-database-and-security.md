# Database & Security

Schema lives in `web/supabase/migrations/*.sql` — those files are the source of truth; this doc explains the design.

## Tables

### `room_types`
One row per bookable category (v1: Premium Room, Premium Room with Balcony).

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `slug` | text unique | `premium-room`, `premium-balcony-room` |
| `name`, `tagline`, `description` | text | display copy |
| `base_price_inr` | int | per night. **Placeholder until owner confirms** |
| `max_guests` | int | |
| `total_units` | int | how many physical rooms of this type. **Placeholder** |
| `size_label` | text | e.g. "28 m²" |
| `features` | jsonb | `["Kitchenette", "AC", …]` |
| `images` | jsonb | ordered array of `/images/...` paths |
| `sort_order`, `active` | | |

### `bookings`

| Column | Type | Notes |
|---|---|---|
| `id` uuid PK, `ref` text unique | | `ref` is the guest-facing code, e.g. `PH-K3F7QA` |
| `room_type_id` | uuid FK | |
| `check_in`, `check_out` | date | `CHECK (check_out > check_in)`; nights = `check_out - check_in` |
| `stay` | daterange (generated) | `[check_in, check_out)` — half-open, so back-to-back bookings don't collide |
| `guests` | int | `CHECK (guests >= 1)` |
| `guest_name/email/phone/country` | text | |
| `special_requests` | text | |
| `status` | text | `pending → confirmed / declined`; also `cancelled`, `completed` |
| `total_amount_inr` | int | snapshot of price × nights at booking time |
| `payment_status` | text | `pay_at_property` (v1 default) — ready for `paid`, `refunded` when a gateway is added |
| `client_fingerprint` | text | salted hash of IP, for rate limiting only |
| `admin_note`, timestamps | | |

### `blocked_dates`
Owner-blocked ranges. `room_type_id` nullable — NULL means whole property (e.g., monsoon closure).

### `admin_users`
`user_id uuid PK → auth.users`. A Supabase Auth user only gets admin powers if a row exists here. Inserted manually once during setup (runbook step).

## Availability logic

Available units for a room type on day *d*:

```
total_units
  − count(bookings where status IN ('pending','confirmed') AND stay @> d)
  − (blocked for that room type or property-wide on d ? total_units : 0)
```

Pending bookings **hold inventory** — two guests can't request the last room for the same night. Declining/cancelling releases it.

## Concurrency: no double-booking

Capacity is enforced in Postgres, not JavaScript. `create_booking()` (SECURITY DEFINER):

1. `pg_advisory_xact_lock(hashtext(room_type_id::text))` — serialises writes per room type
2. Re-checks capacity for **every night** of the requested range inside the lock
3. Validates: dates in future, ≤ 30 nights, ≤ 550 days ahead, guests ≤ max_guests
4. Rate check: ≥ 4 requests from the same `client_fingerprint` within an hour → rejected
5. Inserts with a generated unique `ref` and returns `{ ref, total_amount_inr }`

Two simultaneous submissions for the last unit: the lock serialises them; the second sees zero capacity and gets a clean "no longer available" error.

## Row-Level Security

RLS is **enabled on every table**. Policy summary:

| Table | anon | authenticated admin |
|---|---|---|
| `room_types` | SELECT where `active` | ALL |
| `bookings` | none (RPC only) | ALL |
| `blocked_dates` | none (availability via RPC) | ALL |
| `admin_users` | none | SELECT own row |

"Authenticated admin" = `EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())`, wrapped in a `SECURITY DEFINER` helper `is_admin()` to avoid recursive RLS.

Public functions: `get_availability(slug, from, to)` returns `(day, available_units)` — no guest data. `get_booking_by_ref(ref, email)` requires **both** the ref and the matching guest email, returns a single sanitized row (status page lookup). Both `SECURITY DEFINER` with pinned `search_path`.

## Threat model quick-check

- **Leaked anon key** — by design public; RLS limits it to active room data + the two RPCs.
- **Booking spam** — honeypot field (server action drops silently), fingerprint rate limit in-function, Zod length caps. Escalation path: Cloudflare Turnstile (documented, not installed).
- **Guest data exposure** — bookings unreadable to anon; status lookup needs ref + email pair; availability endpoint returns counts only.
- **Admin takeover** — auth session alone is insufficient (needs `admin_users` row); service-role key never leaves the server; `/admin` also gated by middleware.
- **SQL injection** — all access via supabase-js parameterised calls / typed RPC args.
