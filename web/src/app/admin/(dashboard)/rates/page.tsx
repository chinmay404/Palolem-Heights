import { createClient } from "@/lib/supabase/server";
import { RoomSettings } from "@/components/admin/RoomSettings";
import { fallbackRooms } from "@/content/rooms";

export const dynamic = "force-dynamic";

export default async function AdminRates() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("room_types")
    .select("id, slug, name, base_price_inr, total_units, max_guests")
    .order("sort_order");
  const rooms = data ?? [];

  return (
    <div>
      <p className="label-caps text-muted">Rates</p>
      <h1 className="mt-2 font-display text-(length:--text-title) leading-tight">
        Room prices
      </h1>
      <p className="mt-3 max-w-xl text-[0.9375rem] text-muted">
        The nightly rate is what every page shows as &ldquo;From ₹ / night&rdquo;
        and what new booking requests are priced at. Saving updates the live
        site within a few seconds; requests already received keep their
        original price.
      </p>

      {error && (
        <p className="mt-8 rounded-[2px] border border-danger/40 px-5 py-4 text-sm text-danger">
          Couldn&apos;t load rooms: {error.message}
        </p>
      )}

      <div className="mt-10 space-y-5">
        {rooms.map((r) => (
          <RoomSettings
            key={r.id}
            room={r}
            image={fallbackRooms.find((f) => f.slug === r.slug)?.images[0]}
          />
        ))}
      </div>
    </div>
  );
}
