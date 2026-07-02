import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

const PILLARS = [
  {
    title: "A kitchen of your own",
    body: "Kettle, hob, utensils, fridge. Cook eggs at midnight, brew chai at dawn, keep the beer cold — long stays feel like living here, not visiting.",
  },
  {
    title: "A pool without strangers",
    body: "Stone-walled and private to the house. No swim-up bar, no queue for loungers — just water, shade and quiet.",
  },
  {
    title: "Rooms that work",
    body: "Dining table, wardrobe, sofa, fast Wi-Fi and air-conditioning that whispers. Breakfast is continental, made when you're actually awake.",
  },
] as const;

const FACTS = [
  ["Wi-Fi", "fast, everywhere"],
  ["Breakfast", "continental, included"],
  ["Parking", "free, on site"],
  ["Pool", "private, in season lit at night"],
  ["Concierge", "on WhatsApp, all day"],
] as const;

export function Amenities() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-28 sm:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <Reveal>
            <p className="label-caps text-muted">The house</p>
            <h2 className="mt-4 max-w-[16ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
              Built for slow mornings.
            </h2>
          </Reveal>
          <div className="mt-12 space-y-10">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <h3 className="font-display text-xl text-ink">{p.title}</h3>
                <p className="mt-2 max-w-prose text-[0.9375rem] text-muted">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal clip>
            <div className="img-frame relative aspect-[3/4] overflow-hidden rounded-[2px] md:mt-6">
              <Image
                src="/images/facade.jpg"
                alt="The Palolem Heights house — four storeys of balconies above the palms"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="img-zoom photo-grade object-cover object-[50%_32%]"
              />
            </div>
            <p className="label-caps mt-3 text-muted">
              The house · Nagarcem, Palolem
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-8">
              {FACTS.map(([term, detail]) => (
                <div
                  key={term}
                  className="flex items-baseline justify-between gap-6 border-t border-hairline py-3.5 last:border-b"
                >
                  <dt className="label-caps text-ink">{term}</dt>
                  <dd className="text-sm text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
