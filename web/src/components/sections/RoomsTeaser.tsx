import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { RoomType } from "@/content/rooms";
import { formatINR } from "@/lib/format";

function specRow(room: RoomType) {
  const specs = [room.sizeLabel, `Sleeps ${room.maxGuests}`, "Kitchenette"];
  if (room.features.some((f) => f.toLowerCase().includes("balcony"))) {
    specs.push("Private balcony");
  }
  return specs.filter(Boolean);
}

// Stone band: the two ways to stay. Spec rows, quiet prices, hover zoom.
export function RoomsTeaser({
  rooms,
  heading = true,
}: {
  rooms: RoomType[];
  heading?: boolean;
}) {
  return (
    <section
      className="border-y border-hairline bg-surface"
      aria-labelledby="rooms-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-10 md:py-36">
        {heading && (
          <Reveal>
            <p className="label-caps text-muted">The suites</p>
            <h2
              id="rooms-heading"
              className="mt-4 max-w-[22ch] font-display text-(length:--text-title) leading-[1.15] text-ink"
            >
              Two ways to stay, both with a kitchen.
            </h2>
            <p className="mt-5 max-w-lg text-[0.9375rem] text-muted">
              Every suite comes with a kitchenette, a dining corner and room to
              unpack. The difference is a private balcony over the palms.
            </p>
          </Reveal>
        )}

        <div className={`${heading ? "mt-20" : ""} space-y-24`}>
          {rooms.map((room, i) => (
            <article
              key={room.slug}
              className="grid items-center gap-10 md:grid-cols-12"
            >
              <Reveal
                clip
                className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <Link
                  href={`/rooms/${room.slug}`}
                  className="img-frame block overflow-hidden rounded-[2px]"
                  aria-label={`${room.name} — see the room`}
                >
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={room.images[0]}
                      alt={`${room.name} at Palolem Heights — bed, kitchenette and dining corner`}
                      fill
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="img-zoom photo-grade object-cover"
                    />
                  </div>
                </Link>
              </Reveal>

              <Reveal
                delay={0.12}
                className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}
              >
                <h3 className="font-display text-(length:--text-heading) leading-snug text-ink">
                  <Link href={`/rooms/${room.slug}`}>{room.name}</Link>
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted">
                  {room.tagline}
                </p>

                <p className="label-caps mt-6 border-y border-hairline py-3.5 text-muted">
                  {specRow(room).join("  ·  ")}
                </p>

                <p className="mt-5 text-sm text-muted">
                  From{" "}
                  <span className="font-display text-lg text-ink">
                    {formatINR(room.basePriceInr)}
                  </span>{" "}
                  per night · breakfast included
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="nav-link label-caps inline-flex items-center gap-2.5 text-ink"
                  >
                    Discover the room <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href={`/book?room=${room.slug}`}
                    className="nav-link label-caps inline-flex items-center gap-2.5 text-muted"
                  >
                    Check dates
                  </Link>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
