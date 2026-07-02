import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { distances } from "@/content/site";

export const metadata: Metadata = {
  title: "South Goa",
  description:
    "What to do around Palolem Heights: three beaches within a half-hour walk, a clifftop fort, rainforest waterfalls — the quiet south of Goa.",
};

const BEACHES = [
  {
    name: "Palolem",
    km: "1 km",
    body: "The crescent everyone comes for — a kilometre of calm, swimmable bay lined with palms. Kayak at sunrise, watch the fishing boats come in, eat thali with sand under your feet.",
  },
  {
    name: "Colomb Bay",
    km: "1.8 km",
    body: "The one most visitors miss: a rocky little cove between Palolem and Patnem with tide pools and two quiet cafés. Best at golden hour.",
  },
  {
    name: "Patnem",
    km: "2.1 km",
    body: "Palolem's calmer sister. Wider sand, fewer boats, yoga shalas at each end. The afternoon beach when you want a book and nobody's playlist.",
  },
] as const;

const FURTHER = [
  {
    name: "Cabo de Rama Fort",
    km: "22 km",
    body: "A crumbling Portuguese fort on cliffs above the Arabian Sea. Go for late afternoon light and stay for sunset over the water.",
  },
  {
    name: "Netravali Sanctuary",
    km: "31 km",
    body: "Rainforest, spice farms and the Savari and Mainapi waterfalls. Hire a scooter or ask us to arrange a driver — swim under a waterfall before lunch.",
  },
  {
    name: "Cotigao & the villages",
    km: "12 km",
    body: "Treetop watchtowers, butterfly trails and red-earth villages where Goa slows down another notch. Mornings are best for wildlife.",
  },
] as const;

export default function ExperiencesPage() {
  return (
    <>
      <div className="relative overflow-hidden bg-night">
        <div className="absolute inset-0">
          <Image
            src="/images/surroundings-hills.jpg"
            alt="Mist over the green hills of Canacona, South Goa"
            fill
            priority
            sizes="100vw"
            className="photo-grade object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-night/80" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-28 pt-40 sm:px-10 md:pt-52">
          <p className="label-caps text-ink-night/75">Canacona · South Goa</p>
          <h1 className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink-night">
            The quiet south, from above.
          </h1>
          <p className="mt-5 max-w-lg text-[0.9375rem] text-ink-night/85">
            North Goa is the party. Down here it's fishing boats, rainforest
            hills and three beaches you can walk between before breakfast.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10">
        <Reveal>
          <p className="label-caps text-muted">The beaches</p>
          <h2 className="mt-4 font-display text-(length:--text-title) leading-[1.15] text-ink">
            Three beaches, one walk.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {BEACHES.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.09}>
              <p className="label-caps border-t border-hairline pt-4 text-muted">
                {b.km} away
              </p>
              <h3 className="mt-3 font-display text-2xl text-ink">{b.name}</h3>
              <p className="mt-3 text-[0.9375rem] text-muted">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative h-[55vh] min-h-[340px] overflow-hidden">
        <Image
          src="/images/agonda-beach-2.jpg"
          alt="Agonda beach — wide sand and gentle surf, thirty minutes north"
          fill
          sizes="100vw"
          className="photo-grade object-cover"
        />
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10">
        <Reveal>
          <p className="label-caps text-muted">Further afield</p>
          <h2 className="mt-4 max-w-[22ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
            When the sand is done with you.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {FURTHER.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.09}>
              <p className="label-caps border-t border-hairline pt-4 text-muted">
                {f.km} away
              </p>
              <h3 className="mt-3 font-display text-2xl text-ink">{f.name}</h3>
              <p className="mt-3 text-[0.9375rem] text-muted">{f.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 border-y border-hairline py-8">
            <p className="label-caps text-muted">Getting here</p>
            <ul className="mt-5 grid gap-6 text-sm text-muted md:grid-cols-3">
              <li>
                <strong className="font-display text-base text-ink">
                  By train
                </strong>
                <br />
                Canacona station is 10 minutes away; Margao (34 km) connects to
                the Konkan line and Mumbai–Goa expresses.
              </li>
              <li>
                <strong className="font-display text-base text-ink">
                  By air
                </strong>
                <br />
                Dabolim (67 km) or Mopa (100 km); we can arrange a pickup, just
                say the word on WhatsApp.
              </li>
              <li>
                <strong className="font-display text-base text-ink">
                  Around town
                </strong>
                <br />
                Scooters rent by the day in Palolem; autos and taxis wait at
                the beach road. {distances[0].place} is {distances[0].km} km
                downhill.
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
