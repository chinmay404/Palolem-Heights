"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toIsoDate } from "@/lib/format";

export type DateRange = { checkIn: string | null; checkOut: string | null };

type Props = {
  slug: string;
  value: DateRange;
  onChange: (range: DateRange) => void;
  /** dark (evening) or day surfaces */
  tone?: "dark" | "day";
};

type DayInfo = { available: boolean };

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MS_DAY = 86_400_000;

function monthLabel(d: Date) {
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

// Two-month availability range picker. Availability arrives per-night from
// /api/availability; a checkout-only day (night before is free) stays
// clickable as a range end. Sold-out nights are struck through.
export function AvailabilityCalendar({
  slug,
  value,
  onChange,
  tone = "day",
}: Props) {
  const today = useMemo(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);
  const [cursor, setCursor] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [nights, setNights] = useState<Record<string, DayInfo>>({});
  const [live, setLive] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  // fetch availability for the two visible months (+1 day for checkout math)
  useEffect(() => {
    const from = toIsoDate(cursor < today ? today : cursor);
    const end = addMonths(cursor, 2);
    const to = toIsoDate(new Date(end.getTime() + MS_DAY));
    let cancelled = false;
    setLoading(true);
    fetch(
      `/api/availability?slug=${encodeURIComponent(slug)}&from=${from}&to=${to}`,
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("failed"))))
      .then(
        (data: {
          days: { day: string; availableUnits: number }[];
          live: boolean;
        }) => {
          if (cancelled) return;
          setLive(data.live);
          setNights((prev) => {
            const next = { ...prev };
            for (const d of data.days) {
              next[d.day] = { available: d.availableUnits > 0 };
            }
            return next;
          });
        },
      )
      .catch(() => {
        if (!cancelled) setLive(false);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, cursor, today]);

  const nightAvailable = useCallback(
    (iso: string) => nights[iso]?.available ?? true,
    [nights],
  );

  const rangeIsFree = useCallback(
    (fromIso: string, toIso: string) => {
      let t = Date.parse(`${fromIso}T00:00:00`);
      const end = Date.parse(`${toIso}T00:00:00`);
      while (t < end) {
        if (!nightAvailable(toIsoDate(new Date(t)))) return false;
        t += MS_DAY;
      }
      return true;
    },
    [nightAvailable],
  );

  function handleDayClick(iso: string) {
    const { checkIn, checkOut } = value;
    if (!checkIn || (checkIn && checkOut)) {
      // starting fresh — check-in needs that night available
      if (!nightAvailable(iso)) return;
      onChange({ checkIn: iso, checkOut: null });
      return;
    }
    if (iso <= checkIn) {
      if (!nightAvailable(iso)) return;
      onChange({ checkIn: iso, checkOut: null });
      return;
    }
    // candidate checkout: every night in between must be free
    if (!rangeIsFree(checkIn, iso)) return;
    onChange({ checkIn, checkOut: iso });
  }

  const isDark = tone === "dark";
  const base = isDark
    ? {
        text: "text-ink-night",
        mutedText: "text-muted-night",
        hairline: "border-hairline-night",
        hover: "hover:bg-night-high",
        inRange: "bg-primary/30",
        edge: "bg-ink-night text-night",
      }
    : {
        text: "text-ink",
        mutedText: "text-muted",
        hairline: "border-hairline",
        hover: "hover:bg-surface-high",
        inRange: "bg-primary/15",
        edge: "bg-primary text-ink-night",
      };

  function renderMonth(monthStart: Date) {
    const year = monthStart.getFullYear();
    const month = monthStart.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from(
        { length: daysInMonth },
        (_, i) => new Date(year, month, i + 1),
      ),
    ];

    return (
      <div key={monthStart.toISOString()} className="w-full">
        <p className={`text-center text-sm font-semibold ${base.text}`}>
          {monthLabel(monthStart)}
        </p>
        <div
          className={`mt-3 grid grid-cols-7 gap-y-1 text-center text-xs ${base.mutedText}`}
        >
          {WEEKDAYS.map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
          {cells.map((date, i) => {
            if (!date) return <span key={`pad-${i}`} />;
            const iso = toIsoDate(date);
            const isPast = date < today;
            const soldOut = !isPast && !nightAvailable(iso);
            const isStart = value.checkIn === iso;
            const isEnd = value.checkOut === iso;
            const inRange =
              value.checkIn &&
              value.checkOut &&
              iso > value.checkIn &&
              iso < value.checkOut;
            // a sold-out night can still be a checkout day
            const selectable =
              !isPast &&
              (value.checkIn && !value.checkOut
                ? iso > value.checkIn
                  ? rangeIsFree(value.checkIn, iso)
                  : nightAvailable(iso)
                : !soldOut);

            return (
              <button
                key={iso}
                type="button"
                disabled={!selectable}
                onClick={() => handleDayClick(iso)}
                aria-pressed={isStart || isEnd}
                aria-label={`${date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}${soldOut ? " — sold out" : ""}`}
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-[2px] text-sm transition-colors duration-200 ${
                  isStart || isEnd
                    ? `${base.edge} font-semibold`
                    : inRange
                      ? `${base.inRange} ${base.text}`
                      : isPast
                        ? `${base.mutedText} opacity-35`
                        : soldOut
                          ? `${base.mutedText} line-through opacity-45`
                          : `${base.text} ${base.hover}`
                } disabled:cursor-not-allowed`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const canGoBack =
    cursor.getFullYear() > today.getFullYear() ||
    cursor.getMonth() > today.getMonth();

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => canGoBack && setCursor((c) => addMonths(c, -1))}
          disabled={!canGoBack}
          className={`flex h-10 w-10 items-center justify-center rounded-[2px] border ${base.hairline} ${base.text} disabled:opacity-30`}
          aria-label="Previous month"
        >
          ←
        </button>
        <p className={`label-caps ${base.mutedText}`} aria-live="polite">
          {loading
            ? "Checking availability…"
            : live === false
              ? "Availability offline — confirmed by hand"
              : "Live availability"}
        </p>
        <button
          type="button"
          onClick={() => setCursor((c) => addMonths(c, 1))}
          className={`flex h-10 w-10 items-center justify-center rounded-[2px] border ${base.hairline} ${base.text}`}
          aria-label="Next month"
        >
          →
        </button>
      </div>

      <div className="mt-4 grid gap-8 sm:grid-cols-2">
        {renderMonth(cursor)}
        <div className="hidden sm:block">{renderMonth(addMonths(cursor, 1))}</div>
      </div>
    </div>
  );
}
