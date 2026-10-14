import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { RoomsTeaser } from "@/components/sections/RoomsTeaser";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { getRoomTypes } from "@/lib/data/rooms";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

// Dynamic so the "from ₹…" line follows the rate set in /admin/rates.
export async function generateMetadata(): Promise<Metadata> {
  const rooms = await getRoomTypes();
  const lowest = Math.min(...rooms.map((r) => r.basePriceInr));
  return pageMetadata({
    title: "Rooms & suites with kitchenette",
    description: `Two suite types at Palolem Heights, Canacona: the Premium Room and the Premium Room with Balcony. Kitchenette, AC, ensuite, breakfast included, from ${formatINR(lowest)} a night.`,
    path: "/rooms",
    image: "/images/balcony-room-1.jpg",
    imageAlt: "A suite at Palolem Heights with the balcony doors open to the palms",
  });
}

export const revalidate = 300;

export default async function RoomsPage() {
  const rooms = await getRoomTypes();

  // compare rows: a feature is ticked when the room lists it
  const compare = [
    "Kitchenette with utensils",
    "Fridge & dining area",
    "Air conditioning",
    "Ensuite bathroom & hot shower",
    "Smart TV",
    "Fast Wi-Fi",
    "Continental breakfast",
    "Private balcony",
    "Hillside view",
  ];
  const has = (room: (typeof rooms)[number], f: string) =>
    room.features.some((x) => x.toLowerCase() === f.toLowerCase());

  return (
    <>
      <PageHero
        kicker="The suites"
        title="Rooms with a kitchen and a view."
        intro="Two suite types, one difference: the balcony. Both come with everything a long, slow stay needs — and breakfast."
        crumbs={[{ name: "Rooms", path: "/rooms" }]}
      />

      <RoomsTeaser rooms={rooms} heading={false} />

      {/* compare */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 md:py-32">
        <Reveal>
          <p className="label-caps text-muted">Side by side</p>
          <h2 className="mt-4 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
            Same suite inside. The balcony is the difference.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="label-caps py-4 pr-4 text-left font-medium text-muted">
                    &nbsp;
                  </th>
                  {rooms.map((r) => (
                    <th
                      key={r.slug}
                      scope="col"
                      className="py-4 pr-4 text-left font-display text-lg font-normal text-ink"
                    >
                      <Link href={`/rooms/${r.slug}`} className="nav-link">
                        {r.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-hairline">
                  <th scope="row" className="label-caps py-3.5 pr-4 text-left font-medium text-muted">
                    From
                  </th>
                  {rooms.map((r) => (
                    <td key={r.slug} className="py-3.5 pr-4 text-ink">
                      {formatINR(r.basePriceInr)} / night
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-hairline">
                  <th scope="row" className="label-caps py-3.5 pr-4 text-left font-medium text-muted">
                    Size · sleeps
                  </th>
                  {rooms.map((r) => (
                    <td key={r.slug} className="py-3.5 pr-4 text-ink">
                      {r.sizeLabel} · {r.maxGuests}
                    </td>
                  ))}
                </tr>
                {compare.map((f) => (
                  <tr key={f} className="border-b border-hairline">
                    <th scope="row" className="py-3.5 pr-4 text-left font-normal text-muted">
                      {f}
                    </th>
                    {rooms.map((r) => (
                      <td key={r.slug} className="py-3.5 pr-4 text-ink">
                        {has(r, f) ? (
                          <span aria-label="Included">✓</span>
                        ) : (
                          <span className="text-hairline-strong" aria-label="Not included">
                            —
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td />
                  {rooms.map((r) => (
                    <td key={r.slug} className="pt-6 pr-4">
                      <Link href={`/book?room=${r.slug}`} className="btn btn-ghost">
                        Check dates
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <FaqTeaser />
      <CtaBand />
    </>
  );
}
