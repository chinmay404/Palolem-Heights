import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { getRoomTypes } from "@/lib/data/rooms";

export const metadata: Metadata = {
  title: "Book your stay",
  description:
    "Check live availability and request your stay at Palolem Heights, Canacona — confirmed personally within 24 hours, pay at the property.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function asString(v: string | string[] | undefined) {
  return typeof v === "string" ? v : undefined;
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const rooms = await getRoomTypes();

  const iso = /^\d{4}-\d{2}-\d{2}$/;
  const checkIn = asString(sp.in);
  const checkOut = asString(sp.out);
  const guestsRaw = Number(asString(sp.guests));

  return (
    <div className="bg-bg-day pt-24 md:pt-28">
      <section className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">
        <h1 className="font-display text-(length:--text-title) leading-[1.08] text-ink-day">
          Book your stay
        </h1>
        <p className="mt-3 max-w-lg text-muted-day">
          Pick a room and dates, tell us who's coming, and we'll confirm
          personally — usually within hours.
        </p>
        <div className="mt-12">
          <BookingFlow
            rooms={rooms}
            initial={{
              room: asString(sp.room),
              checkIn: checkIn && iso.test(checkIn) ? checkIn : undefined,
              checkOut: checkOut && iso.test(checkOut) ? checkOut : undefined,
              guests:
                Number.isInteger(guestsRaw) && guestsRaw >= 1 && guestsRaw <= 10
                  ? guestsRaw
                  : undefined,
            }}
          />
        </div>
      </section>
    </div>
  );
}
