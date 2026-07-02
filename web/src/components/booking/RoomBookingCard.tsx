"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AvailabilityCalendar,
  type DateRange,
} from "@/components/booking/AvailabilityCalendar";
import type { RoomType } from "@/content/rooms";
import { formatINR, nightsBetween } from "@/lib/format";

// Availability + date selection on the room page; hands off to /book.
export function RoomBookingCard({ room }: { room: RoomType }) {
  const router = useRouter();
  const [range, setRange] = useState<DateRange>({
    checkIn: null,
    checkOut: null,
  });
  const [guests, setGuests] = useState(Math.min(2, room.maxGuests));

  const nights =
    range.checkIn && range.checkOut
      ? nightsBetween(range.checkIn, range.checkOut)
      : 0;
  const ready = nights > 0;

  function continueToBook() {
    if (!ready) return;
    router.push(
      `/book?room=${room.slug}&in=${range.checkIn}&out=${range.checkOut}&guests=${guests}`,
    );
  }

  return (
    <div className="rounded-[2px] border border-hairline bg-bg p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-muted">
          From{" "}
          <span className="font-display text-2xl text-ink">
            {formatINR(room.basePriceInr)}
          </span>{" "}
          / night
        </p>
        <p className="label-caps text-muted">sleeps {room.maxGuests}</p>
      </div>

      <div className="mt-5">
        <AvailabilityCalendar
          slug={room.slug}
          value={range}
          onChange={setRange}
          tone="day"
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-hairline pt-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            disabled={guests <= 1}
            className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-hairline text-ink disabled:opacity-30"
            aria-label="Fewer guests"
          >
            −
          </button>
          <span className="w-16 text-center text-sm text-ink">
            {guests} guest{guests === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            onClick={() => setGuests((g) => Math.min(room.maxGuests, g + 1))}
            disabled={guests >= room.maxGuests}
            className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-hairline text-ink disabled:opacity-30"
            aria-label="More guests"
          >
            +
          </button>
        </div>
        {ready && (
          <p className="text-sm text-muted">
            {nights} night{nights === 1 ? "" : "s"} ·{" "}
            <span className="font-semibold text-ink">
              {formatINR(nights * room.basePriceInr)}
            </span>
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={continueToBook}
        disabled={!ready}
        className="btn btn-solid mt-5 w-full"
      >
        {ready ? "Check availability" : "Select your dates"}
      </button>
      <p className="label-caps mt-4 text-center text-muted">
        Pay at the property · confirmed within 24h
      </p>
    </div>
  );
}
