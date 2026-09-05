import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — WhatsApp, phone, email, address",
  description:
    "Reach Palolem Heights on WhatsApp +91 73877 61163, by phone or at info@palolemheights.com. Plot no 110/5, Nagarcem char Rasta, Palolem, Canacona, Goa 403702.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Say hello before you arrive."
        intro='Prices, pickups, arrival times, "is the pool warm?" — ask us anything. WhatsApp is fastest; we are on it all day.'
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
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
                    <a className="nav-link font-display text-xl text-ink" href={site.phonePrimary.href}>
                      {site.phonePrimary.display}
                    </a>
                  </li>
                  <li>
                    <a className="nav-link font-display text-xl text-ink" href={site.phoneSecondary.href}>
                      {site.phoneSecondary.display}
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border-t border-hairline py-7">
                <p className="label-caps text-muted">Email</p>
                <a className="nav-link mt-2 inline-block font-display text-xl text-ink" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border-y border-hairline py-7">
                <p className="label-caps text-muted">Address</p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-muted">
                  {site.address.line1},<br />
                  {site.address.line2},<br />
                  {site.address.city}, {site.address.country}
                </address>
                <p className="label-caps mt-6 text-muted">
                  Check-in {site.checkIn} · Check-out {site.checkOut}
                </p>
                <Link href="/getting-here" className="nav-link label-caps mt-6 inline-flex items-center gap-2.5 text-ink">
                  How to get here <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 text-sm text-muted">
                Already have a request in?{" "}
                <Link href="/booking/lookup" className="nav-link text-ink">
                  Find your booking
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-h-[320px] md:col-span-6 md:col-start-7">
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
    </>
  );
}
