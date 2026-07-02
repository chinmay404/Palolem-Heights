import Link from "next/link";
import { site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-night text-ink-night">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 sm:px-10 md:grid-cols-[2fr_1fr_1fr] md:gap-10">
        <div>
          <p className="font-display text-base uppercase tracking-[0.22em]">
            Palolem Heights
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-night">
            {site.address.line1}, {site.address.line2},
            <br />
            {site.address.city}, {site.address.country}
          </p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link label-caps mt-5 inline-block text-ink-night/80"
          >
            Open in Google Maps
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="label-caps text-muted-night">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link className="nav-link" href="/rooms">Rooms</Link></li>
            <li><Link className="nav-link" href="/experiences">South Goa</Link></li>
            <li><Link className="nav-link" href="/book">Reserve a stay</Link></li>
            <li><Link className="nav-link" href="/booking/lookup">Find my booking</Link></li>
            <li><Link className="nav-link" href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div>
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
            Check-in {site.checkIn} · Check-out {site.checkOut}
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
