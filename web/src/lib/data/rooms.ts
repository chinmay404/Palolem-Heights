import { createAnonClient } from "@/lib/supabase/anon";
import { isSupabaseConfigured } from "@/lib/env";
import { fallbackRooms, type RoomType } from "@/content/rooms";

type RoomRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  base_price_inr: number;
  max_guests: number;
  total_units: number;
  size_label: string | null;
  features: unknown;
  images: unknown;
  sort_order: number;
};

// Photos ship in code and the code order is curated (lead image first), so
// code leads; any DB-only images are appended.
function mergeImages(slug: string, dbImages: string[]) {
  const code = fallbackRooms.find((r) => r.slug === slug)?.images ?? [];
  return [...code, ...dbImages.filter((i) => !code.includes(i))];
}

function toRoomType(row: RoomRow): RoomType {
  const dbImages = Array.isArray(row.images) ? (row.images as string[]) : [];
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? "",
    description: row.description ?? "",
    basePriceInr: row.base_price_inr,
    maxGuests: row.max_guests,
    totalUnits: row.total_units,
    sizeLabel: row.size_label ?? "",
    features: Array.isArray(row.features) ? (row.features as string[]) : [],
    images: mergeImages(row.slug, dbImages),
    sortOrder: row.sort_order,
  };
}

export async function getRoomTypes(): Promise<RoomType[]> {
  if (!isSupabaseConfigured) return fallbackRooms;
  try {
    const supabase = createAnonClient();
    const { data, error } = await supabase
      .from("room_types")
      .select(
        "id, slug, name, tagline, description, base_price_inr, max_guests, total_units, size_label, features, images, sort_order",
      )
      .order("sort_order");
    if (error || !data?.length) return fallbackRooms;
    return (data as RoomRow[]).map(toRoomType);
  } catch {
    return fallbackRooms;
  }
}

export async function getRoomBySlug(slug: string): Promise<RoomType | null> {
  const rooms = await getRoomTypes();
  return rooms.find((r) => r.slug === slug) ?? null;
}
