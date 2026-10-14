"use client";

import { useState, useTransition } from "react";
import { setBookingStatus } from "@/lib/admin/actions";

export function BookingActions({
  bookingId,
  status,
}: {
  bookingId: string;
  status: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function act(next: "confirmed" | "declined" | "cancelled") {
    let note: string | undefined;
    if (next === "declined") {
      note =
        window.prompt("Optional note for the guest (sent by email):") ??
        undefined;
    }
    if (next === "cancelled" && !window.confirm("Cancel this booking?")) {
      return;
    }
    startTransition(async () => {
      const res = await setBookingStatus(bookingId, next, note);
      if (!res.ok) setError(res.error ?? "Failed");
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status === "pending" && (
        <>
          <button
            type="button"
            disabled={pending}
            onClick={() => act("confirmed")}
            className="btn btn-solid px-5 py-2.5"
          >
            Confirm
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => act("declined")}
            className="btn btn-ghost px-5 py-2.5 text-danger"
          >
            Decline
          </button>
        </>
      )}
      {status === "confirmed" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => act("cancelled")}
          className="btn btn-ghost px-5 py-2.5"
        >
          Cancel booking
        </button>
      )}
      {pending && <span className="text-xs text-muted">Saving…</span>}
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
}
