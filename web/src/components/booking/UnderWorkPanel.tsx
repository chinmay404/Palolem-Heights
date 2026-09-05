import { site, whatsappUrl } from "@/content/site";
import { formatDate } from "@/lib/format";

type Props = {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomName?: string;
};

// Honest interim state for the booking engine: the real flow sits blurred and
// inert underneath, this panel says what is happening and hands the guest to
// the two places they can book right now, with their dates carried along.
export function bookingLinks({ checkIn, checkOut, guests = 2, roomName }: Props) {
  const b = new URL(site.ota.bookingCom);
  if (checkIn) b.searchParams.set("checkin", checkIn);
  if (checkOut) b.searchParams.set("checkout", checkOut);
  b.searchParams.set("group_adults", String(guests));
  b.searchParams.set("no_rooms", "1");

  const when =
    checkIn && checkOut
      ? ` from ${formatDate(checkIn)} to ${formatDate(checkOut)} for ${guests} guest${guests === 1 ? "" : "s"}`
      : "";
  const wa = whatsappUrl(
    `Hello Palolem Heights! I'd like to reserve${roomName ? ` the ${roomName}` : " a room"}${when}. Is it available?`,
  );
  return { bookingCom: b.toString(), makeMyTrip: site.ota.makeMyTrip, whatsapp: wa };
}

export function UnderWorkPanel(props: Props) {
  const links = bookingLinks(props);
  const hasDates = Boolean(props.checkIn && props.checkOut);

  return (
    <div
      role="region"
      aria-label="Reservations"
      className="w-[min(100%,34rem)] border border-hairline bg-bg p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:p-10"
    >
      <p className="label-caps text-muted">Direct reservations · coming soon</p>
      <h2 className="mt-3 font-display text-(length:--text-heading) leading-snug text-ink">
        Our online booking is being finished.
      </h2>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
        Until it is live, reserve through the platforms below or message us
        directly — same rooms, same house, and a person replies on WhatsApp
        within the hour during the day.
      </p>

      {hasDates && (
        <p className="label-caps mt-6 border-y border-hairline py-3 text-ink">
          {formatDate(props.checkIn!)} → {formatDate(props.checkOut!)} ·{" "}
          {props.guests ?? 2} guest{(props.guests ?? 2) === 1 ? "" : "s"}
          {props.roomName ? ` · ${props.roomName}` : ""}
        </p>
      )}

      <div className="mt-8 grid gap-3">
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
          Book on Booking.com
        </a>
        <a
          href={links.makeMyTrip}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn btn-ghost w-full"
        >
          Book on MakeMyTrip
        </a>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        Or call{" "}
        <a className="underline underline-offset-4" href={site.phonePrimary.href}>
          {site.phonePrimary.display}
        </a>{" "}
        · email{" "}
        <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        . Check-in {site.checkIn}, check-out {site.checkOut}.
      </p>
    </div>
  );
}
