"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { EASE } from "@/components/motion/Reveal";
import { AvailabilityBar } from "@/components/booking/AvailabilityBar";

// One quiet line over the photograph — the photograph is the design.
// The only furniture: a slim hairline availability bar at the base.
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden bg-night">
      {/* The photograph holds still. Scroll-linked drift and zoom were removed
          2026-09-05 at the owner's request — the image is the design, and it
          should not swim under the type. */}
      <div className="absolute inset-0">
        <Image
          src="/images/palolem-beach-aerial.jpg"
          alt="Palolem Beach from above — a crescent of sand, palms and calm sea in South Goa"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="photo-grade object-cover"
        />
      </div>

      {/* evening veils for legibility */}
      <div
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-night/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-night/90 via-night/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10">
        <m.p
          data-hero-anim
          className="label-caps text-ink-night/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0.2 : 1, ease: EASE, delay: 0.2 }}
        >
          Palolem · Canacona · South Goa
        </m.p>

        <div className="overflow-hidden pb-1">
          <m.h1
            data-hero-anim
            className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink-night"
            initial={{ y: "104%" }}
            animate={{ y: 0 }}
            transition={{
              duration: reduce ? 0.2 : 1.1,
              ease: EASE,
              delay: reduce ? 0 : 0.35,
            }}
          >
            The quiet height above the beach.
          </m.h1>
        </div>

        <m.p
          data-hero-anim
          className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-night/85"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0.2 : 1, ease: EASE, delay: 0.7 }}
        >
          Suites with kitchenettes, a private pool and breakfast included —
          Palolem&rsquo;s sand a barefoot kilometre below.
        </m.p>
      </div>

      {/* slim availability bar */}
      <m.div
        data-hero-anim
        className="relative mx-auto mt-10 w-full max-w-[1440px] px-5 pb-8 sm:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0.2 : 1, ease: EASE, delay: 0.9 }}
      >
        <AvailabilityBar tone="night" />
      </m.div>
    </section>
  );
}
