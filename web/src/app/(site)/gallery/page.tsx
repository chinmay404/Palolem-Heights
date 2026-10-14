import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Lightbox } from "@/components/gallery/Lightbox";
import { CtaBand } from "@/components/sections/CtaBand";
import { fallbackRooms } from "@/content/rooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery — the house, the rooms, the coast",
  description:
    "Photographs of Palolem Heights, Canacona: the suites and their kitchenettes, the private pool, the house on the hill and the beaches of South Goa below it.",
  path: "/gallery",
  image: "/images/aerial-house-front.jpg",
  imageAlt: "Palolem Heights from the air among the palms",
});

const AERIAL = [
  { src: "/images/aerial-house-front.jpg", alt: "The house from the air, face on — four storeys of balconies under a red roof", caption: "From above" },
  { src: "/images/aerial-house-canopy.jpg", alt: "The house in a sea of palms and forest, seen from the drone", caption: "In the canopy" },
  { src: "/images/aerial-house-corner.jpg", alt: "The house from the air at an angle, palms crowding the garden", caption: "From above" },
  { src: "/images/aerial-house-wide.jpg", alt: "The house and its neighbours among the trees of Nagarcem, from the drone", caption: "Nagarcem" },
  { src: "/images/aerial-house-level.jpg", alt: "The house at balcony height from the drone, red roof and rooftop terrace", caption: "The roofline" },
];

const HOUSE = [
  { src: "/images/house-dusk.jpg", alt: "The house at dusk, every balcony lit", caption: "Dusk" },
  { src: "/images/pool-lamplit.jpg", alt: "The private stone-clad pool, lamplit under a timber ceiling", caption: "The pool" },
  { src: "/images/entrance.jpg", alt: "The glass entrance to reception with palms in pots", caption: "The entrance" },
  { src: "/images/reception.jpg", alt: "Reception — a white desk and a window on the garden", caption: "Reception" },
  { src: "/images/pool-lamplit-2.jpg", alt: "The pool from the far corner, stone walls and pebble border", caption: "The pool" },
  { src: "/images/house-dusk-2.jpg", alt: "The front of the house at blue hour", caption: "Blue hour" },
  { src: "/images/driveway.jpg", alt: "The drive along the side of the house after monsoon rain", caption: "The drive" },
  { src: "/images/house-dusk-rain.jpg", alt: "The lit house reflected in rainwater on the road", caption: "Monsoon evening" },
  { src: "/images/sign-lamplight.jpg", alt: "The Palolem Heights sign in lamplight on the stone wall by the pool", caption: "Evening" },
  { src: "/images/approach.jpg", alt: "The house seen from the lane as you arrive", caption: "Arriving" },
  { src: "/images/facade.jpg", alt: "The white four-storey house with balconies among the trees of Nagarcem", caption: "The house" },
  { src: "/images/pool-wide.jpg", alt: "The pool in daylight under its ceiling", caption: "The pool by day" },
];

const COAST = [
  { src: "/images/palolem-beach-aerial.jpg", alt: "Palolem Beach from above — the crescent of sand and palms", caption: "Palolem Beach, 1 km" },
  { src: "/images/surroundings-hills.jpg", alt: "Mist over the green hills of Canacona", caption: "The hills behind the house" },
  { src: "/images/agonda-beach.jpg", alt: "Empty golden sand and surf at Agonda", caption: "Agonda Beach, 8 km" },
  { src: "/images/agonda-beach-2.jpg", alt: "Wide sand and gentle surf on a South Goa beach", caption: "South Goa" },
];

export default function GalleryPage() {
  const rooms = fallbackRooms.map((r) => ({
    name: r.name,
    images: r.images.map((src, i) => ({
      src,
      alt: `${r.name} — photograph ${i + 1}`,
      caption: r.name,
    })),
  }));

  return (
    <>
      <PageHero
        kicker="Photographs"
        title="The house, the rooms, the coast."
        intro="Our own photographs, unretouched. What you see is what you check into."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />

      <div className="mx-auto max-w-[1440px] space-y-24 px-5 pb-28 sm:px-10">
        <section>
          <h2 className="label-caps border-t border-hairline pt-4 text-muted">
            From the air
          </h2>
          <Lightbox images={AERIAL} layout="masonry" className="mt-8" />
        </section>

        <section>
          <h2 className="label-caps border-t border-hairline pt-4 text-muted">
            The house & pool
          </h2>
          <Lightbox images={HOUSE} layout="masonry" className="mt-8" />
        </section>

        {rooms.map((r) => (
          <section key={r.name}>
            <h2 className="label-caps border-t border-hairline pt-4 text-muted">
              {r.name}
            </h2>
            <Lightbox images={r.images} layout="masonry" className="mt-8" />
          </section>
        ))}

        <section>
          <h2 className="label-caps border-t border-hairline pt-4 text-muted">
            Below the hill
          </h2>
          <Lightbox images={COAST} layout="masonry" className="mt-8" />
        </section>
      </div>

      <CtaBand />
    </>
  );
}
