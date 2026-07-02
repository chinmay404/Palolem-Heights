# Deployment Runbook

From zero to live site. Total time ≈ 30 minutes. Prereqs: GitHub account, Supabase account, Vercel account, the domain (already owned).

## 1. Supabase project

1. [supabase.com](https://supabase.com) → New project (region: `ap-south-1` Mumbai — closest to Goa; guests worldwide hit Vercel's CDN, only booking calls reach the DB).
2. SQL Editor → run each file in `web/supabase/migrations/` **in filename order** (paste & run). This creates tables, functions, RLS policies, role grants, and seed rooms. (Since April 2026 new tables aren't auto-exposed to the Data API — the grants in migration 003 handle that; just confirm `public` is listed under Settings → Data API → Exposed schemas, which is the default.)
3. Authentication → Users → *Add user* → owner email + strong password (this is the `/admin` login). **Disable public signups**: Authentication → Sign In / Up → turn off "Allow new users to sign up".
4. Grant admin: SQL Editor →
   ```sql
   insert into public.admin_users (user_id, display_name)
   select id, 'Owner' from auth.users where email = 'OWNER_EMAIL_HERE';
   ```
5. Project Settings → API: copy **Project URL**, **anon key**, **service_role key**.

## 2. Adjust real data

In Supabase Studio → Table Editor → `room_types`: set real `base_price_inr`, `total_units`, `max_guests` (see placeholders ⚠️ in [07-decisions-and-assumptions.md](07-decisions-and-assumptions.md)). Or do it later from `/admin`.

## 3. Push to GitHub

```bash
cd "d:\Palolem Heights"
git remote add origin https://github.com/<you>/palolem-heights.git
git push -u origin main
```

## 4. Vercel

1. vercel.com → Add New Project → import the repo.
2. **Root Directory: `web`** (critical). Framework auto-detects Next.js.
3. Environment variables (all environments):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon key (or the newer `sb_publishable_…` key via `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
   - `NEXT_PUBLIC_SITE_URL` = `https://palolemheights.com`
   - optional email: `RESEND_API_KEY`, `BOOKING_NOTIFY_EMAIL` = owner inbox
   - (no service-role key needed — the app never uses it)
4. Deploy. Then Project → Settings → Domains → add `palolemheights.com` + `www` → follow the DNS instructions at your registrar (A record `76.76.21.21` / CNAME `cname.vercel-dns.com`).

## 5. Email (optional but recommended)

1. [resend.com](https://resend.com) → add domain `palolemheights.com` → set the DKIM/SPF DNS records they give you.
2. Create API key → add `RESEND_API_KEY` in Vercel → redeploy.
3. Without this, bookings still work; guests see the ref on screen and the owner checks `/admin`.

## 6. Smoke test (after every deploy)

- [ ] Home loads, hero animates, images crisp
- [ ] `/rooms/premium-room` calendar disables a date you block in admin
- [ ] Submit a test booking → ref shown → appears in `/admin` inbox
- [ ] Confirm it in admin → status page `/booking/lookup` reflects it
- [ ] `/admin` unreachable when logged out
- [ ] Lighthouse (mobile) ≥ 90 performance on `/`

## Local development

```bash
cd web
cp .env.example .env.local   # fill in Supabase values, or leave empty for demo mode
npm install
npm run dev
```

## Maintenance notes

- **Migrations**: never edit applied SQL files; add a new numbered file, run it in the SQL editor, commit.
- **Backups**: Supabase free tier keeps daily backups 7 days; export `bookings` to CSV monthly (Table Editor → export) in season.
- **OTA overlap**: when a Booking.com/MMT reservation lands, block those dates in `/admin` immediately (until iCal sync is built).
