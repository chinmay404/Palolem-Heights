-- Palolem Heights · 001 schema
-- Tables, constraints, indexes. Run first.

create extension if not exists btree_gist;

-- ── room_types ──────────────────────────────────────────────────────────────
create table public.room_types (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name           text not null check (char_length(name) <= 80),
  tagline        text check (char_length(tagline) <= 160),
  description    text check (char_length(description) <= 2000),
  base_price_inr integer not null check (base_price_inr > 0),
  max_guests     integer not null default 2 check (max_guests between 1 and 10),
  total_units    integer not null default 1 check (total_units between 0 and 50),
  size_label     text check (char_length(size_label) <= 40),
  features       jsonb not null default '[]'::jsonb,
  images         jsonb not null default '[]'::jsonb,
  sort_order     integer not null default 0,
  active         boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ── bookings ────────────────────────────────────────────────────────────────
-- stay is half-open [check_in, check_out): checkout day is free for the next guest.
create table public.bookings (
  id                 uuid primary key default gen_random_uuid(),
  ref                text not null unique check (ref ~ '^PH-[A-Z2-9]{6}$'),
  room_type_id       uuid not null references public.room_types(id),
  check_in           date not null,
  check_out          date not null,
  stay               daterange generated always as (daterange(check_in, check_out, '[)')) stored,
  guests             integer not null check (guests >= 1),
  guest_name         text not null check (char_length(guest_name) between 1 and 120),
  guest_email        text not null check (char_length(guest_email) <= 254 and guest_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  guest_phone        text check (char_length(guest_phone) <= 32),
  guest_country      text check (char_length(guest_country) <= 80),
  special_requests   text check (char_length(special_requests) <= 2000),
  status             text not null default 'pending'
                     check (status in ('pending','confirmed','declined','cancelled','completed')),
  total_amount_inr   integer not null check (total_amount_inr >= 0),
  payment_status     text not null default 'pay_at_property'
                     check (payment_status in ('pay_at_property','paid','refunded')),
  client_fingerprint text check (char_length(client_fingerprint) <= 64),
  admin_note         text check (char_length(admin_note) <= 2000),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  constraint bookings_dates_valid check (check_out > check_in)
);

create index bookings_room_stay_idx  on public.bookings using gist (room_type_id, stay);
create index bookings_status_idx     on public.bookings (status, created_at desc);
create index bookings_fingerprint_idx on public.bookings (client_fingerprint, created_at);
create index bookings_email_idx      on public.bookings (guest_email);

-- ── blocked_dates ───────────────────────────────────────────────────────────
-- room_type_id NULL ⇒ whole property blocked. span is inclusive [start, end].
create table public.blocked_dates (
  id           uuid primary key default gen_random_uuid(),
  room_type_id uuid references public.room_types(id) on delete cascade,
  start_date   date not null,
  end_date     date not null,
  span         daterange generated always as (daterange(start_date, end_date, '[]')) stored,
  reason       text check (char_length(reason) <= 300),
  created_at   timestamptz not null default now(),
  constraint blocked_dates_valid check (end_date >= start_date)
);

create index blocked_dates_span_idx on public.blocked_dates using gist (span);

-- ── admin_users ─────────────────────────────────────────────────────────────
-- A Supabase Auth user has admin powers only if a row exists here.
-- Rows are inserted manually during setup (see docs/06-deployment-runbook.md).
create table public.admin_users (
  user_id      uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  created_at   timestamptz not null default now()
);

-- ── updated_at maintenance ──────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger room_types_updated_at before update on public.room_types
  for each row execute function public.set_updated_at();
create trigger bookings_updated_at before update on public.bookings
  for each row execute function public.set_updated_at();

-- Future (v2, not applied): seasonal pricing table
--   rate_calendar(room_type_id, span daterange, price_inr int)
--   create_booking() would sum per-night rates instead of base_price_inr * nights.
