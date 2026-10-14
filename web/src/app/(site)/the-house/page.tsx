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
  image: "/images/house-dusk.jpg",
  imageAlt: "The Palolem Heights house at dusk, every balcony lit",
});

const CHAPTERS = [
  {
    kicker: "Arriving",
    title: "A front desk, and a person behind it.",
    body: [
      "Come up the drive, past the palms in pots, and the glass door opens onto a small bright reception with a window on the garden. Check-in runs from noon until eleven at night.",
      "Arriving late from the airport? Send us your time on WhatsApp so someone is ready for you.",
    ],
    image: "/images/reception.jpg",
    alt: "The reception at Palolem Heights — a white desk, a window onto the garden, a host at work",
    aspect: "aspect-[3/2]",
  },
  {
    kicker: "The pool",
    title: "Stone walls, a timber roof, nobody you don't know.",
    body: [
      "The pool sits inside the house — stone-clad walls, a pebble border, a timber ceiling that keeps the sun off at noon and holds the lamplight at night. It is used only by guests, which in practice means you will often have it to yourself.",
      "In season we light it in the evenings. It is not heated and never needs to be.",
    ],
    image: "/images/pool-lamplit-2.jpg",
    alt: "The private stone-clad pool at Palolem Heights, lamplit under its timber ceiling",
    aspect: "aspect-[5/4]",
  },
  {
    kicker: "The kitchenettes",
    title: "A hob, a fridge, a table. The difference between a room and a stay.",
    body: [
      "Every suite has a kitchenette along one wall: hob, kettle, sink, fridge, cupboards with the basics, and a dining table to eat at. Guests use it for breakfast eggs, midnight chai, the mangoes from Chaudi market and the prawns they bought off the boat.",
      "It is why people stay a fortnight here rather than three nights. A week in a room is a visit; a week with a kitchen is a life.",
    ],
    image: "/images/premium-room-4.jpg",
    alt: "A suite kitchenette at Palolem Heights — counter and sink under a window onto the trees, dining table beside it",
    aspect: "aspect-[3/2]",
  },
  {
    kicker: "Breakfast",
    title: "Continental, included, made when you wake.",
    body: [
      "Toast, eggs the way you like them, fruit, tea and coffee — brought when you are actually up, not at a fixed hour. It is simple on purpose; the beach shacks do the big lunches.",
    ],
    image: "/images/premium-room-3.jpg",
    alt: "The dining corner of a suite — glass table and two woven chairs, set for breakfast",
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
  { src: "/images/aerial-house-corner.jpg", alt: "The house from the air — red roof, white balconies, palms on every side" },
  { src: "/images/pool-lamplit.jpg", alt: "The private pool with stone walls and pebble border, lamplit" },
  { src: "/images/entrance.jpg", alt: "The glass entrance to reception, palms in pots either side" },
  { src: "/images/premium-room-1.jpg", alt: "Premium Room — the bed, wardrobe and kitchenette in one calm space" },
  { src: "/images/balcony-room-1.jpg", alt: "Premium Room with Balcony — the bed and the open balcony doors" },
  { src: "/images/house-dusk-2.jpg", alt: "The house at dusk, balconies lit" },
  { src: "/images/sign-lamplight.jpg", alt: "The Palolem Heights sign in lamplight on the stone wall" },
  { src: "/images/driveway.jpg", alt: "The drive along the side of the house after rain, planted with palms" },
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
          src: "/images/house-dusk.jpg",
          alt: "The Palolem Heights house at dusk, every balcony lit, palms either side",
          position: "50% 38%",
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

      {/* from above: the house in its canopy, full-bleed */}
      <figure className="relative h-[62vh] min-h-[360px] overflow-hidden bg-night">
        <Image
          src="/images/aerial-house-canopy.jpg"
          alt="Palolem Heights from the air — the white house with its red roof in a sea of palms and forest"
          fill
          sizes="100vw"
          className="photo-grade object-cover"
        />
        <figcaption className="label-caps absolute bottom-0 left-0 right-0 bg-gradient-to-t from-night/70 to-transparent px-5 pb-6 pt-16 text-ink-night/85 sm:px-10">
          From above · the house on the rise at Nagarcem, a kilometre up from the sand
        </figcaption>
      </figure>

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
