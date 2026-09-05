import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { places, kindLabel } from "@/content/explore";

// Three places, one line each. The full list lives at /explore.
export function ExploreTeaser() {
  const picks = [
    places.find((p) => p.slug === "palolem-beach")!,
    places.find((p) => p.slug === "agonda-beach")!,
    places.find((p) => p.slug === "cabo-de-rama-fort")!,
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-28 sm:px-10 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="label-caps text-muted">Around Palolem</p>
          <h2 className="mt-4 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
            The quiet south, within reach of the door.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/explore"
            className="nav-link label-caps inline-flex items-center gap-2.5 text-ink"
          >
            All places <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
        {picks.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link
              href={`/explore/${p.slug}`}
              className="img-frame group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="img-zoom photo-grade object-cover"
                />
              </div>
              <p className="label-caps mt-5 flex items-center justify-between text-muted">
                <span>{kindLabel[p.kind]}</span>
                <span>{p.distance}</span>
              </p>
              <h3 className="mt-2 font-display text-2xl text-ink">{p.name}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{p.summary}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
