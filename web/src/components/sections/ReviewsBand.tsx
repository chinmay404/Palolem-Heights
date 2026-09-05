import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

// No invented quotes. Until the owner supplies real guest words (with
// permission), this band points at the places reviews actually live.
export function ReviewsBand() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
      <Reveal>
        <div className="flex flex-col gap-6 border-y border-hairline py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="label-caps text-muted">Before you decide</p>
            <p className="mt-2 max-w-xl font-display text-xl leading-snug text-ink sm:text-2xl">
              Read what guests wrote after staying — on the platforms where
              they wrote it.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <a
              href={site.ota.bookingCom}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link label-caps text-ink"
            >
              Booking.com reviews
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link label-caps text-ink"
            >
              Google reviews
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
