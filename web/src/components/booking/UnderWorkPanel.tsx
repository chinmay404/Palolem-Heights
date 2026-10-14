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
// WhatsApp — the one direct channel — with their dates carried along.
export function bookingLinks({ checkIn, checkOut, guests = 2, roomName }: Props) {
  const when =
    checkIn && checkOut
      ? ` from ${formatDate(checkIn)} to ${formatDate(checkOut)} for ${guests} guest${guests === 1 ? "" : "s"}`
      : "";
  const wa = whatsappUrl(
    `Hello Palolem Heights! I'd like to reserve${roomName ? ` the ${roomName}` : " a room"}${when}. Is it available?`,
  );
  return { whatsapp: wa };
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
        Until it is live, reserve with us directly on WhatsApp — send your
        dates and a person replies within the hour during the day. Same
        rooms, same house, no platform in between.
      </p>

      {hasDates && (
        <p className="label-caps mt-6 border-y border-hairline py-3 text-ink">
          {formatDate(props.checkIn!)} → {formatDate(props.checkOut!)} ·{" "}
          {props.guests ?? 2} guest{(props.guests ?? 2) === 1 ? "" : "s"}
          {props.roomName ? ` · ${props.roomName}` : ""}
        </p>
      )}

      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-solid mt-8 w-full"
      >
        Reserve on WhatsApp
      </a>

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
