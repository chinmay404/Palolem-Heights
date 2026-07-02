"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE } from "@/components/motion/Reveal";

// One quiet line over the photograph — the photograph is the design.
// The only furniture: a slim hairline availability bar at the base.
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 900], [0, 140]);
  const imgScale = useTransform(scrollY, [0, 900], [1.06, 1]);

  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden bg-night">
      <m.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: imgY, scale: imgScale }}
      >
        <Image
          src="/images/palolem-beach-aerial.jpg"
          alt="Palolem Beach from above — a crescent of sand, palms and calm sea in South Goa"
          fill
          priority
          sizes="100vw"
          className="photo-grade object-cover"
        />
      </m.div>

      {/* evening veils for legibility */}
      <div
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-night/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-night/85 via-night/35 to-transparent"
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
          A hillside retreat of suites with kitchenettes and a private pool —
          Palolem's sand a barefoot kilometre below.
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
        <Link
          href="/book"
          className="group flex items-center justify-between border border-hairline-night bg-night/40 px-5 py-4 text-ink-night backdrop-blur-[2px] transition-colors duration-500 hover:bg-night/70 sm:px-8"
        >
          <span className="hidden items-center gap-10 sm:flex">
            <span>
              <span className="label-caps block text-ink-night/60">
                Check-in
              </span>
              <span className="mt-1 block font-display text-lg">
                Choose a date
              </span>
            </span>
            <span aria-hidden="true" className="h-8 w-px bg-hairline-night" />
            <span>
              <span className="label-caps block text-ink-night/60">
                Check-out
              </span>
              <span className="mt-1 block font-display text-lg">
                Choose a date
              </span>
            </span>
            <span aria-hidden="true" className="h-8 w-px bg-hairline-night" />
            <span>
              <span className="label-caps block text-ink-night/60">Guests</span>
              <span className="mt-1 block font-display text-lg">2</span>
            </span>
          </span>
          <span className="font-display text-lg sm:hidden">
            Plan your stay
          </span>
          <span className="label-caps flex items-center gap-3">
            Check availability
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-500 group-hover:translate-x-1.5"
            >
              →
            </span>
          </span>
        </Link>
      </m.div>
    </section>
  );
}
