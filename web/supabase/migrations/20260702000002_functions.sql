-- Palolem Heights · 002 functions
-- Public RPC surface (availability, booking creation, status lookup) + admin helper.
--
-- The three public functions are SECURITY DEFINER by design: they are the ONLY
-- write/read path anon users get to bookings, with all validation inside the
-- function and a pinned empty search_path. Grants are locked down in 003.

-- ── is_admin ────────────────────────────────────────────────────────────────
-- SECURITY DEFINER so RLS policies can consult admin_users without recursive RLS.
-- Reveals nothing about other users: answers only for the calling uid.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

-- ── get_availability ────────────────────────────────────────────────────────
-- Per-day available unit counts for a room type. Leaks no guest data.
create or replace function public.get_availability(p_slug text, p_from date, p_to date)
returns table (day date, available_units integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_room public.room_types%rowtype;
begin
  if p_from is null or p_to is null or p_to <= p_from then
    raise exception 'INVALID_RANGE';
  end if;
  if p_to - p_from > 400 then
    raise exception 'RANGE_TOO_LARGE';
  end if;

  select * into v_room from public.room_types where slug = p_slug and active;
  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;

  return query
  select
    d::date as day,
    greatest(0,
      v_room.total_units
      - coalesce((
          select count(*)::int from public.bookings b
          where b.room_type_id = v_room.id
            and b.status in ('pending','confirmed')
            and b.stay @> d::date
        ), 0)
      - case when exists (
          select 1 from public.blocked_dates bd
          where (bd.room_type_id = v_room.id or bd.room_type_id is null)
            and bd.span @> d::date
        ) then v_room.total_units else 0 end
    ) as available_units
  from generate_series(p_from::timestamp, (p_to - 1)::timestamp, interval '1 day') d;
end $$;

-- ── create_booking ──────────────────────────────────────────────────────────
-- Atomic request-to-book. Advisory lock per room type serialises concurrent
-- submissions; capacity is re-checked inside the lock, so double-booking is
-- impossible regardless of what the client saw.
create or replace function public.create_booking(
  p_slug             text,
  p_check_in         date,
  p_check_out        date,
  p_guests           integer,
  p_guest_name       text,
  p_guest_email      text,
  p_guest_phone      text default null,
  p_guest_country    text default null,
  p_special_requests text default null,
  p_fingerprint      text default null
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_room   public.room_types%rowtype;
  v_nights integer;
  v_day    date;
  v_ref    text;
  v_recent integer;
begin
  p_guest_name  := btrim(coalesce(p_guest_name, ''));
  p_guest_email := lower(btrim(coalesce(p_guest_email, '')));

  select * into v_room from public.room_types where slug = p_slug and active;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;

  if p_check_in is null or p_check_out is null then raise exception 'INVALID_DATES'; end if;
  v_nights := p_check_out - p_check_in;
  if v_nights < 1 then raise exception 'INVALID_DATES'; end if;
  if v_nights > 30 then raise exception 'STAY_TOO_LONG'; end if;
  if p_check_in < current_date then raise exception 'DATES_IN_PAST'; end if;
  if p_check_in > current_date + 550 then raise exception 'TOO_FAR_AHEAD'; end if;
  if p_guests is null or p_guests < 1 or p_guests > v_room.max_guests then
    raise exception 'INVALID_GUESTS';
  end if;
  if p_guest_name = '' or p_guest_email = '' then raise exception 'MISSING_DETAILS'; end if;

  -- rate limit: max 4 requests/hour per client fingerprint
  if p_fingerprint is not null then
    select count(*) into v_recent
    from public.bookings
    where client_fingerprint = p_fingerprint
      and created_at > now() - interval '1 hour';
    if v_recent >= 4 then raise exception 'RATE_LIMITED'; end if;
  end if;

  -- duplicate guard: same email + room + check-in while still pending
  if exists (
    select 1 from public.bookings
    where guest_email = p_guest_email
      and room_type_id = v_room.id
      and check_in = p_check_in
      and status = 'pending'
  ) then
    raise exception 'DUPLICATE_REQUEST';
  end if;

  perform pg_advisory_xact_lock(hashtext(v_room.id::text));

  for v_day in
    select generate_series(p_check_in::timestamp, (p_check_out - 1)::timestamp, interval '1 day')::date
  loop
    if exists (
      select 1 from public.blocked_dates bd
      where (bd.room_type_id = v_room.id or bd.room_type_id is null)
        and bd.span @> v_day
    ) then
      raise exception 'UNAVAILABLE';
    end if;
    if (
      select count(*) from public.bookings b
      where b.room_type_id = v_room.id
        and b.status in ('pending','confirmed')
        and b.stay @> v_day
    ) >= v_room.total_units then
      raise exception 'UNAVAILABLE';
    end if;
  end loop;

  -- guest-facing reference; alphabet avoids 0/O/1/I/L lookalikes
  loop
    select 'PH-' || string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', (floor(random() * 31))::int + 1, 1), '')
      into v_ref
      from generate_series(1, 6);
    exit when not exists (select 1 from public.bookings where ref = v_ref);
  end loop;

  insert into public.bookings (
    ref, room_type_id, check_in, check_out, guests,
    guest_name, guest_email, guest_phone, guest_country,
    special_requests, total_amount_inr, client_fingerprint
  ) values (
    v_ref, v_room.id, p_check_in, p_check_out, p_guests,
    p_guest_name, p_guest_email, nullif(btrim(coalesce(p_guest_phone,'')), ''), nullif(btrim(coalesce(p_guest_country,'')), ''),
    nullif(btrim(coalesce(p_special_requests,'')), ''), v_room.base_price_inr * v_nights, p_fingerprint
  );

  return jsonb_build_object(
    'ref', v_ref,
    'room_name', v_room.name,
    'check_in', p_check_in,
    'check_out', p_check_out,
    'nights', v_nights,
    'total_amount_inr', v_room.base_price_inr * v_nights
  );
end $$;

-- ── get_booking_by_ref ──────────────────────────────────────────────────────
-- Status lookup requires BOTH the ref and the matching guest email.
-- Returns a sanitized subset; null if no match (no oracle for refs).
create or replace function public.get_booking_by_ref(p_ref text, p_email text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_result jsonb;
begin
  select jsonb_build_object(
    'ref', b.ref,
    'status', b.status,
    'check_in', b.check_in,
    'check_out', b.check_out,
    'nights', b.check_out - b.check_in,
    'guests', b.guests,
    'guest_name', b.guest_name,
    'room_name', rt.name,
    'room_slug', rt.slug,
    'total_amount_inr', b.total_amount_inr,
    'payment_status', b.payment_status,
    'created_at', b.created_at
  )
  into v_result
  from public.bookings b
  join public.room_types rt on rt.id = b.room_type_id
  where b.ref = upper(btrim(coalesce(p_ref, '')))
    and b.guest_email = lower(btrim(coalesce(p_email, '')));

  return v_result; -- null when not found
end $$;
