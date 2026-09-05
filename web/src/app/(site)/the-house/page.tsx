import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Lightbox } from "@/components/gallery/Lightbox";
import { CtaBand } from "@/components/sections/CtaBand";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "The house — pool, kitchenettes, breakfast",
  description:
    "Inside Palolem Heights: a family-run house of ten suites above Palolem Beach with a private stone-clad pool, a kitchenette in every room, continental breakfast and free parking.",
  path: "/the-house",
  image: "/images/facade.jpg",
  imageAlt: "The Palolem Heights house above the trees of Nagarcem",
});

const CHAPTERS = [
  {
    kicker: "The pool",
    title: "Stone walls, a woven roof, nobody you don't know.",
    body: [
      "The pool sits inside the house — stone-clad walls, a pebble border, a bamboo-and-timber ceiling that keeps the sun off at noon and holds the lamplight at night. It is used only by guests, which in practice means you will often have it to yourself.",
      "In season we light it in the evenings. It is not heated and never needs to be.",
    ],
    image: "/images/pool-wide.jpg",
    alt: "The private stone-clad pool under a woven ceiling at Palolem Heights",
    aspect: "aspect-[5/4]",
  },
  {
    kicker: "The kitchenettes",
    title: "A hob, a fridge, a table. The difference between a room and a stay.",
    body: [
      "Every suite has a kitchenette along one wall: hob, kettle, sink, fridge, cupboards with the basics, and a dining table to eat at. Guests use it for breakfast eggs, midnight chai, the mangoes from Chaudi market and the prawns they bought off the boat.",
      "It is why people stay a fortnight here rather than three nights. A week in a room is a visit; a week with a kitchen is a life.",
    ],
    image: "/images/room-premium-5.jpg",
    alt: "A Premium Room at Palolem Heights with the kitchenette, dining chairs and bed in one calm space",
    aspect: "aspect-[3/2]",
  },
  {
    kicker: "Breakfast",
    title: "Continental, included, made when you wake.",
    body: [
      "Toast, eggs the way you like them, fruit, tea and coffee — brought when you are actually up, not at a fixed hour. It is simple on purpose; the beach shacks do the big lunches.",
    ],
    image: "/images/room-balcony-6.jpg",
    alt: "A Premium Room with Balcony at Palolem Heights — bed, wardrobe and kitchenette",
    aspect: "aspect-[3/2]",
  },
];

const FACTS = [
  ["Suites", "10 · six Premium, four with balcony"],
  ["Pool", "private, stone-clad, partly covered"],
  ["Breakfast", "continental, included"],
  ["Wi-Fi", "fast, in every room"],
  ["Parking", "free, on site"],
  ["Air conditioning", "every suite"],
  ["Host", "on WhatsApp, all day"],
  ["Check-in / out", `${site.checkIn} · ${site.checkOut}`],
];

const GALLERY = [
  { src: "/images/facade.jpg", alt: "The white four-storey house with its balconies among the trees" },
  { src: "/images/pool-wide.jpg", alt: "The private pool with stone walls and pebble border" },
  { src: "/images/sign-lamplight.jpg", alt: "The Palolem Heights sign in lamplight on the stone wall" },
  { src: "/images/room-premium-1.jpg", alt: "Premium Room — wide view of the suite" },
  { src: "/images/room-balcony-4.jpg", alt: "Premium Room with Balcony — the suite opened to the outside" },
  { src: "/images/surroundings-hills.jpg", alt: "The green hills of Canacona above the house" },
];

export default function TheHousePage() {
  return (
    <>
      <PageHero
        kicker="The house"
        title="A white house on the green rise behind the beach."
        intro="Ten suites, one pool, a kitchen in every room and a family that runs it. This is what you are booking."
        crumbs={[{ name: "The house", path: "/the-house" }]}
        image={{
          src: "/images/facade.jpg",
          alt: "The Palolem Heights house among the trees of Nagarcem, Palolem",
          position: "50% 40%",
        }}
      />

      {/* chapters */}
      <div className="mx-auto max-w-[1440px] space-y-28 px-5 py-24 sm:px-10 md:space-y-36 md:py-32">
        {CHAPTERS.map((c, i) => (
          <section
            key={c.kicker}
            className="grid items-center gap-10 md:grid-cols-12"
          >
            <Reveal
              clip
              className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2 md:col-start-6" : ""}`}
            >
              <div className={`img-frame relative ${c.aspect} overflow-hidden rounded-[2px]`}>
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="img-zoom photo-grade object-cover"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.12}
              className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : ""}`}
            >
              <p className="label-caps text-muted">{c.kicker}</p>
              <h2 className="mt-3 max-w-[18ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
                {c.title}
              </h2>
              <div className="mt-5 max-w-prose space-y-4 text-[0.9375rem] leading-relaxed text-muted">
                {c.body.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      {/* facts */}
      <section className="border-y border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-10 md:grid-cols-12 md:py-32">
          <div className="md:col-span-4">
            <Reveal>
              <p className="label-caps text-muted">At a glance</p>
              <h2 className="mt-4 max-w-[14ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
                The house in eight lines.
              </h2>
              <p className="mt-5 max-w-sm text-[0.9375rem] text-muted">
                Anything not here, ask on WhatsApp — the answer comes from a
                person who is standing in the building.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
            <dl>
              {FACTS.map(([t, d]) => (
                <div key={t} className="spec-row">
                  <dt className="label-caps text-ink">{t}</dt>
                  <dd className="text-right text-sm text-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* gallery */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="label-caps text-muted">Photographs</p>
            <h2 className="mt-4 font-display text-(length:--text-title) leading-[1.15] text-ink">
              As it is, not as a brochure.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="nav-link label-caps inline-flex items-center gap-2.5 text-ink"
            >
              Full gallery <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <Lightbox images={GALLERY} className="mt-12" />
      </section>

      <CtaBand />
    </>
  );
}
