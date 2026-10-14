"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { updateRoomSettings } from "@/lib/admin/actions";
import { formatINR } from "@/lib/format";

type Room = {
  id: string;
  slug: string;
  name: string;
  base_price_inr: number;
  total_units: number;
  max_guests: number;
};

const MIN_PRICE = 500;
const MAX_PRICE = 200000;

// One room's rate card. The owner types a nightly price and sees, beside it,
// exactly the line guests will read on the site. Save stays quiet until
// something actually changed.
export function RoomSettings({ room, image }: { room: Room; image?: string }) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSavedValues] = useState({
    price: room.base_price_inr,
    units: room.total_units,
    guests: room.max_guests,
  });
  const [price, setPrice] = useState(String(room.base_price_inr));
  const [units, setUnits] = useState(String(room.total_units));
  const [guests, setGuests] = useState(String(room.max_guests));

  const priceNum = Number(price);
  const priceValid =
    Number.isInteger(priceNum) && priceNum >= MIN_PRICE && priceNum <= MAX_PRICE;
  const dirty =
    priceNum !== saved.price ||
    Number(units) !== saved.units ||
    Number(guests) !== saved.guests;
  const change = priceValid ? priceNum - saved.price : 0;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!dirty || !priceValid) return;
    setStatus("idle");
    setError(null);
    startTransition(async () => {
      const res = await updateRoomSettings(room.id, {
        basePriceInr: priceNum,
        totalUnits: Number(units),
        maxGuests: Number(guests),
      });
      if (!res.ok) {
        setError(res.error ?? "Could not save");
        setStatus("error");
      } else {
        setSavedValues({
          price: priceNum,
          units: Number(units),
          guests: Number(guests),
        });
        setStatus("saved");
      }
    });
  }

  function reset() {
    setPrice(String(saved.price));
    setUnits(String(saved.units));
    setGuests(String(saved.guests));
    setStatus("idle");
    setError(null);
  }

  return (
    <form
      onSubmit={submit}
      className="grid overflow-hidden rounded-[2px] border border-hairline bg-bg md:grid-cols-[220px_1fr]"
    >
      <div className="relative aspect-[16/9] bg-surface md:aspect-auto">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 220px, 100vw"
            className="photo-grade object-cover"
          />
        )}
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl text-ink">{room.name}</h2>
          <a
            href={`/rooms/${room.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="label-caps nav-link text-muted"
          >
            View page ↗
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 items-end gap-5 sm:grid-cols-[1.4fr_1fr_1fr]">
          <label className="col-span-2 block sm:col-span-1">
            <span className="label-caps block text-muted">Nightly rate</span>
            <span className="relative mt-2 block">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-xl text-muted"
              >
                ₹
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={50}
                required
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  setStatus("idle");
                }}
                aria-invalid={!priceValid}
                className="field tabular font-display text-2xl"
                style={{ paddingLeft: "2.25rem" }}
              />
            </span>
          </label>
          <label className="block">
            <span className="label-caps block text-muted">Number of rooms</span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={50}
              required
              value={units}
              onChange={(e) => {
                setUnits(e.target.value);
                setStatus("idle");
              }}
              className="field tabular mt-2 text-lg"
            />
          </label>
          <label className="block">
            <span className="label-caps block text-muted">Max guests</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              required
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                setStatus("idle");
              }}
              className="field tabular mt-2 text-lg"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
          <p className="text-sm text-muted">
            Guests see{" "}
            <span className="text-ink">
              From{" "}
              <span className="font-display text-lg">
                {priceValid ? formatINR(priceNum) : "—"}
              </span>{" "}
              / night
            </span>
            {change !== 0 && (
              <span
                className={`label-caps ml-3 ${change > 0 ? "text-primary" : "text-accent-deep"}`}
              >
                {change > 0 ? "+" : "−"}
                {formatINR(Math.abs(change))}
              </span>
            )}
          </p>

          <div className="flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto">
            <span aria-live="polite" className="mr-auto text-sm sm:mr-0">
              {status === "saved" && !dirty && (
                <span className="admin-flash text-primary">Saved · live on the site</span>
              )}
              {status === "error" && <span className="text-danger">{error}</span>}
              {!priceValid && (
                <span className="text-danger">
                  {formatINR(MIN_PRICE)} – {formatINR(MAX_PRICE)}
                </span>
              )}
            </span>
            {dirty && (
              <button
                type="button"
                onClick={reset}
                disabled={pending}
                className="label-caps nav-link text-muted"
              >
                Undo
              </button>
            )}
            <button
              type="submit"
              disabled={!dirty || !priceValid || pending}
              className="btn btn-solid w-full px-6 sm:w-auto"
            >
              {pending ? "Saving…" : "Save rate"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
