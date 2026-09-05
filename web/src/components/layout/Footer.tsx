import Link from "next/link";
import { site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";
import { places } from "@/content/explore";

const EXPLORE = places.slice(0, 5);

export function Footer() {
  return (
    <footer className="bg-night text-ink-night">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="font-display text-base uppercase tracking-[0.22em]">
            Palolem Heights
          </p>
          <p className="mt-2 text-sm text-muted-night">{site.tagline}.</p>
          <address className="mt-6 max-w-xs text-sm not-italic leading-relaxed text-muted-night">
            {site.address.line1},
            <br />
            {site.address.line2},
            <br />
            {site.address.city}, {site.address.country}
          </address>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link label-caps mt-5 inline-block text-ink-night/80"
          >
            Open in Google Maps
          </a>
        </div>

        <nav aria-label="Footer — the house" className="md:col-span-2">
          <p className="label-caps text-muted-night">Stay</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link className="nav-link" href="/rooms">Rooms</Link></li>
            <li><Link className="nav-link" href="/the-house">The house</Link></li>
            <li><Link className="nav-link" href="/gallery">Gallery</Link></li>
            <li><Link className="nav-link" href="/book">Check availability</Link></li>
            <li><Link className="nav-link" href="/booking/lookup">Find my booking</Link></li>
            <li><Link className="nav-link" href="/faq">Questions</Link></li>
          </ul>
        </nav>

        <nav aria-label="Footer — explore" className="md:col-span-3">
          <p className="label-caps text-muted-night">Around Palolem</p>
          <ul className="mt-5 space-y-3 text-sm">
            {EXPLORE.map((p) => (
              <li key={p.slug}>
                <Link className="nav-link" href={`/explore/${p.slug}`}>
                  {p.name}
                  <span className="text-muted-night"> · {p.distance}</span>
                </Link>
              </li>
            ))}
            <li><Link className="nav-link" href="/getting-here">Getting here</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label-caps text-muted-night">Talk to us</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                className="nav-link"
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp — fastest
              </a>
            </li>
            <li>
              <a className="nav-link" href={site.phonePrimary.href}>
                {site.phonePrimary.display}
              </a>
            </li>
            <li>
              <a className="nav-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
          <p className="label-caps mt-8 text-muted-night/80">
            Check-in {site.checkIn}
            <br />
            Check-out {site.checkOut}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-muted-night/80">
            Also listed on{" "}
            <a
              className="underline decoration-hairline-night underline-offset-4"
              href={site.ota.bookingCom}
              target="_blank"
              rel="noopener noreferrer"
            >
              Booking.com
            </a>{" "}
            and{" "}
            <a
              className="underline decoration-hairline-night underline-offset-4"
              href={site.ota.makeMyTrip}
              target="_blank"
              rel="noopener noreferrer"
            >
              MakeMyTrip
            </a>
            . Booking direct is always the best rate.
          </p>
        </div>
      </div>

      <div className="border-t border-hairline-night">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-10">
          <p className="label-caps text-muted-night/80">
            © {new Date().getFullYear()} Palolem Heights, Canacona, Goa
          </p>
          <div className="flex gap-8">
            <Link className="nav-link label-caps text-muted-night" href="/privacy">
              Privacy
            </Link>
            <Link className="nav-link label-caps text-muted-night" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
