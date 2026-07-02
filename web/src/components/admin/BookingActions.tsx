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
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-ink hover:bg-primary-deep disabled:opacity-50"
          >
            Confirm
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => act("declined")}
            className="rounded-full border border-danger/50 px-4 py-2 text-xs font-semibold text-danger hover:bg-danger/10 disabled:opacity-50"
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
          className="rounded-full border border-hairline-day px-4 py-2 text-xs text-muted-day hover:border-ink-day/40 disabled:opacity-50"
        >
          Cancel booking
        </button>
      )}
      {pending && <span className="text-xs text-muted-day">Saving…</span>}
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
}
