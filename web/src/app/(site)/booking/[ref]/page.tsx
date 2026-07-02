import type { Metadata } from "next";
import Link from "next/link";
import { lookupBooking } from "@/lib/booking/actions";
import { site, whatsappUrl } from "@/content/site";
import { formatDate, formatINR } from "@/lib/format";

export const metadata: Metadata = {
  title: "Booking status",
  robots: { index: false },
};

const STATUS_COPY: Record<
  string,
  { label: string; tone: string; body: string }
> = {
  pending: {
    label: "Awaiting confirmation",
    tone: "bg-accent/15 text-ink-day border-accent/40",
    body: "We've got your request and we're checking the calendar. You'll hear from us within 24 hours — usually much sooner.",
  },
  confirmed: {
    label: "Confirmed — see you soon",
    tone: "bg-primary/20 text-ink-day border-primary/50",
    body: `You're booked. Payment is at the property (cash or card). Check-in ${site.checkIn}, check-out ${site.checkOut} — tell us your arrival time on WhatsApp.`,
  },
  declined: {
    label: "Couldn't confirm these dates",
    tone: "bg-danger/15 text-ink-day border-danger/40",
    body: "We're sorry — those dates didn't work out. Message us on WhatsApp and we'll find dates that do.",
  },
  cancelled: {
    label: "Cancelled",
    tone: "bg-surface-day text-ink-day border-hairline-day",
    body: "This booking was cancelled. If that's unexpected, get in touch.",
  },
  completed: {
    label: "Stay completed",
    tone: "bg-surface-day text-ink-day border-hairline-day",
    body: "Thanks for staying with us — come back any time. The hill isn't going anywhere.",
  },
};

type Params = Promise<{ ref: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function BookingStatusPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { ref } = await params;
  const sp = await searchParams;
  const email = typeof sp.email === "string" ? sp.email : "";

  const booking = email ? await lookupBooking(ref, email) : null;

  if (!booking) {
    return (
      <div className="bg-bg-day">
        <div className="mx-auto max-w-md px-5 pb-28 pt-32 text-center sm:px-8 md:pt-40">
          <h1 className="font-display text-(length:--text-title) leading-[1.08] text-ink-day">
            We couldn't find that booking.
          </h1>
          <p className="mt-4 text-muted-day">
            The reference and email have to match exactly. Try again — or ask
            us directly, we're quick on WhatsApp.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/booking/lookup" className="btn btn-solid">
              Try again
            </Link>
            <a
              href={whatsappUrl(`Hi! I'm looking for my booking ${ref}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    );
  }

  const status = STATUS_COPY[booking.status] ?? STATUS_COPY.pending;

  return (
    <div className="bg-bg-day">
      <div className="mx-auto max-w-xl px-5 pb-28 pt-32 sm:px-8 md:pt-40">
        <p className="font-mono text-sm text-muted-day">{booking.ref}</p>
        <h1 className="mt-2 font-display text-(length:--text-title) leading-[1.08] text-ink-day">
          {booking.guest_name.split(" ")[0]}, here's your stay.
        </h1>

        <span
          className={`label-caps mt-6 inline-block rounded-[2px] border px-4 py-2 ${status.tone}`}
        >
          {status.label}
        </span>
        <p className="mt-4 max-w-prose text-muted-day">{status.body}</p>

        <dl className="mt-10 space-y-4 border-y border-hairline-day py-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-day">Room</dt>
            <dd className="text-ink-day">{booking.room_name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-day">Check-in</dt>
            <dd className="text-ink-day">{formatDate(booking.check_in)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-day">Check-out</dt>
            <dd className="text-ink-day">{formatDate(booking.check_out)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-day">Guests</dt>
            <dd className="text-ink-day">{booking.guests}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-hairline-day pt-4">
            <dt className="text-muted-day">
              {booking.nights} night{booking.nights === 1 ? "" : "s"} · pay at
              property
            </dt>
            <dd className="font-display text-lg text-ink-day">
              {formatINR(booking.total_amount_inr)}
            </dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsappUrl(`Hi! About my booking ${booking.ref}…`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            Chat on WhatsApp
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Directions
          </a>
        </div>
      </div>
    </div>
  );
}
