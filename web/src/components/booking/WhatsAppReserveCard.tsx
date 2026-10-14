"use client";

import { useMemo, useState } from "react";
import type { RoomType } from "@/content/rooms";
import { site } from "@/content/site";
import { formatINR, nightsBetween, toIsoDate } from "@/lib/format";
import { bookingLinks } from "@/components/booking/UnderWorkPanel";

// The room page's sticky card while direct booking is under work. One way to
// reserve: WhatsApp. Dates and guests are optional — whatever the guest fills
// in is written into the opening message, so the host can answer with a yes
// instead of a question.
export function WhatsAppReserveCard({ room }: { room: RoomType }) {
  const today = useMemo(() => toIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(Math.min(2, room.maxGuests));

  const minOut = useMemo(() => {
    if (!checkIn) return today;
    const d = new Date(`${checkIn}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return toIsoDate(d);
  }, [checkIn, today]);

  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const href = bookingLinks({
    roomName: room.name,
    checkIn: nights > 0 ? checkIn : undefined,
    checkOut: nights > 0 ? checkOut : undefined,
    guests,
  }).whatsapp;

  return (
    <div className="rounded-[2px] border border-hairline bg-bg p-6 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-muted">
          From{" "}
          <span className="font-display text-[1.75rem] leading-none tracking-[-0.01em] text-ink">
            {formatINR(room.basePriceInr)}
          </span>{" "}
          / night
        </p>
        <p className="label-caps text-muted">Sleeps {room.maxGuests}</p>
      </div>

      <div className="mt-6 grid grid-cols-2 rounded-[2px] border border-hairline">
        <label className="block border-r border-hairline px-4 py-3 transition-colors duration-(--dur-ui) focus-within:bg-surface">
          <span className="label-caps block text-muted">Check-in</span>
          <input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && checkOut <= e.target.value) setCheckOut("");
            }}
            className="mt-1 w-full bg-transparent text-sm text-ink outline-none [color-scheme:light]"
          />
        </label>
        <label className="block px-4 py-3 transition-colors duration-(--dur-ui) focus-within:bg-surface">
          <span className="label-caps block text-muted">Check-out</span>
          <input
            type="date"
            min={minOut}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full bg-transparent text-sm text-ink outline-none [color-scheme:light]"
          />
        </label>
        <div className="col-span-2 flex items-center justify-between border-t border-hairline px-4 py-2.5">
          <span className="label-caps text-muted">Guests</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              className="stepper"
              aria-label="Fewer guests"
            >
              −
            </button>
            <span className="tabular w-8 text-center text-sm text-ink" aria-live="polite">
              {guests}
            </span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(room.maxGuests, g + 1))}
              disabled={guests >= room.maxGuests}
              className="stepper"
              aria-label="More guests"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {nights > 0 && (
        <p className="estimate mt-4 flex justify-between text-sm text-muted">
          <span>
            {formatINR(room.basePriceInr)} × {nights} night{nights === 1 ? "" : "s"}
          </span>
          <span className="text-ink">{formatINR(nights * room.basePriceInr)}</span>
        </p>
      )}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-solid mt-5 w-full"
      >
        <WhatsAppGlyph />
        Reserve on WhatsApp
      </a>

      <p className="mt-4 text-center text-xs leading-relaxed text-muted">
        A person replies within the hour, during the day.
        <br />
        Prefer to talk?{" "}
        <a
          href={site.phonePrimary.href}
          className="underline decoration-hairline-strong underline-offset-4 hover:decoration-ink"
        >
          {site.phonePrimary.display}
        </a>
      </p>

      <p className="label-caps mt-5 border-t border-hairline pt-4 text-center text-muted">
        Breakfast included · pay at the property
      </p>
    </div>
  );
}

function WhatsAppGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="-ml-1 h-4 w-4 fill-current"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06a6.8 6.8 0 0 1-2-1.23 7.5 7.5 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.12.17 1.76 2.68 4.25 3.76.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}
