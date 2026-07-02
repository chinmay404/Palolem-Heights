// Single source of truth for hard facts about the property.
// Verified against the old site — see docs/05-content-inventory.md.

export const site = {
  name: "Palolem Heights",
  tagline: "The quiet height above Palolem",
  description:
    "A boutique hillside retreat in Canacona, South Goa — one kilometre above Palolem Beach. Suites with kitchenettes, a private pool, and mornings above the palm line.",

  address: {
    line1: "Plot no 110/5, Nagarcem char Rasta",
    line2: "near Dhillan Hospital, Palolem",
    city: "Canacona, Goa 403702",
    country: "India",
  },

  phonePrimary: { display: "+91 73877 61163", href: "tel:+917387761163" },
  phoneSecondary: { display: "+91 83900 16311", href: "tel:+918390016311" },
  email: "info@palolemheights.com",

  checkIn: "12:00 – 23:00",
  checkOut: "by 11:00",

  mapsUrl: "https://maps.google.com/?q=Palolem+Heights,+Canacona,+Goa",
  mapsEmbed:
    "https://maps.google.com/maps?q=Palolem%20Heights%2C%20Canacona%2C%20Goa&t=m&z=15&output=embed&iwloc=near",

  ota: {
    bookingCom:
      "https://www.booking.com/hotel/in/palolem-heights-canacona-goa.html",
    makeMyTrip:
      "https://www.makemytrip.com/hotels/palolem_heights-details-goa.html",
  },
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/917387761163?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hello Palolem Heights! I'd like to enquire about a stay.";

export const distances = [
  { place: "Palolem Beach", km: 1, note: "a barefoot walk downhill" },
  { place: "Colomb Bay", km: 1.8, note: "rocky coves, quiet cafés" },
  { place: "Patnem Beach", km: 2.1, note: "the calmer sister beach" },
  { place: "Cabo de Rama Fort", km: 22, note: "cliff views over the Arabian Sea" },
  { place: "Netravali Sanctuary", km: 31, note: "waterfalls & rainforest" },
  { place: "Margao Railway Station", km: 34, note: "your arrival point" },
] as const;
