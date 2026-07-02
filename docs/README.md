# Palolem Heights — Website Rebuild Documentation

Ground-up rebuild of [palolemheights.com](https://palolemheights.com) — a boutique hotel in Palolem, Canacona, South Goa. The old WordPress/Elementor site (archived in `Palolem heights old/`) is replaced by a custom Next.js application with a real booking system.

## Documents

| Doc | What it covers |
|---|---|
| [specs/2026-07-02-website-rebuild-design.md](specs/2026-07-02-website-rebuild-design.md) | Master design spec — goals, scope, approach |
| [01-brand-and-design-system.md](01-brand-and-design-system.md) | Brand direction, typography, color, motion language |
| [02-architecture.md](02-architecture.md) | Tech stack, project structure, data flow |
| [03-database-and-security.md](03-database-and-security.md) | Supabase schema, RLS policies, security model |
| [04-booking-system.md](04-booking-system.md) | Booking flow, states, availability logic, edge cases |
| [05-content-inventory.md](05-content-inventory.md) | All copy, facts, and images salvaged from the old site |
| [06-deployment-runbook.md](06-deployment-runbook.md) | Step-by-step: Supabase setup, Vercel deploy, domain, env vars |
| [07-decisions-and-assumptions.md](07-decisions-and-assumptions.md) | Why key decisions were made + placeholders the owner must confirm |

## The one-paragraph summary

**Stack:** Next.js (App Router, TypeScript) on Vercel · Supabase (Postgres + Auth) · Tailwind CSS · Motion (Framer Motion) animations. **Booking model (v1):** request-to-book — guests pick dates against live availability, submit a request, the owner confirms or declines from a private admin dashboard at `/admin`; payment happens at the property. The schema is payment-ready so online payments (Razorpay/Stripe) can be added later without rework. **Audience:** international travellers — the design is premium-minimal, editorial, motion-rich.

## Quick start (local dev)

```bash
cd web
npm install
npm run dev        # runs at http://localhost:3000, works without Supabase (demo mode)
```

To connect a real database, follow [06-deployment-runbook.md](06-deployment-runbook.md).
