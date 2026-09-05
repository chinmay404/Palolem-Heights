"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toIsoDate } from "@/lib/format";

// The slim hero strip made real: two native date fields and a guest count
// that hand off to /book with the dates pre-filled. Native action/method
// mean the same handoff works before hydration and without JavaScript. Native inputs because
// they are what a phone does best; styled to the hairline register.
export function AvailabilityBar({ tone = "night" }: { tone?: "night" | "day" }) {
  const router = useRouter();
  const today = useMemo(() => toIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const minOut = useMemo(() => {
    if (!checkIn) return today;
    const d = new Date(`${checkIn}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return toIsoDate(d);
  }, [checkIn, today]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (checkIn) q.set("in", checkIn);
    if (checkOut && checkOut > checkIn) q.set("out", checkOut);
    q.set("guests", String(guests));
    router.push(`/book?${q.toString()}`);
  }

  const night = tone === "night";
  const label = night ? "text-ink-night/60" : "text-muted";
  const text = night ? "text-ink-night" : "text-ink";
  const rule = night ? "bg-hairline-night" : "bg-hairline";
  const field = `w-full bg-transparent font-display text-lg outline-none ${text} [color-scheme:${night ? "dark" : "light"}]`;

  return (
    <form
      action="/book"
      method="get"
      onSubmit={submit}
      className={`grid items-center gap-y-4 border ${
        night
          ? "border-hairline-night bg-night/45 text-ink-night backdrop-blur-[2px]"
          : "border-hairline bg-bg"
      } px-5 py-4 sm:grid-cols-[1fr_auto_1fr_auto_auto_auto] sm:gap-x-8 sm:px-8`}
      aria-label="Check availability"
    >
      <label className="block">
        <span className={`label-caps block ${label}`}>Check-in</span>
        <input
          type="date"
          name="in"
          min={today}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (checkOut && checkOut <= e.target.value) setCheckOut("");
          }}
          className={`mt-1 ${field}`}
          aria-label="Check-in date"
        />
      </label>
      <span aria-hidden="true" className={`hidden h-8 w-px sm:block ${rule}`} />
      <label className="block">
        <span className={`label-caps block ${label}`}>Check-out</span>
        <input
          type="date"
          name="out"
          min={minOut}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className={`mt-1 ${field}`}
          aria-label="Check-out date"
        />
      </label>
      <span aria-hidden="true" className={`hidden h-8 w-px sm:block ${rule}`} />
      <label className="block">
        <span className={`label-caps block ${label}`}>Guests</span>
        <select
          name="guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className={`mt-1 ${field} cursor-pointer appearance-none pr-6`}
          aria-label="Number of guests"
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n} className="text-ink">
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className={`label-caps group flex min-h-11 items-center justify-center gap-3 border-t pt-4 sm:border-t-0 sm:pt-0 ${
          night ? "border-hairline-night" : "border-hairline"
        }`}
      >
        Check availability
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-500 ease-(--ease-out) group-hover:translate-x-1.5"
        >
          →
        </span>
      </button>
    </form>
  );
}
