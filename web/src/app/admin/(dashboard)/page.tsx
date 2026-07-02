import { createClient } from "@/lib/supabase/server";
import { BookingActions } from "@/components/admin/BookingActions";
import { BlockManager } from "@/components/admin/BlockManager";
import { RoomSettings } from "@/components/admin/RoomSettings";
import { formatDateShort, formatINR, toIsoDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type BookingRow = {
  id: string;
  ref: string;
  check_in: string;
  check_out: string;
  guests: number;
  guest_name: string;
  guest_email: string;
  guest_phone: string | null;
  guest_country: string | null;
  special_requests: string | null;
  status: string;
  total_amount_inr: number;
  created_at: string;
  room_types: { name: string } | null;
};

const STATUS_PILL: Record<string, string> = {
  pending: "bg-accent/25 text-ink-day",
  confirmed: "bg-primary/25 text-ink-day",
  declined: "bg-danger/15 text-danger",
  cancelled: "bg-surface-day text-muted-day",
  completed: "bg-surface-day text-muted-day",
};

function BookingCard({ b }: { b: BookingRow }) {
  return (
    <li className="rounded-xl border border-hairline-day p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted-day">{b.ref}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_PILL[b.status] ?? ""}`}
          >
            {b.status}
          </span>
        </div>
        <span className="text-sm font-semibold">
          {formatINR(b.total_amount_inr)}
        </span>
      </div>
      <p className="mt-2 text-sm">
        <strong>{b.guest_name}</strong>
        {b.guest_country ? (
          <span className="text-muted-day"> · {b.guest_country}</span>
        ) : null}
      </p>
      <p className="mt-1 text-sm text-muted-day">
        {b.room_types?.name ?? "Room"} · {formatDateShort(b.check_in)} →{" "}
        {formatDateShort(b.check_out)} · {b.guests} guest
        {b.guests === 1 ? "" : "s"}
      </p>
      <p className="mt-1 text-xs text-muted-day">
        {b.guest_email}
        {b.guest_phone ? ` · ${b.guest_phone}` : ""}
      </p>
      {b.special_requests && (
        <p className="mt-2 rounded-lg bg-surface-day px-3 py-2 text-xs text-ink-day">
          “{b.special_requests}”
        </p>
      )}
      <div className="mt-3">
        <BookingActions bookingId={b.id} status={b.status} />
      </div>
    </li>
  );
}

export default async function AdminDashboard() {
  const supabase = await createClient();
  const today = toIsoDate(new Date());

  const bookingSelect =
    "id, ref, check_in, check_out, guests, guest_name, guest_email, guest_phone, guest_country, special_requests, status, total_amount_inr, created_at, room_types(name)";

  const [pendingRes, upcomingRes, blocksRes, roomsRes] = await Promise.all([
    supabase
      .from("bookings")
      .select(bookingSelect)
      .eq("status", "pending")
      .order("created_at", { ascending: true }),
    supabase
      .from("bookings")
      .select(bookingSelect)
      .eq("status", "confirmed")
      .gte("check_out", today)
      .order("check_in", { ascending: true })
      .limit(30),
    supabase
      .from("blocked_dates")
      .select("id, room_type_id, start_date, end_date, reason")
      .gte("end_date", today)
      .order("start_date", { ascending: true }),
    supabase
      .from("room_types")
      .select("id, name, base_price_inr, total_units, max_guests")
      .order("sort_order"),
  ]);

  const pending = (pendingRes.data ?? []) as unknown as BookingRow[];
  const upcoming = (upcomingRes.data ?? []) as unknown as BookingRow[];
  const blocks = blocksRes.data ?? [];
  const rooms = roomsRes.data ?? [];

  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-2xl">
          Requests waiting{" "}
          {pending.length > 0 && (
            <span className="ml-1 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent px-2 font-sans text-sm text-ink-day align-middle">
              {pending.length}
            </span>
          )}
        </h1>
        <p className="mt-1 text-sm text-muted-day">
          Guests are told you reply within 24 hours. Pending requests hold
          their dates.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {pending.length === 0 && (
            <li className="rounded-xl border border-hairline-day p-4 text-sm text-muted-day">
              Inbox zero — nothing waiting.
            </li>
          )}
          {pending.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl">Upcoming stays</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {upcoming.length === 0 && (
            <li className="rounded-xl border border-hairline-day p-4 text-sm text-muted-day">
              No confirmed upcoming stays yet.
            </li>
          )}
          {upcoming.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl">Blocked dates</h2>
        <p className="mt-1 text-sm text-muted-day">
          Got a Booking.com or MakeMyTrip reservation? Block those dates here
          right away so the website can't double-sell them.
        </p>
        <div className="mt-4">
          <BlockManager
            blocks={blocks}
            rooms={rooms.map((r) => ({ id: r.id, name: r.name }))}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl">Rooms &amp; prices</h2>
        <div className="mt-4 space-y-3">
          {rooms.map((r) => (
            <RoomSettings key={r.id} room={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
