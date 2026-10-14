import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { places, placesBySlug, kindLabel } from "@/content/explore";
import { whatsappUrl } from "@/content/site";
import { pageMetadata, placeJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = placesBySlug[slug];
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} — ${p.distance} from Palolem Heights`,
    description: `${p.summary} How to get there from Palolem, when to go, and what to know.`,
    path: `/explore/${p.slug}`,
    image: p.image,
    imageAlt: p.imageAlt,
    type: "article",
  });
}

export default async function PlacePage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = placesBySlug[slug];
  if (!p) notFound();

  const idx = places.findIndex((x) => x.slug === p.slug);
  const next = places[(idx + 1) % places.length];
  const prev = places[(idx - 1 + places.length) % places.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd(p)) }}
      />
      <PageHero
        kicker={`${kindLabel[p.kind]} · ${p.distance} from the house`}
        title={p.name}
        intro={p.summary}
        crumbs={[
          { name: "Explore", path: "/explore" },
          { name: p.name, path: `/explore/${p.slug}` },
        ]}
        image={{ src: p.image, alt: p.imageAlt }}
      />

      <article className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <div className="max-w-prose space-y-5 text-[1.0625rem] leading-relaxed text-ink">
                {p.story.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-10 max-w-prose border-l border-hairline-strong pl-6 font-display text-xl leading-snug text-ink">
                Best time: {p.bestTime}
              </p>
            </Reveal>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.1}>
              <dl>
                <div className="spec-row">
                  <dt className="label-caps text-ink">Distance</dt>
                  <dd className="text-right text-sm text-muted">{p.distance}</dd>
                </div>
                <div className="spec-row">
                  <dt className="label-caps text-ink">Getting there</dt>
                  <dd className="max-w-[26ch] text-right text-sm text-muted">{p.travel}</dd>
                </div>
                {p.facts.map((f) => (
                  <div key={f.term} className="spec-row">
                    <dt className="label-caps text-ink">{f.term}</dt>
                    <dd className="max-w-[26ch] text-right text-sm text-muted">{f.detail}</dd>
                  </div>
                ))}
              </dl>
              {p.geo && (
                <a
                  href={`https://www.google.com/maps/dir/?api=1&origin=Palolem+Heights,+Canacona&destination=${p.geo.lat},${p.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link label-caps mt-6 inline-flex items-center gap-2.5 text-ink"
                >
                  Directions in Google Maps <span aria-hidden="true">↗</span>
                </a>
              )}
              <a
                href={whatsappUrl(`Hi! Can you help me plan a trip to ${p.name}?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-8"
              >
                Ask us to arrange it
              </a>
            </Reveal>
          </aside>
        </div>

        {/* prev / next */}
        <nav
          aria-label="More places"
          className="mt-24 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
        >
          <Link href={`/explore/${prev.slug}`} className="group">
            <span className="label-caps text-muted">← Previous</span>
            <span className="nav-link mt-2 block font-display text-xl text-ink">
              {prev.name}
            </span>
          </Link>
          <Link href={`/explore/${next.slug}`} className="group sm:text-right">
            <span className="label-caps text-muted">Next →</span>
            <span className="nav-link mt-2 block font-display text-xl text-ink">
              {next.name}
            </span>
          </Link>
        </nav>
      </article>

      <section className="relative h-[50vh] min-h-[320px] overflow-hidden">
        <Image
          src="/images/aerial-house-canopy.jpg"
          alt="The Palolem Heights house from the air among the palms — your base for all of it"
          fill
          sizes="100vw"
          className="photo-grade object-cover object-[50%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-10">
            <p className="label-caps text-ink-night/70">Your base</p>
            <p className="mt-2 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink-night">
              Back on the hill for dinner.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
