import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { routes, arrivalNotes } from "@/content/arrival";
import { site, whatsappUrl } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Getting to Palolem — from Dabolim, Mopa, Canacona & Margao",
  description:
    "How to reach Palolem Heights, Canacona: taxi times from Dabolim and Mopa airports, Konkan Railway to Canacona or Madgaon station, driving from Panjim, and airport pickups arranged by the house.",
  path: "/getting-here",
});

const MODE_LABEL = { air: "By air", rail: "By train", road: "By road" } as const;

export default function GettingHerePage() {
  const grouped = (["air", "rail", "road"] as const).map((m) => ({
    mode: m,
    items: routes.filter((r) => r.mode === m),
  }));

  return (
    <>
      <PageHero
        kicker="Arriving"
        title="Getting here is half the holiday."
        intro="Two airports, two stations, one coast road. Tell us which and we will have a driver waiting with your name."
        crumbs={[{ name: "Getting here", path: "/getting-here" }]}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10">
        {grouped.map((g, gi) => (
          <section key={g.mode} className="border-t border-hairline py-16 md:py-20">
            <div className="grid gap-10 md:grid-cols-12">
              <Reveal className="md:col-span-3">
                <h2 className="font-display text-(length:--text-heading) text-ink">
                  {MODE_LABEL[g.mode]}
                </h2>
              </Reveal>
              <div className="space-y-12 md:col-span-8 md:col-start-5">
                {g.items.map((r, i) => (
                  <Reveal key={r.slug} delay={gi * 0.04 + i * 0.06}>
                    <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-baseline">
                      <h3 className="font-display text-2xl text-ink">
                        {r.from}
                        {r.code && (
                          <span className="label-caps ml-3 text-muted">{r.code}</span>
                        )}
                      </h3>
                      <p className="label-caps text-muted">
                        {r.distance} · {r.time}
                      </p>
                    </div>
                    <p className="mt-3 max-w-prose text-[0.9375rem] leading-relaxed text-muted">
                      {r.how}
                    </p>
                    <p className="mt-2 max-w-prose text-sm text-ink">{r.tip}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="border-y border-hairline py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <h2 className="font-display text-(length:--text-heading) text-ink">
                Once you land
              </h2>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-3 md:col-span-8 md:col-start-5">
              {arrivalNotes.map((n, i) => (
                <Reveal key={n.title} delay={i * 0.06}>
                  <h3 className="font-display text-xl text-ink">{n.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{n.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-10 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-3">
            <h2 className="font-display text-(length:--text-heading) text-ink">
              The address
            </h2>
          </Reveal>
          <div className="md:col-span-8 md:col-start-5">
            <Reveal>
              <address className="font-display text-xl not-italic leading-relaxed text-ink">
                {site.name}
                <br />
                {site.address.line1},
                <br />
                {site.address.line2},
                <br />
                {site.address.city}, {site.address.country}
              </address>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid"
                >
                  Open in Google Maps
                </a>
                <a
                  href={whatsappUrl("Hi! Could you arrange a pickup for me? My arrival details:")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Arrange a pickup
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <iframe
                title="Palolem Heights on Google Maps"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full rounded-[2px] border border-hairline grayscale-[0.35]"
              />
            </Reveal>
          </div>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
