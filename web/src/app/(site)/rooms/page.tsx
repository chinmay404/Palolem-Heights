import type { Metadata } from "next";
import { RoomsTeaser } from "@/components/sections/RoomsTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { getRoomTypes } from "@/lib/data/rooms";

export const metadata: Metadata = {
  title: "Rooms",
  description:
    "Premium suites with kitchenettes at Palolem Heights, Canacona — with or without a private balcony over the palms. Honest prices, live availability.",
};

export const revalidate = 300;

export default async function RoomsPage() {
  const rooms = await getRoomTypes();

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 md:pt-44">
        <p className="label-caps text-muted">The suites</p>
        <h1 className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink">
          Rooms with a kitchen and a view.
        </h1>
        <p className="mt-5 max-w-lg text-[0.9375rem] text-muted">
          Two suite types, one difference: the balcony. Both come with
          everything a long, slow stay needs.
        </p>
      </div>
      <RoomsTeaser rooms={rooms} />
      <CtaBand />
    </>
  );
}
