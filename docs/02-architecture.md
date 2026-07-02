# Architecture

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15+ (App Router, TypeScript)** | RSC for fast static-ish marketing pages, server actions for secure booking writes, first-class Vercel deploy |
| Styling | **Tailwind CSS v4** | Design tokens as CSS variables, fast iteration |
| Animation | **motion** (Framer Motion) + **Lenis** | Scroll-driven reveals, layout animations, smooth scroll |
| Database | **Supabase** (Postgres + Auth) | RLS security model, free tier, SQL migrations in repo |
| Email | **Resend** (optional, env-gated) | Booking notifications; site fully functional without it |
| Validation | **Zod** | Shared schema between client form and server action |
| Hosting | **Vercel** | Owner already has the domain; zero-config CI from git |

## Repository layout

```
d:\Palolem Heights\            ← git repo root
├── docs/                      ← this documentation
├── Palolem heights old/       ← archived HTTrack mirror (gitignored)
└── web/                       ← the Next.js app (Vercel root directory = web)
    ├── public/images/         ← curated photos from the old site, renamed
    ├── supabase/migrations/   ← numbered .sql files, the schema source of truth
    ├── src/
    │   ├── app/               ← routes
    │   │   ├── (site)/        ← public pages (home, rooms, book, contact…)
    │   │   ├── admin/         ← owner dashboard (auth-gated)
    │   │   └── api/           ← route handlers if needed
    │   ├── components/        ← ui/ (primitives), sections/ (page blocks), booking/
    │   ├── lib/               ← supabase clients, data access, availability, email
    │   └── content/           ← static marketing copy + seed room data (demo mode)
    └── .env.example           ← every env var documented
```

## Data flow

**Public reads (availability, room data):** Server components / route handlers call Supabase with the **anon key**. RLS permits: `room_types` select (active only), and the `get_availability` RPC. Raw `bookings` are never readable by anon — availability comes back as per-day unit counts, leaking nothing about guests.

**Booking creation:** Client form → Zod-validated **server action** → `create_booking` Postgres RPC (SECURITY DEFINER). The function takes an advisory lock per room type, re-checks capacity inside the transaction, inserts, and returns the booking ref. No service-role key needed for this path; abuse is limited by validation, a honeypot field, and an in-function rate check.

**Admin:** `/admin` uses Supabase Auth (email + password, owner account). Middleware guards the route group; RLS policies additionally check membership in `admin_users` — so even a leaked session token for a non-admin user reads nothing.

**Demo mode:** `lib/env.ts` exposes `isSupabaseConfigured`. When false (e.g., fresh clone, missing env), room data comes from `src/content/rooms.ts`, the calendar shows all dates available with a notice, and submitting a booking points the guest to WhatsApp instead. The site never crashes for want of env vars.

## Environment variables

| Var | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | anon key (safe: RLS enforced). The newer `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_…`) is also accepted |
| `RESEND_API_KEY` | server only | optional — booking emails |
| `BOOKING_NOTIFY_EMAIL` | server only | owner's inbox for new-request alerts |
| `NEXT_PUBLIC_SITE_URL` | public | canonical URL for emails/OG |

**The service-role key is deliberately not used anywhere.** Admin writes run under the owner's authenticated session and are enforced by RLS (`is_admin()`); guest booking writes go through the `SECURITY DEFINER` RPC. There is no privileged key to leak.
