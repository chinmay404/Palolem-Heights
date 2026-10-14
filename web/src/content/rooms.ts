// Marketing copy for room pages (design-controlled, lives in code) plus the
// demo-mode fallback used when Supabase env vars are absent. Prices/units in
// the database override these numbers — keep slugs in sync with the seed
// migration.

export type RoomType = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  basePriceInr: number;
  maxGuests: number;
  totalUnits: number;
  sizeLabel: string;
  features: string[];
  images: string[];
  sortOrder: number;
};

export const fallbackRooms: RoomType[] = [
  {
    id: "demo-premium",
    slug: "premium-room",
    name: "Premium Room",
    tagline: "Everything you need, nothing you don't.",
    description:
      "A calm, complete suite with its own kitchenette, dining corner and a proper wardrobe — built for stays that stretch from a weekend to a season.",
    basePriceInr: 4500,
    maxGuests: 2,
    totalUnits: 6,
    sizeLabel: "26 m²",
    features: [
      "Air conditioning",
      "Kitchenette with utensils",
      "Fridge & dining area",
      "Smart TV",
      "Fast Wi-Fi",
      "Ensuite bathroom & hot shower",
      "Wardrobe & sofa",
      "Continental breakfast",
    ],
    // 2026-10 professional shoot leads; the earlier photographs follow.
    images: [
      "/images/premium-room-1.jpg",
      "/images/premium-room-3.jpg",
      "/images/premium-room-4.jpg",
      "/images/premium-room-2.jpg",
      "/images/premium-room-6.jpg",
      "/images/premium-room-5.jpg",
      "/images/premium-room-7.jpg",
      "/images/kitchenette-fridge.jpg",
      "/images/premium-room-8.jpg",
      "/images/premium-room-bath.jpg",
      "/images/room-premium-1.jpg",
      "/images/room-premium-5.jpg",
    ],
    sortOrder: 1,
  },
  {
    id: "demo-balcony",
    slug: "premium-balcony-room",
    name: "Premium Room with Balcony",
    tagline: "Mornings above the palm line.",
    description:
      "The same complete suite, opened to the outside: a private balcony facing the green hills of Canacona — coffee at sunrise, sea air all day.",
    basePriceInr: 6500,
    maxGuests: 2,
    totalUnits: 4,
    sizeLabel: "30 m²",
    features: [
      "Private balcony",
      "Hillside view",
      "Air conditioning",
      "Kitchenette with utensils",
      "Fridge & dining area",
      "Smart TV",
      "Fast Wi-Fi",
      "Ensuite bathroom & hot shower",
      "Wardrobe & sofa",
      "Continental breakfast",
    ],
    images: [
      "/images/balcony-room-1.jpg",
      "/images/balcony-room-2.jpg",
      "/images/balcony-room-6.jpg",
      "/images/balcony-room-3.jpg",
      "/images/balcony-room-4.jpg",
      "/images/balcony-room-5.jpg",
      "/images/balcony-room-bath.jpg",
      "/images/room-balcony-4.jpg",
      "/images/room-balcony-5.jpg",
    ],
    sortOrder: 2,
  },
];

// Long-form editorial copy per room, keyed by slug.
export const roomEditorial: Record<
  string,
  { story: string[]; idealFor: string }
> = {
  "premium-room": {
    story: [
      "You arrive, drop the bags, and the room already works: a kettle for chai, a fridge for mangoes and cold Kingfisher, a table to eat at like a person, not a tourist.",
      "The light is soft, the AC is quiet, and Palolem's sand is a ten-minute walk downhill — close enough for a sunset swim, far enough that the nights stay silent.",
    ],
    idealFor: "Couples and solo travellers settling in for a proper stay.",
  },
  "premium-balcony-room": {
    story: [
      "The balcony changes everything. Morning coffee facing the green hills, a book in the afternoon shade, the day's last light with your feet on the rail.",
      "Inside, the full suite: kitchenette, dining corner, a bed that ends long travel days properly. Outside, Canacona doing what it does — palms, birdsong, weather rolling over the hills.",
    ],
    idealFor: "Longer stays and anyone who lives on golden-hour light.",
  },
};
