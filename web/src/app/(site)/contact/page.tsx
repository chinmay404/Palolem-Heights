import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Palolem Heights — WhatsApp, phone or email. Plot no 110/5, Nagarcem char Rasta, Palolem, Canacona, Goa 403702.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-32 sm:px-10 md:pt-44">
      <p className="label-caps text-muted">Contact</p>
      <h1 className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink">
        Say hello before you arrive.
      </h1>
      <p className="mt-5 max-w-lg text-[0.9375rem] text-muted">
        Prices, arrangements, arrival times, "is the pool warm?" — ask us
        anything. WhatsApp is fastest; we're on it all day.
      </p>

      <div className="mt-16 grid gap-14 md:grid-cols-2">
        <div>
          <Reveal>
            <div className="border-t border-hairline py-7">
              <p className="label-caps text-muted">WhatsApp — fastest</p>
              <p className="mt-2 font-display text-2xl text-ink">
                {site.phonePrimary.display}
              </p>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid mt-5"
              >
                Start a chat
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.07}>
            <div className="border-t border-hairline py-7">
              <p className="label-caps text-muted">Phone</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <a
                    className="nav-link font-display text-xl text-ink"
                    href={site.phonePrimary.href}
                  >
                    {site.phonePrimary.display}
                  </a>
                </li>
                <li>
                  <a
                    className="nav-link font-display text-xl text-ink"
                    href={site.phoneSecondary.href}
                  >
                    {site.phoneSecondary.display}
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="border-y border-hairline py-7">
              <p className="label-caps text-muted">Email</p>
              <a
                className="nav-link mt-2 inline-block font-display text-xl text-ink"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <p className="label-caps mt-7 text-muted">Address</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {site.address.line1},<br />
                {site.address.line2},<br />
                {site.address.city}, {site.address.country}
              </p>
              <p className="label-caps mt-6 text-muted">
                Check-in {site.checkIn} · Check-out {site.checkOut}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-h-[320px]">
          <iframe
            title="Palolem Heights on Google Maps"
            src={site.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[320px] w-full rounded-[2px] border border-hairline grayscale-[0.35] md:min-h-[560px]"
          />
        </Reveal>
      </div>
    </div>
  );
}
