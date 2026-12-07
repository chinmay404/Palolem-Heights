import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

const inlineLink =
  "text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink";

// Keyword copy for the Google Ads campaigns, verbatim as supplied by the ads
// developer (2026-12). Keep the wording as is: the campaigns match on it.
export function StayInSouthGoa() {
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
              className="mt-4 max-w-[18ch] font-display text-(length:--text-title) leading-[1.15] text-ink"
            >
              Experience the Best Stay in South Goa at Palolem Heights
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
          <div className="max-w-prose space-y-5 text-[0.9375rem] leading-relaxed text-muted">
            <p>
              Looking for the best places to stay in South Goa near the beach?
              Welcome to Palolem Heights, a serene resort nestled in the heart
              of Canacona, just moments away from the golden sands of Palolem
              Beach. Whether you are planning a romantic getaway or a relaxing
              family vacation, our property offers the ideal blend of coastal
              charm, modern comfort, and unmatched hospitality.
            </p>
            <p>
              Choose from our thoughtfully designed accommodations, including
              spacious balcony suites, modern studio suites, and comfortable
              family rooms in Goa—all crafted to give you a peaceful retreat
              after a day by the sea. As one of the top-rated South Goa hotels
              with a swimming pool, we invite you to unwind by the water, soak
              in the tropical views, and enjoy easy access to nearby favorites
              like{" "}
              <Link href="/explore/patnem-beach" className={inlineLink}>
                Patnem Beach
              </Link>{" "}
              and{" "}
              <Link href="/explore/agonda-beach" className={inlineLink}>
                Agonda Beach
              </Link>
              .
            </p>
            <p>
              With transparent Palolem Heights prices, exclusive direct hotel
              deals in Goa, and glowing{" "}
              <a
                href={site.ota.bookingCom}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Palolem Heights reviews
              </a>{" "}
              from travelers worldwide, booking your coastal escape has never
              been easier.{" "}
              <Link href="/rooms" className={inlineLink}>
                Explore our rooms today
              </Link>{" "}
              and secure your South Goa room booking for an unforgettable beach
              stay.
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
