import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { RoomType } from "@/content/rooms";
import { site } from "@/content/site";
import { formatINR } from "@/lib/format";

const inlineLink =
  "text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink";

// The plain-words summary of the stay, written around the searches guests
// (and the Google Ads campaigns) use: best places to stay in South Goa near
// the beach, hotels with a swimming pool, balcony and studio suites, family
// rooms, prices, reviews, direct booking. Every claim here is a fact stated
// elsewhere on the site; keep it that way.
export function StayInSouthGoa({ rooms }: { rooms: RoomType[] }) {
  const fromPrice = rooms.length
    ? Math.min(...rooms.map((r) => r.basePriceInr))
    : null;

  return (
    <section
      className="border-t border-hairline"
      aria-labelledby="stay-south-goa-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-10 md:grid-cols-12 md:py-32">
        <div className="md:col-span-4">
          <Reveal>
            <p className="label-caps text-muted">Staying in South Goa</p>
            <h2
              id="stay-south-goa-heading"
              className="mt-4 max-w-[16ch] font-display text-(length:--text-title) leading-[1.15] text-ink"
            >
              The best stay in South Goa, a short walk from the sand.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
          <div className="max-w-prose space-y-5 text-[0.9375rem] leading-relaxed text-muted">
            <p>
              If you are weighing up the best places to stay in South Goa near
              the beach, start with where you want to wake up. Palolem Heights
              is a small, family-run retreat in Canacona, on the hill one
              kilometre above Palolem Beach. It is smaller than a resort and
              quieter than a guesthouse: close enough to walk down for a swim,
              high enough that the nights stay still. Couples come for a slow,
              romantic getaway; families come for the space and the kitchen.
            </p>
            <p>
              There are two ways to stay.{" "}
              <Link href="/rooms/premium-room" className={inlineLink}>
                Studio suites
              </Link>{" "}
              come with their own kitchenette and dining corner, and{" "}
              <Link href="/rooms/premium-balcony-room" className={inlineLink}>
                balcony suites
              </Link>{" "}
              add a private balcony over the palms. Each sleeps two adults. If
              you are looking for family rooms in Goa, tell us who is coming:
              we set up what a small child needs, and larger families can take
              two suites. Among South Goa hotels with a swimming pool, ours is
              a rare kind. The stone-clad pool belongs only to the house, so it
              is never crowded. When you want a change of beach,{" "}
              <Link href="/explore/patnem-beach" className={inlineLink}>
                Patnem Beach
              </Link>{" "}
              is 2 km away and{" "}
              <Link href="/explore/agonda-beach" className={inlineLink}>
                Agonda Beach
              </Link>{" "}
              8 km.
            </p>
            <p>
              Palolem Heights prices are shown on{" "}
              <Link href="/rooms" className={inlineLink}>
                every room
              </Link>
              {fromPrice !== null && (
                <>
                  , from {formatINR(fromPrice)} a night with breakfast
                  included
                </>
              )}
              . Book direct with the hotel and there is no booking platform in
              between: message us on WhatsApp and the host confirms your South
              Goa room booking personally. Before you decide, read the{" "}
              <a
                href={site.ota.bookingCom}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Palolem Heights reviews
              </a>{" "}
              guests left on Booking.com and{" "}
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Google
              </a>
              .
            </p>
          </div>
          <Link
            href="/rooms"
            className="nav-link label-caps mt-10 inline-flex items-center gap-2.5 text-ink"
          >
            Explore the rooms <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
