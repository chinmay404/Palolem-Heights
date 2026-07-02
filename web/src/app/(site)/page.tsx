import { Hero } from "@/components/sections/Hero";
import { Descent } from "@/components/sections/Descent";
import { RoomsTeaser } from "@/components/sections/RoomsTeaser";
import { Amenities } from "@/components/sections/Amenities";
import { CtaBand } from "@/components/sections/CtaBand";
import { getRoomTypes } from "@/lib/data/rooms";
import { distances, site } from "@/content/site";
import { siteUrl } from "@/lib/env";

export const revalidate = 300;

export default async function HomePage() {
  const rooms = await getRoomTypes();

  const hotelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: site.name,
    description: site.description,
    url: siteUrl,
    telephone: site.phonePrimary.display,
    email: site.email,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Canacona",
      addressRegion: "Goa",
      postalCode: "403702",
      addressCountry: "IN",
    },
    image: `${siteUrl}/images/palolem-beach-aerial.jpg`,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Private swimming pool" },
      { "@type": "LocationFeatureSpecification", name: "Kitchenette in every room" },
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi" },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning" },
      { "@type": "LocationFeatureSpecification", name: "Free parking" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
      />

      <Hero />

      {/* real distances — the facts, set quietly */}
      <div className="border-b border-hairline">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-12 gap-y-3 px-5 py-7 sm:justify-between sm:px-10">
          {distances.slice(0, 5).map((d) => (
            <span key={d.place} className="label-caps text-muted">
              <span className="text-ink">{d.place}</span>
              <span aria-hidden="true" className="mx-2 text-hairline">
                —
              </span>
              {d.km} km
            </span>
          ))}
        </div>
      </div>

      <div className="py-24 md:py-32">
        <Descent />
      </div>

      <RoomsTeaser rooms={rooms} />
      <Amenities />
      <CtaBand />
    </>
  );
}
