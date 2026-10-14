import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";

// One place that decides how every page describes itself to crawlers and
// link previews: canonical URL, Open Graph, Twitter card, robots.

type PageMeta = {
  title: string;
  description: string;
  /** path starting with "/" — becomes the canonical URL */
  path: string;
  /** absolute or site-relative image; defaults to the aerial */
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/og-default.jpg",
  imageAlt = "Palolem Beach from above — the view below Palolem Heights, Canacona, South Goa",
  noIndex = false,
  type = "website",
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const img = absoluteUrl(image);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url,
      siteName: site.name,
      type,
      locale: "en_IN",
      images: [{ url: img, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [img],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
  };
}

// ── structured data ────────────────────────────────────────────────────────

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map(
      (c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      }),
    ),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export const hotelId = `${siteUrl}/#hotel`;

/** The organisation-level Hotel entity. Emitted once on the home page and
 *  referenced by id from room and place pages. */
export function hotelJsonLd(rooms: {
  slug: string;
  name: string;
  description: string;
  basePriceInr: number;
  maxGuests: number;
  images: string[];
  sizeLabel: string;
}[]) {
  const lowest = Math.min(...rooms.map((r) => r.basePriceInr));
  const highest = Math.max(...rooms.map((r) => r.basePriceInr));
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": hotelId,
    name: site.name,
    alternateName: "Palolem Heights Canacona",
    description: site.description,
    url: siteUrl,
    telephone: site.phonePrimary.display.replace(/\s/g, ""),
    email: site.email,
    image: [
      absoluteUrl("/images/aerial-house-front.jpg"),
      absoluteUrl("/images/house-dusk.jpg"),
      absoluteUrl("/images/pool-lamplit.jpg"),
      absoluteUrl("/images/premium-room-1.jpg"),
      absoluteUrl("/images/balcony-room-1.jpg"),
      absoluteUrl("/images/palolem-beach-aerial.jpg"),
    ],
    logo: absoluteUrl("/images/logo-icon.png"),
    priceRange: `₹${lowest.toLocaleString("en-IN")}–₹${highest.toLocaleString("en-IN")} per night`,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
    checkinTime: "12:00",
    checkoutTime: "11:00",
    numberOfRooms: 10,
    petsAllowed: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Canacona",
      addressRegion: "Goa",
      postalCode: "403702",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.mapsUrl,
    sameAs: [site.ota.bookingCom, site.ota.makeMyTrip],
    amenityFeature: [
      "Private swimming pool",
      "Kitchenette in every room",
      "Free Wi-Fi",
      "Air conditioning",
      "Free parking",
      "Continental breakfast included",
      "Private balcony (selected rooms)",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    containsPlace: rooms.map((r) => ({
      "@type": "HotelRoom",
      "@id": `${siteUrl}/rooms/${r.slug}#room`,
      name: r.name,
      description: r.description,
      url: `${siteUrl}/rooms/${r.slug}`,
      image: r.images.map(absoluteUrl),
      occupancy: {
        "@type": "QuantitativeValue",
        maxValue: r.maxGuests,
        unitText: "guests",
      },
      floorSize: r.sizeLabel
        ? {
            "@type": "QuantitativeValue",
            value: parseInt(r.sizeLabel, 10),
            unitCode: "MTK",
          }
        : undefined,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: r.basePriceInr,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: "INR",
          price: r.basePriceInr,
          unitText: "per night",
        },
        availability: "https://schema.org/InStock",
        url: `${siteUrl}/book?room=${r.slug}`,
      },
    })),
  };
}

export function placeJsonLd(p: {
  slug: string;
  name: string;
  summary: string;
  image: string;
  schemaType: string;
  geo?: { lat: number; lng: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": p.schemaType,
    name: p.name,
    description: p.summary,
    url: `${siteUrl}/explore/${p.slug}`,
    image: absoluteUrl(p.image),
    ...(p.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: p.geo.lat,
            longitude: p.geo.lng,
          },
        }
      : {}),
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Canacona, South Goa, India",
    },
  };
}
