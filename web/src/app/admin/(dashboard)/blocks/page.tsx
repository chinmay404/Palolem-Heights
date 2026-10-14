import { createClient } from "@/lib/supabase/server";
import { BlockManager } from "@/components/admin/BlockManager";
import { toIsoDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminBlocks() {
  const supabase = await createClient();
  const today = toIsoDate(new Date());

  const [blocksRes, roomsRes] = await Promise.all([
    supabase
      .from("blocked_dates")
      .select("id, room_type_id, start_date, end_date, reason")
      .gte("end_date", today)
      .order("start_date", { ascending: true }),
    supabase.from("room_types").select("id, name").order("sort_order"),
  ]);

  return (
    <div>
      <p className="label-caps text-muted">Availability</p>
      <h1 className="mt-2 font-display text-(length:--text-title) leading-tight">
        Blocked dates
      </h1>
      <p className="mt-3 max-w-xl text-[0.9375rem] text-muted">
        Took a booking by phone, WhatsApp or another platform? Block those
        nights here right away so the website can&apos;t double-sell them.
      </p>
      <div className="mt-10">
        <BlockManager blocks={blocksRes.data ?? []} rooms={roomsRes.data ?? []} />
      </div>
    </div>
  );
}
