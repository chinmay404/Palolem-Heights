import { createAnonClient } from "@/lib/supabase/anon";
import { isSupabaseConfigured } from "@/lib/env";

export type DayAvailability = { day: string; availableUnits: number };

// Per-day availability for a room type over [from, to). In demo mode every
// day reads as available so the calendar remains usable.
export async function getAvailability(
  slug: string,
  from: string,
  to: string,
): Promise<{ days: DayAvailability[]; live: boolean }> {
  if (!isSupabaseConfigured) {
    return { days: demoAvailability(from, to), live: false };
  }
  try {
    const supabase = createAnonClient();
    const { data, error } = await supabase.rpc("get_availability", {
      p_slug: slug,
      p_from: from,
      p_to: to,
    });
    if (error) throw error;
    const days = (data as { day: string; available_units: number }[]).map(
      (d) => ({ day: d.day, availableUnits: d.available_units }),
    );
    return { days, live: true };
  } catch {
    return { days: demoAvailability(from, to), live: false };
  }
}

function demoAvailability(from: string, to: string): DayAvailability[] {
  const days: DayAvailability[] = [];
  const cursor = new Date(`${from}T00:00:00Z`);
  const end = new Date(`${to}T00:00:00Z`);
  while (cursor < end) {
    days.push({
      day: cursor.toISOString().slice(0, 10),
      availableUnits: 1,
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return days;
}
