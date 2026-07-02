"use client";

import { useState, useTransition } from "react";
import { updateRoomSettings } from "@/lib/admin/actions";

type Room = {
  id: string;
  name: string;
  base_price_inr: number;
  total_units: number;
  max_guests: number;
};

export function RoomSettings({ room }: { room: Room }) {
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [price, setPrice] = useState(String(room.base_price_inr));
  const [units, setUnits] = useState(String(room.total_units));
  const [guests, setGuests] = useState(String(room.max_guests));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(false);
    setError(null);
    startTransition(async () => {
      const res = await updateRoomSettings(room.id, {
        basePriceInr: Number(price),
        totalUnits: Number(units),
        maxGuests: Number(guests),
      });
      if (!res.ok) setError(res.error ?? "Failed");
      else setSaved(true);
    });
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-wrap items-end gap-3 rounded-xl border border-hairline-day p-4"
    >
      <p className="w-full text-sm font-semibold sm:w-44">{room.name}</p>
      <label className="block text-xs">
        <span className="text-muted-day">₹ / night</span>
        <input
          type="number"
          min={500}
          max={200000}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="mt-1 w-28 rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
        />
      </label>
      <label className="block text-xs">
        <span className="text-muted-day">Rooms of this type</span>
        <input
          type="number"
          min={0}
          max={50}
          value={units}
          onChange={(e) => setUnits(e.target.value)}
          className="mt-1 w-24 rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
        />
      </label>
      <label className="block text-xs">
        <span className="text-muted-day">Max guests</span>
        <input
          type="number"
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="mt-1 w-20 rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-ink hover:bg-primary-deep disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save"}
      </button>
      {saved && <span className="text-xs text-primary-deep">Saved ✓</span>}
      {error && <span className="text-xs text-danger">{error}</span>}
    </form>
  );
}
