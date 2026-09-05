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
  image: "/images/pool-wide.jpg",
  imageAlt: "The private pool at Palolem Heights",
});

const HOUSE = [
  { src: "/images/facade.jpg", alt: "The white four-storey house with balconies among the trees of Nagarcem", caption: "The house" },
  { src: "/images/pool-wide.jpg", alt: "The private stone-clad pool under a woven ceiling", caption: "The pool" },
  { src: "/images/sign-lamplight.jpg", alt: "The Palolem Heights sign in lamplight on the stone wall by the pool", caption: "Evening" },
  { src: "/images/pool.jpg", alt: "The pool from the deck, looking towards the entrance", caption: "The pool" },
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
