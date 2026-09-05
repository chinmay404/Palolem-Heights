import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { places, kindLabel } from "@/content/explore";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/env";

export const metadata: Metadata = pageMetadata({
  title: "Things to do near Palolem — beaches, forts, waterfalls",
  description:
    "Nine places within reach of Palolem Heights: Palolem, Colomb, Patnem, Butterfly and Agonda beaches, Galgibaga's turtle sands, Cabo de Rama fort, Cotigao forest and the Netravali waterfalls — with real distances and how to get there.",
  path: "/explore",
  image: "/images/agonda-beach.jpg",
  imageAlt: "An empty stretch of sand and surf in South Goa",
});

export default function ExplorePage() {
  const near = places.filter((p) => p.km <= 5);
  const day = places.filter((p) => p.km > 5);

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Things to do near Palolem Heights",
    itemListElement: places.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${siteUrl}/explore/${p.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />
      <PageHero
        kicker="Canacona · South Goa"
        title="The quiet south, from above."
        intro="North Goa is the party. Down here it is fishing boats, rainforest hills and three beaches you can walk between before breakfast."
        crumbs={[{ name: "Explore", path: "/explore" }]}
        image={{
          src: "/images/surroundings-hills.jpg",
          alt: "Mist over the green hills of Canacona, South Goa",
        }}
      />

      <Group
        kicker="On foot or a short ride"
        title="Within five kilometres."
        items={near}
      />

      <section className="relative h-[55vh] min-h-[340px] overflow-hidden">
        <Image
          src="/images/agonda-beach-2.jpg"
          alt="Agonda beach — wide sand and gentle surf, twenty minutes north"
          fill
          sizes="100vw"
          className="photo-grade object-cover"
        />
      </section>

      <Group
        kicker="Half a day, or a whole one"
        title="When the sand is done with you."
        items={day}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-y border-hairline py-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl font-display text-xl leading-snug text-ink sm:text-2xl">
              Scooters rent by the day in Palolem. For the fort, the falls or
              an airport run, we arrange a driver we trust at a fixed price.
            </p>
            <Link href="/getting-here" className="nav-link label-caps text-ink">
              Getting here &amp; around →
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

function Group({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: typeof places;
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 md:py-32">
      <Reveal>
        <p className="label-caps text-muted">{kicker}</p>
        <h2 className="mt-4 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
          {title}
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.08}>
            <Link href={`/explore/${p.slug}`} className="img-frame group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="img-zoom photo-grade object-cover"
                />
              </div>
              <p className="label-caps mt-5 flex items-center justify-between text-muted">
                <span>{kindLabel[p.kind]}</span>
                <span>{p.distance}</span>
              </p>
              <h3 className="mt-2 font-display text-2xl text-ink">{p.name}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{p.summary}</p>
              <span className="nav-link label-caps mt-4 inline-flex items-center gap-2.5 text-ink">
                Read more <span aria-hidden="true">→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
