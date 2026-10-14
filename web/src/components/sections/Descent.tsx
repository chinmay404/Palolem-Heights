"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { HillFilm } from "@/components/sections/HillFilm";

// The signature move: the page walks downhill from the suites to the sand.
// A desktop altitude rail ticks from ~60 m to sea level as you scroll.

const STEPS = [
  {
    altitude: "60 m above the sea",
    title: "Start in the canopy",
    body: "Your suite sits at the top of the walk — a kitchenette for morning chai, a fridge for mangoes, air-conditioning that hums low. Some doors open to a balcony over the palms.",
    image: "/images/balcony-room-3.jpg",
    alt: "A suite with the balcony door open to the palms of Canacona",
  },
  {
    altitude: "30 m above the sea",
    title: "Pause at the pool",
    body: "Halfway down, a stone-walled pool holds the day's heat at bay. It's private to the house, it's quiet, and in season we light it for evening swims.",
    image: "/images/pool-lamplit.jpg",
    alt: "The private stone-clad pool at Palolem Heights, lamplit under a timber ceiling",
  },
] as const;

export function Descent() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.9"],
  });
  const meters = useTransform(scrollYProgress, (v) =>
    String(Math.max(0, Math.round(60 - v * 60))),
  );
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} aria-label="From your door to the sand">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <h2 className="max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
            The way down is the best walk of the day.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-[96px_1fr] lg:grid-cols-[120px_1fr]">
          {/* altitude rail (desktop) */}
          <div className="relative hidden md:block" aria-hidden="true">
            <div className="sticky top-28 flex h-[60vh] flex-col items-center gap-5">
              <span className="label-caps text-muted">Altitude</span>
              <div className="relative w-px flex-1 bg-hairline">
                <m.div
                  className="absolute inset-x-0 top-0 origin-top bg-primary"
                  style={{ scaleY: reduce ? 1 : lineScale, height: "100%" }}
                />
              </div>
              <div className="text-center">
                <m.span className="font-display text-3xl text-ink tabular-nums">
                  {reduce ? "0" : meters}
                </m.span>
                <span className="label-caps mt-1 block text-muted">
                  m to the sea
                </span>
              </div>
            </div>
          </div>

          {/* steps */}
          <div className="space-y-24 md:space-y-32">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="grid items-center gap-10 md:grid-cols-12"
              >
                <Reveal
                  clip
                  className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2 md:col-start-6" : ""}`}
                >
                  <div className="img-frame relative aspect-[4/3] overflow-hidden rounded-[2px]">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="img-zoom photo-grade object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal
                  delay={0.12}
                  className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : ""}`}
                >
                  <p className="label-caps text-muted">{step.altitude}</p>
                  <h3 className="mt-3 font-display text-(length:--text-heading) leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-[0.9375rem] text-muted">
                    {step.body}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* sea level: full-bleed finale — the drone film from the roof to the bay */}
      <div className="relative mt-28 h-[78vh] min-h-[440px] overflow-hidden bg-night">
        <div className="absolute inset-0">
          <HillFilm />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-night/85 via-night/35 to-transparent"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-[1440px] px-5 pb-14 sm:px-10">
            <Reveal>
              <p className="label-caps text-ink-night/75">From the roof · Palolem bay</p>
              <p className="mt-3 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink-night">
                Twelve minutes, door to sand.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
