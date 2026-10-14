import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// The first thing after the hero: who we are, in three sentences, beside
// the house itself. Asymmetric 5/6 pair, the luxury-hotel "welcome" beat.
export function HouseIntro() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 md:py-32">
      <div className="grid gap-12 md:grid-cols-12 md:items-center">
        <Reveal clip className="md:col-span-5">
          <div className="img-frame relative aspect-[4/5] overflow-hidden rounded-[2px]">
            <Image
              src="/images/aerial-house-front.jpg"
              alt="The Palolem Heights house from the air — four storeys of balconies under a red roof, wrapped in palms"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="img-zoom photo-grade object-cover object-[46%_50%]"
            />
          </div>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="label-caps text-muted">Welcome</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
              A family-run house on the hill above Palolem.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 max-w-prose space-y-4 text-[0.9375rem] leading-relaxed text-muted">
              <p>
                Palolem Heights is ten suites in a white house on the green rise
                behind the beach. Every suite has its own kitchenette and
                dining corner, so a week here feels like living in South Goa
                rather than passing through it.
              </p>
              <p>
                There is a stone-clad pool that belongs only to the house,
                breakfast made when you wake, free parking, and a host on
                WhatsApp who will find you a driver, a scooter or a table by
                the water. The beach is twelve minutes downhill.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 sm:grid-cols-4">
              {[
                ["10", "suites"],
                ["1 km", "to the sand"],
                ["Private", "pool"],
                ["Included", "breakfast"],
              ].map(([n, l]) => (
                <div key={l} className="border-t border-hairline pt-3">
                  <dt className="font-display text-2xl text-ink">{n}</dt>
                  <dd className="label-caps mt-1 text-muted">{l}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/the-house"
              className="nav-link label-caps mt-10 inline-flex items-center gap-2.5 text-ink"
            >
              About the house <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
