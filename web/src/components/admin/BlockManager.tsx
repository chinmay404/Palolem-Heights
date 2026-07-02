"use client";

import { useState, useTransition } from "react";
import { addBlockedDates, removeBlockedDates } from "@/lib/admin/actions";
import { formatDateShort } from "@/lib/format";

type Block = {
  id: string;
  room_type_id: string | null;
  start_date: string;
  end_date: string;
  reason: string | null;
};

type RoomOption = { id: string; name: string };

export function BlockManager({
  blocks,
  rooms,
}: {
  blocks: Block[];
  rooms: RoomOption[];
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [roomTypeId, setRoomTypeId] = useState<string>("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  function roomName(id: string | null) {
    if (!id) return "Whole property";
    return rooms.find((r) => r.id === id)?.name ?? "Room";
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await addBlockedDates({
        roomTypeId: roomTypeId || null,
        startDate,
        endDate: endDate || startDate,
        reason: reason || undefined,
      });
      if (!res.ok) setError(res.error ?? "Failed");
      else {
        setStartDate("");
        setEndDate("");
        setReason("");
      }
    });
  }

  return (
    <div>
      <form
        onSubmit={submit}
        className="grid gap-3 rounded-xl border border-hairline-day p-4 sm:grid-cols-[1fr_auto_auto_1fr_auto]"
      >
        <label className="block text-xs">
          <span className="text-muted-day">Applies to</span>
          <select
            value={roomTypeId}
            onChange={(e) => setRoomTypeId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
          >
            <option value="">Whole property</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs">
          <span className="text-muted-day">From (incl.)</span>
          <input
            required
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="mt-1 rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
          />
        </label>
        <label className="block text-xs">
          <span className="text-muted-day">To (incl.)</span>
          <input
            type="date"
            value={endDate}
            min={startDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="mt-1 rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day"
          />
        </label>
        <label className="block text-xs">
          <span className="text-muted-day">Reason (optional)</span>
          <input
            value={reason}
            maxLength={300}
            onChange={(e) => setReason(e.target.value)}
            placeholder="maintenance, OTA booking…"
            className="mt-1 w-full rounded-lg border border-hairline-day bg-transparent px-2.5 py-2 text-sm text-ink-day placeholder:text-muted-day/60"
          />
        </label>
        <button
          type="submit"
          disabled={pending || !startDate}
          className="self-end rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-ink hover:bg-primary-deep disabled:opacity-50"
        >
          Block dates
        </button>
      </form>
      {error && <p className="mt-2 text-xs text-danger">{error}</p>}

      <ul className="mt-4 divide-y divide-hairline-day">
        {blocks.length === 0 && (
          <li className="py-3 text-sm text-muted-day">
            No blocked dates. Use blocks for maintenance or OTA bookings so the
            website can't double-sell those nights.
          </li>
        )}
        {blocks.map((b) => (
          <li
            key={b.id}
            className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
          >
            <span>
              <strong>{roomName(b.room_type_id)}</strong> ·{" "}
              {formatDateShort(b.start_date)} → {formatDateShort(b.end_date)}
              {b.reason ? (
                <span className="text-muted-day"> · {b.reason}</span>
              ) : null}
            </span>
            <button
              type="button"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  await removeBlockedDates(b.id);
                })
              }
              className="text-xs text-danger hover:underline disabled:opacity-50"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
