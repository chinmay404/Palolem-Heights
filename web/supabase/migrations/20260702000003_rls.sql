-- Palolem Heights · 003 row-level security + grants
--
-- Note (Supabase, April 2026+): new tables in `public` are no longer
-- automatically exposed to the Data API — role grants below are required,
-- and the `public` schema must be listed under Settings → Data API →
-- Exposed schemas (it is by default).

-- ── enable RLS everywhere ───────────────────────────────────────────────────
alter table public.room_types    enable row level security;
alter table public.bookings      enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.admin_users   enable row level security;

-- ── room_types ──────────────────────────────────────────────────────────────
-- Anyone may read active room types (marketing pages).
create policy "anyone reads active room types"
  on public.room_types for select
  to anon, authenticated
  using (active);

-- Admins manage everything (including inactive rows).
create policy "admins read all room types"
  on public.room_types for select
  to authenticated
  using (public.is_admin());

create policy "admins update room types"
  on public.room_types for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins insert room types"
  on public.room_types for insert
  to authenticated
  with check (public.is_admin());

-- ── bookings ────────────────────────────────────────────────────────────────
-- No anon policies: guests create via create_booking() RPC and look up via
-- get_booking_by_ref() RPC only. Raw table is admin-only.
create policy "admins read bookings"
  on public.bookings for select
  to authenticated
  using (public.is_admin());

create policy "admins update bookings"
  on public.bookings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ── blocked_dates ───────────────────────────────────────────────────────────
create policy "admins read blocks"
  on public.blocked_dates for select
  to authenticated
  using (public.is_admin());

create policy "admins insert blocks"
  on public.blocked_dates for insert
  to authenticated
  with check (public.is_admin());

create policy "admins delete blocks"
  on public.blocked_dates for delete
  to authenticated
  using (public.is_admin());

-- ── admin_users ─────────────────────────────────────────────────────────────
-- Members may see their own row (used by the app to verify admin status).
-- No insert/update/delete policies: rows are managed via the SQL editor.
create policy "read own admin row"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));

-- ── role grants (table level) ───────────────────────────────────────────────
grant usage on schema public to anon, authenticated;

grant select on public.room_types to anon, authenticated;
grant update, insert on public.room_types to authenticated;

grant select, update on public.bookings to authenticated;
grant select, insert, delete on public.blocked_dates to authenticated;
grant select on public.admin_users to authenticated;

-- ── function grants ─────────────────────────────────────────────────────────
-- Postgres grants EXECUTE to PUBLIC by default; revoke first, then grant
-- exactly what each role needs.
revoke all on function public.is_admin() from public;
revoke all on function public.get_availability(text, date, date) from public;
revoke all on function public.create_booking(text, date, date, integer, text, text, text, text, text, text) from public;
revoke all on function public.get_booking_by_ref(text, text) from public;
revoke all on function public.set_updated_at() from public;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.get_availability(text, date, date) to anon, authenticated;
grant execute on function public.create_booking(text, date, date, integer, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.get_booking_by_ref(text, text) to anon, authenticated;
