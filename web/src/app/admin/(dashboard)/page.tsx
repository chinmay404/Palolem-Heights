import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { BookingActions } from "@/components/admin/BookingActions";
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

const STATUS_DOT: Record<string, string> = {
  pending: "bg-accent",
  confirmed: "bg-primary",
  declined: "bg-danger",
  cancelled: "bg-hairline-strong",
  completed: "bg-hairline-strong",
};

function BookingCard({ b }: { b: BookingRow }) {
  return (
    <li className="rounded-[2px] border border-hairline bg-bg p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted">{b.ref}</span>
          <span className="label-caps inline-flex items-center gap-1.5 text-ink">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[b.status] ?? "bg-muted"}`}
            />
            {b.status}
          </span>
        </div>
        <span className="tabular font-display text-lg">
          {formatINR(b.total_amount_inr)}
        </span>
      </div>
      <p className="mt-3 text-[0.9375rem]">
        <span className="font-medium">{b.guest_name}</span>
        {b.guest_country ? (
          <span className="text-muted"> · {b.guest_country}</span>
        ) : null}
      </p>
      <p className="mt-1 text-sm text-muted">
        {b.room_types?.name ?? "Room"} · {formatDateShort(b.check_in)} →{" "}
        {formatDateShort(b.check_out)} · {b.guests} guest
        {b.guests === 1 ? "" : "s"}
      </p>
      <p className="mt-1 text-xs text-muted">
        {b.guest_email}
        {b.guest_phone ? ` · ${b.guest_phone}` : ""}
      </p>
      {b.special_requests && (
        <p className="mt-3 border-l border-hairline-strong pl-3 text-sm text-ink">
          “{b.special_requests}”
        </p>
      )}
      <div className="mt-4">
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

  const [pendingRes, upcomingRes] = await Promise.all([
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
  ]);

  const pending = (pendingRes.data ?? []) as unknown as BookingRow[];
  const upcoming = (upcomingRes.data ?? []) as unknown as BookingRow[];

  return (
    <div className="space-y-16">
      <section>
        <p className="label-caps text-muted">Requests</p>
        <h1 className="mt-2 font-display text-(length:--text-title) leading-tight">
          Waiting for you
          {pending.length > 0 && (
            <span className="tabular ml-3 text-muted">{pending.length}</span>
          )}
        </h1>
        <p className="mt-3 max-w-xl text-[0.9375rem] text-muted">
          Guests are told you reply within 24 hours. Pending requests hold
          their dates. To change what a room costs, go to{" "}
          <Link href="/admin/rates" className="text-ink underline underline-offset-4">
            Rates
          </Link>
          .
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {pending.length === 0 && (
            <li className="rounded-[2px] border border-dashed border-hairline-strong p-6 text-sm text-muted">
              Nothing waiting.
            </li>
          )}
          {pending.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-(length:--text-heading)">Upcoming stays</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {upcoming.length === 0 && (
            <li className="rounded-[2px] border border-dashed border-hairline-strong p-6 text-sm text-muted">
              No confirmed upcoming stays yet.
            </li>
          )}
          {upcoming.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </ul>
      </section>
    </div>
  );
}
