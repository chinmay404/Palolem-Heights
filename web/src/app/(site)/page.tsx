import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { HouseIntro } from "@/components/sections/HouseIntro";
import { Descent } from "@/components/sections/Descent";
import { RoomsTeaser } from "@/components/sections/RoomsTeaser";
import { Amenities } from "@/components/sections/Amenities";
import { ExploreTeaser } from "@/components/sections/ExploreTeaser";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { ReviewsBand } from "@/components/sections/ReviewsBand";
import { CtaBand } from "@/components/sections/CtaBand";
import { StayInSouthGoa } from "@/components/sections/StayInSouthGoa";
import { getRoomTypes } from "@/lib/data/rooms";
import { distances } from "@/content/site";
import { hotelJsonLd } from "@/lib/seo";

export const revalidate = 300;

export default async function HomePage() {
  const rooms = await getRoomTypes();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd(rooms)) }}
      />

      <Hero />

      {/* real distances — the facts, set quietly */}
      <div className="border-b border-hairline">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-10 gap-y-3 px-5 py-7 sm:justify-between sm:px-10">
          {distances.slice(0, 5).map((d) =>
            d.slug ? (
              <Link
                key={d.place}
                href={`/explore/${d.slug}`}
                className="label-caps nav-link text-muted"
              >
                <span className="text-ink">{d.place}</span>
                <span aria-hidden="true" className="mx-2 text-hairline-strong">
                  —
                </span>
                {d.km} km
              </Link>
            ) : (
              <span key={d.place} className="label-caps text-muted">
                <span className="text-ink">{d.place}</span>
                <span aria-hidden="true" className="mx-2 text-hairline-strong">
                  —
                </span>
                {d.km} km
              </span>
            ),
          )}
        </div>
      </div>

      <HouseIntro />

      {/* no bottom padding: the Descent ends on a full-bleed film that
          meets the stone band of the rooms directly */}
      <div className="border-t border-hairline pt-24 md:pt-32">
        <Descent />
      </div>

      <RoomsTeaser rooms={rooms} />
      <Amenities />
      <ExploreTeaser />
      <StayInSouthGoa rooms={rooms} />
      <FaqTeaser />
      <ReviewsBand />
      <CtaBand />
    </>
  );
}
