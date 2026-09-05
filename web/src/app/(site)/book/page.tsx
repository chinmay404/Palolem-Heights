import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { UnderWorkPanel } from "@/components/booking/UnderWorkPanel";
import { getRoomTypes } from "@/lib/data/rooms";
import { bookingMode } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Check availability & request your stay",
  description:
    "Reserve a suite at Palolem Heights, Canacona — on WhatsApp, Booking.com or MakeMyTrip today, and directly on this site soon. Breakfast included, pay at the property.",
  path: "/book",
});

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
  const checkInRaw = asString(sp.in);
  const checkOutRaw = asString(sp.out);
  const checkIn = checkInRaw && iso.test(checkInRaw) ? checkInRaw : undefined;
  const checkOut =
    checkOutRaw && iso.test(checkOutRaw) && (!checkIn || checkOutRaw > checkIn)
      ? checkOutRaw
      : undefined;
  const guestsRaw = Number(asString(sp.guests));
  const guests =
    Number.isInteger(guestsRaw) && guestsRaw >= 1 && guestsRaw <= 10
      ? guestsRaw
      : undefined;
  const roomSlug = asString(sp.room);
  const room = rooms.find((r) => r.slug === roomSlug);

  const underWork = bookingMode !== "live";

  return (
    <div className="bg-bg-day pt-24 md:pt-28">
      <section className="relative mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">
        <h1 className="font-display text-(length:--text-title) leading-[1.08] text-ink-day">
          Book your stay
        </h1>
        <p className="mt-3 max-w-lg text-muted-day">
          {underWork
            ? "Direct booking on this site is nearly ready. For now, reserve by message or on the platforms below."
            : "Pick a room and dates, tell us who's coming, and we'll confirm personally — usually within hours."}
        </p>

        <div className="relative mt-12">
          {/* the real flow: blurred and inert while under work, so nobody
              can start a request that no database will receive */}
          <div
            className={underWork ? "pointer-events-none select-none blur-[6px] saturate-[0.8] opacity-60" : ""}
            aria-hidden={underWork || undefined}
            inert={underWork || undefined}
          >
            <BookingFlow
              rooms={rooms}
              initial={{ room: roomSlug, checkIn, checkOut, guests }}
            />
          </div>

          {underWork && (
            <div className="absolute inset-0 flex items-start justify-center pt-4 sm:pt-16">
              <UnderWorkPanel
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
                roomName={room?.name}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
