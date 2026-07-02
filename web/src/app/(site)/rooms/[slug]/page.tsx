import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { RoomBookingCard } from "@/components/booking/RoomBookingCard";
import { roomEditorial } from "@/content/rooms";
import { getRoomBySlug, getRoomTypes } from "@/lib/data/rooms";
import { siteUrl } from "@/lib/env";
import { formatINR } from "@/lib/format";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const rooms = await getRoomTypes();
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.tagline} From ${formatINR(room.basePriceInr)}/night at Palolem Heights, Canacona, South Goa.`,
    openGraph: { images: [{ url: room.images[0] }] },
  };
}

export default async function RoomPage({ params }: { params: Params }) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) notFound();

  const editorial = roomEditorial[room.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    description: room.description,
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.maxGuests,
      unitText: "guests",
    },
    containedInPlace: { "@type": "Hotel", name: "Palolem Heights" },
    image: room.images.map((i) => `${siteUrl}${i}`),
  };

  return (
    <div className="bg-bg-day">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-24 sm:px-8 md:pt-28">
        <header className="max-w-2xl">
          <p className="label-caps text-muted">
            {room.sizeLabel} · Sleeps {room.maxGuests}
          </p>
          <h1 className="mt-3 font-display text-(length:--text-title) leading-[1.15] text-ink-day">
            {room.name}
          </h1>
          <p className="mt-3 text-lg text-muted-day">{room.tagline}</p>
        </header>

        {/* gallery */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal clip className="md:col-span-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2px]">
              <Image
                src={room.images[0]}
                alt={`${room.name} — main view`}
                fill
                priority
                sizes="(min-width: 768px) 66vw, 100vw"
                className="photo-grade object-cover"
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
            {room.images.slice(1, 3).map((img, i) => (
              <Reveal clip delay={0.1 + i * 0.08} key={img}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-[2px] md:aspect-auto md:h-full md:min-h-[10rem]">
                  <Image
                    src={img}
                    alt={`${room.name} — view ${i + 2}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="photo-grade object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div>
            <Reveal>
              <p className="max-w-prose text-lg leading-relaxed text-ink-day">
                {room.description}
              </p>
            </Reveal>

            {editorial && (
              <Reveal delay={0.08}>
                <div className="mt-8 max-w-prose space-y-5 border-l border-hairline-day pl-6 text-muted-day">
                  {editorial.story.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <p className="text-sm font-semibold text-ink-day">
                    Ideal for: {editorial.idealFor}
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-display text-xl text-ink-day">
                What's in the room
              </h2>
              <ul className="mt-5 grid max-w-xl grid-cols-1 gap-x-8 gap-y-3 text-sm text-ink-day/90 sm:grid-cols-2">
                {room.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-deep"
                    />
                    {f}
                  </li>
                ))}
                {room.sizeLabel && (
                  <li className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-deep"
                    />
                    {room.sizeLabel} of space
                  </li>
                )}
              </ul>
            </Reveal>

            {room.images.length > 3 && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {room.images.slice(3).map((img, i) => (
                  <Reveal clip delay={i * 0.08} key={img}>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[2px]">
                      <Image
                        src={img}
                        alt={`${room.name} — view ${i + 4}`}
                        fill
                        sizes="(min-width: 640px) 45vw, 100vw"
                        className="photo-grade object-cover"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <RoomBookingCard room={room} />
          </aside>
        </div>
      </div>
    </div>
  );
}
