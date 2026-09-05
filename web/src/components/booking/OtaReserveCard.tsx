import type { RoomType } from "@/content/rooms";
import { formatINR } from "@/lib/format";
import { bookingLinks } from "@/components/booking/UnderWorkPanel";

// The room page's sticky card while direct booking is under work: price,
// occupancy, and the three ways to reserve today. No calendar, no promise
// the house cannot keep yet.
export function OtaReserveCard({ room }: { room: RoomType }) {
  const links = bookingLinks({ roomName: room.name });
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

      <p className="label-caps mt-5 border-t border-hairline pt-5 text-muted">
        Direct booking · coming soon
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Reserve this room today by message or on the platforms we list with.
      </p>

      <div className="mt-5 grid gap-3">
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid w-full"
        >
          Reserve on WhatsApp
        </a>
        <a
          href={links.bookingCom}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn btn-ghost w-full"
        >
          Booking.com
        </a>
        <a
          href={links.makeMyTrip}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn btn-ghost w-full"
        >
          MakeMyTrip
        </a>
      </div>
      <p className="label-caps mt-4 text-center text-muted">
        Breakfast included · pay at the property
      </p>
    </div>
  );
}
