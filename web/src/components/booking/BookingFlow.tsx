"use client";

import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import {
  AvailabilityCalendar,
  type DateRange,
} from "@/components/booking/AvailabilityCalendar";
import { submitBooking, type BookingResult } from "@/lib/booking/actions";
import type { RoomType } from "@/content/rooms";
import { formatDate, formatINR, nightsBetween } from "@/lib/format";
import { whatsappUrl } from "@/content/site";

type Props = {
  rooms: RoomType[];
  initial: {
    room?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  };
};

const inputCls =
  "mt-2 w-full rounded-[2px] border border-hairline bg-transparent px-4 py-3 text-ink outline-none transition-colors duration-300 focus:border-ink";

export function BookingFlow({ rooms, initial }: Props) {
  const [slug, setSlug] = useState(
    rooms.some((r) => r.slug === initial.room)
      ? (initial.room as string)
      : rooms[0]?.slug,
  );
  const [range, setRange] = useState<DateRange>({
    checkIn: initial.checkIn ?? null,
    checkOut: initial.checkOut ?? null,
  });
  const [guests, setGuests] = useState(initial.guests ?? 2);
  const [result, formAction, pending] = useActionState<
    BookingResult | null,
    FormData
  >(submitBooking, null);

  const room = useMemo(
    () => rooms.find((r) => r.slug === slug) ?? rooms[0],
    [rooms, slug],
  );
  const nights =
    range.checkIn && range.checkOut
      ? nightsBetween(range.checkIn, range.checkOut)
      : 0;
  const total = nights * (room?.basePriceInr ?? 0);
  const datesChosen = Boolean(range.checkIn && range.checkOut && room);

  if (result?.ok) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <p className="label-caps text-muted">Request received</p>
        <h1 className="mt-4 font-display text-(length:--text-title) leading-[1.15] text-ink">
          We're holding your dates.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Your reference is{" "}
          <strong className="font-mono text-ink">{result.ref}</strong>. We
          confirm every stay personally — expect our reply within 24 hours at{" "}
          {result.email}.
        </p>

        <dl className="mx-auto mt-10 max-w-sm space-y-3 border-y border-hairline py-6 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Room</dt>
            <dd className="text-ink">{result.roomName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Dates</dt>
            <dd className="text-ink">
              {formatDate(result.checkIn)} → {formatDate(result.checkOut)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">
              {result.nights} night{result.nights === 1 ? "" : "s"}, pay at
              property
            </dt>
            <dd className="font-semibold text-ink">
              {formatINR(result.totalAmountInr)}
            </dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={`/booking/${result.ref}?email=${encodeURIComponent(result.email)}`}
            className="btn btn-solid"
          >
            View request status
          </Link>
          <a
            href={whatsappUrl(`Hi! I just sent booking request ${result.ref}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
      <div>
        {/* room choice */}
        <fieldset>
          <legend className="label-caps text-muted">Choose your room</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {rooms.map((r) => (
              <label
                key={r.slug}
                className={`cursor-pointer rounded-[2px] border p-5 transition-colors duration-300 ${
                  slug === r.slug
                    ? "border-ink bg-bg"
                    : "border-hairline hover:border-ink/40"
                }`}
              >
                <input
                  type="radio"
                  name="room-choice"
                  value={r.slug}
                  checked={slug === r.slug}
                  onChange={() => {
                    setSlug(r.slug);
                    setRange({ checkIn: null, checkOut: null });
                    setGuests((g) => Math.min(g, r.maxGuests));
                  }}
                  className="sr-only"
                />
                <span className="block font-display text-lg text-ink">
                  {r.name}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  From {formatINR(r.basePriceInr)} / night · sleeps{" "}
                  {r.maxGuests}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* dates */}
        <div className="mt-12">
          <p className="label-caps text-muted">Pick your dates</p>
          <p className="mt-2 text-sm text-muted">
            Select check-in, then check-out. Struck-through days are taken.
          </p>
          <div className="mt-4 rounded-[2px] border border-hairline p-5">
            <AvailabilityCalendar
              slug={room.slug}
              value={range}
              onChange={setRange}
              tone="day"
            />
          </div>
        </div>

        {/* guests */}
        <div className="mt-10 flex items-center gap-6">
          <span className="label-caps text-muted">Guests</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-hairline text-ink disabled:opacity-30"
              aria-label="Fewer guests"
            >
              −
            </button>
            <span className="w-6 text-center text-lg text-ink tabular-nums">
              {guests}
            </span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(room.maxGuests, g + 1))}
              disabled={guests >= room.maxGuests}
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-hairline text-ink disabled:opacity-30"
              aria-label="More guests"
            >
              +
            </button>
          </div>
          <span className="text-sm text-muted">
            max {room.maxGuests} for this room
          </span>
        </div>

        {/* details */}
        <form action={formAction} className="mt-14">
          <p className="label-caps text-muted">Your details</p>

          <input type="hidden" name="slug" value={room.slug} />
          <input type="hidden" name="checkIn" value={range.checkIn ?? ""} />
          <input type="hidden" name="checkOut" value={range.checkOut ?? ""} />
          <input type="hidden" name="guests" value={guests} />
          {/* honeypot */}
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-muted">Full name *</span>
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={120}
                className={inputCls}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Email *</span>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                className={inputCls}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Phone / WhatsApp</span>
              <input
                name="phone"
                autoComplete="tel"
                maxLength={32}
                className={inputCls}
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Country</span>
              <input
                name="country"
                autoComplete="country-name"
                maxLength={80}
                className={inputCls}
              />
            </label>
          </div>
          <label className="mt-5 block text-sm">
            <span className="text-muted">
              Anything we should know? Arrival time, dietary needs, a birthday…
            </span>
            <textarea
              name="requests"
              rows={3}
              maxLength={2000}
              className={inputCls}
            />
          </label>

          {result && !result.ok && (
            <div
              role="alert"
              className="mt-6 rounded-[2px] border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-ink"
            >
              {result.message}{" "}
              <a
                className="font-semibold underline"
                href={whatsappUrl("Hi! I'm trying to book but hit a snag.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={!datesChosen || pending}
            className="btn btn-solid mt-8 w-full sm:w-auto"
          >
            {pending
              ? "Sending your request…"
              : datesChosen
                ? `Request ${nights} night${nights === 1 ? "" : "s"} · ${formatINR(total)}`
                : "Pick dates to continue"}
          </button>
          <p className="mt-4 text-xs text-muted">
            No payment now — you pay at the property. We confirm within 24
            hours.
          </p>
        </form>
      </div>

      {/* summary rail */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[2px] border border-hairline p-6">
          <p className="font-display text-xl text-ink">{room.name}</p>
          <p className="mt-1 text-sm text-muted">{room.tagline}</p>
          <dl className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Check-in</dt>
              <dd className="text-ink">
                {range.checkIn ? formatDate(range.checkIn) : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Check-out</dt>
              <dd className="text-ink">
                {range.checkOut ? formatDate(range.checkOut) : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Guests</dt>
              <dd className="text-ink">{guests}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-hairline pt-3">
              <dt className="text-muted">
                {nights > 0
                  ? `${formatINR(room.basePriceInr)} × ${nights} night${nights === 1 ? "" : "s"}`
                  : "Total"}
              </dt>
              <dd className="font-display text-xl text-ink">
                {nights > 0 ? formatINR(total) : "—"}
              </dd>
            </div>
          </dl>
          <p className="label-caps mt-5 text-muted">
            Pay at the property · free cancellation while pending
          </p>
        </div>
      </aside>
    </div>
  );
}
