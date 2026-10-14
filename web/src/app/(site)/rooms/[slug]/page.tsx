import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { Lightbox } from "@/components/gallery/Lightbox";
import { RoomBookingCard } from "@/components/booking/RoomBookingCard";
import { WhatsAppReserveCard } from "@/components/booking/WhatsAppReserveCard";
import { bookingMode } from "@/lib/env";
import { CtaBand } from "@/components/sections/CtaBand";
import { roomEditorial } from "@/content/rooms";
import { getRoomBySlug, getRoomTypes } from "@/lib/data/rooms";
import { siteUrl } from "@/lib/env";
import { formatINR } from "@/lib/format";
import { hotelId, pageMetadata } from "@/lib/seo";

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
  return pageMetadata({
    title: `${room.name} — from ${formatINR(room.basePriceInr)} a night`,
    description: `${room.tagline} ${room.sizeLabel}, sleeps ${room.maxGuests}, kitchenette, AC, ensuite, breakfast included. Live availability at Palolem Heights, Canacona, South Goa.`,
    path: `/rooms/${room.slug}`,
    image: room.images[0],
    imageAlt: `${room.name} at Palolem Heights`,
  });
}

export default async function RoomPage({ params }: { params: Params }) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) notFound();

  const rooms = await getRoomTypes();
  const other = rooms.find((r) => r.slug !== room.slug);
  const editorial = roomEditorial[room.slug];
  const hasBalcony = room.features.some((f) =>
    f.toLowerCase().includes("balcony"),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    "@id": `${siteUrl}/rooms/${room.slug}#room`,
    name: room.name,
    description: room.description,
    url: `${siteUrl}/rooms/${room.slug}`,
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.maxGuests,
      unitText: "guests",
    },
    amenityFeature: room.features.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    containedInPlace: { "@id": hotelId },
    image: room.images.map((i) => `${siteUrl}${i}`),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: room.basePriceInr,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/book?room=${room.slug}`,
    },
  };

  const gallery = room.images.map((src, i) => ({
    src,
    alt: `${room.name} at Palolem Heights — photograph ${i + 1}`,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-10 md:pt-40">
        <Breadcrumbs
          crumbs={[
            { name: "Rooms", path: "/rooms" },
            { name: room.name, path: `/rooms/${room.slug}` },
          ]}
        />

        <header className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label-caps text-muted">
              {room.sizeLabel} · Sleeps {room.maxGuests}
              {hasBalcony ? " · Private balcony" : " · Garden side"}
            </p>
            <h1 className="mt-3 max-w-[16ch] font-display text-(length:--text-display) leading-[1.12] text-ink">
              {room.name}
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted">{room.tagline}</p>
          </div>
          <p className="text-sm text-muted md:col-span-4 md:text-right">
            From{" "}
            <span className="font-display text-2xl text-ink">
              {formatINR(room.basePriceInr)}
            </span>{" "}
            per night
            <br />
            <span className="label-caps">breakfast included · pay at the property</span>
          </p>
        </header>

        {/* lead + two supporting frames */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Reveal clip className="md:col-span-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2px]">
              <Image
                src={room.images[0]}
                alt={`${room.name} — the suite with bed, kitchenette and dining corner`}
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
                    alt={`${room.name} — detail ${i + 2}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="photo-grade object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_400px]">
          <div>
            <Reveal>
              <p className="max-w-prose font-display text-xl leading-relaxed text-ink sm:text-2xl">
                {room.description}
              </p>
            </Reveal>

            {editorial && (
              <Reveal delay={0.08}>
                <div className="mt-8 max-w-prose space-y-5 text-[0.9375rem] leading-relaxed text-muted">
                  {editorial.story.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <p className="label-caps text-ink">
                    Ideal for · {editorial.idealFor}
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.1}>
              <h2 className="mt-14 font-display text-(length:--text-heading) text-ink">
                In the room
              </h2>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {room.features.map((f) => (
                  <div key={f} className="spec-row sm:[&:nth-last-child(2)]:border-b">
                    <dt className="text-sm text-ink">{f}</dt>
                    <dd className="label-caps text-muted">included</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-14 font-display text-(length:--text-heading) text-ink">
                Good to know
              </h2>
              <dl className="mt-6">
                {[
                  ["Check-in", "12:00 – 23:00 · tell us your arrival time"],
                  ["Check-out", "by 11:00"],
                  ["Occupancy", `up to ${room.maxGuests} adults · ask about a small child`],
                  ["Payment", "at the property · cash, card or UPI"],
                  ["Cancellation", "free while your request is pending"],
                ].map(([t, d]) => (
                  <div key={t} className="spec-row">
                    <dt className="label-caps text-ink">{t}</dt>
                    <dd className="text-right text-sm text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {room.images.length > 3 && (
              <div className="mt-14">
                <Reveal>
                  <h2 className="font-display text-(length:--text-heading) text-ink">
                    More of the room
                  </h2>
                </Reveal>
                <Lightbox images={gallery.slice(3)} className="mt-6" />
              </div>
            )}

            {other && (
              <Reveal>
                <div className="mt-14 border-t border-hairline pt-8">
                  <p className="label-caps text-muted">Or</p>
                  <p className="mt-2 font-display text-xl text-ink">
                    <Link href={`/rooms/${other.slug}`} className="nav-link">
                      {other.name}
                    </Link>
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {other.tagline} From {formatINR(other.basePriceInr)} a night.
                  </p>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            {bookingMode === "live" ? (
              <RoomBookingCard room={room} />
            ) : (
              <WhatsAppReserveCard room={room} />
            )}
          </aside>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
