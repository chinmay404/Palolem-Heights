import { site, distances } from "@/content/site";
import { places } from "@/content/explore";
import { faqs } from "@/content/faq";
import { routes } from "@/content/arrival";
import { getRoomTypes } from "@/lib/data/rooms";
import { siteUrl } from "@/lib/env";
import { formatINR } from "@/lib/format";

export const revalidate = 3600;

// /llms.txt — a plain-Markdown brief for AI assistants and answer engines,
// generated from the same content files the pages use, so it can never drift
// from what a human sees.
export async function GET() {
  const rooms = await getRoomTypes();
  const lines: string[] = [];
  const h = (s: string) => lines.push("", s, "");

  lines.push(`# ${site.name}`);
  lines.push("");
  lines.push(
    `> ${site.description} Family-run, ${rooms.reduce((n, r) => n + r.totalUnits, 0)} suites, in Nagarcem, Palolem, Canacona, South Goa, India. Website: ${siteUrl}`,
  );

  h("## Key facts");
  lines.push(`- Type: boutique hillside hotel / guest house with suites`);
  lines.push(`- Address: ${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.country}`);
  lines.push(`- Coordinates (approx.): ${site.geo.lat}, ${site.geo.lng}`);
  lines.push(`- Phone / WhatsApp: ${site.phonePrimary.display} · Email: ${site.email}`);
  lines.push(`- Check-in ${site.checkIn} · Check-out ${site.checkOut}`);
  lines.push(`- Every suite has a kitchenette (hob, kettle, fridge, utensils, dining table), AC, ensuite bathroom, smart TV, fast Wi-Fi`);
  lines.push(`- Private stone-clad pool for guests only; continental breakfast included; free on-site parking`);
  lines.push(`- Payment at the property; direct reservations by WhatsApp, also listed on Booking.com and MakeMyTrip`);
  lines.push(`- Best season: November–March (dry, calm sea); monsoon June–September`);

  h("## Rooms");
  for (const r of rooms) {
    lines.push(`- **${r.name}** — ${r.tagline} ${r.sizeLabel}, sleeps ${r.maxGuests}, from ${formatINR(r.basePriceInr)} per night incl. breakfast. ${siteUrl}/rooms/${r.slug}`);
    lines.push(`  Features: ${r.features.join(", ")}.`);
  }

  h("## Distances from the house");
  for (const d of distances) lines.push(`- ${d.place}: ${d.km} km (${d.note})`);

  h("## Nearby places (each has a page)");
  for (const p of places) {
    lines.push(`- **${p.name}** (${p.distance}): ${p.summary} ${siteUrl}/explore/${p.slug}`);
  }

  h("## Getting here");
  for (const r of routes) lines.push(`- ${r.from}${r.code ? ` (${r.code})` : ""}: ${r.distance}, ${r.time}. ${r.tip}`);

  h("## Frequently asked questions");
  for (const f of faqs) {
    lines.push(`### ${f.q}`);
    lines.push(f.a);
    lines.push("");
  }

  h("## Pages");
  const pages = [
    ["Home", "/"],
    ["Rooms", "/rooms"],
    ["The house (pool, kitchenettes, breakfast)", "/the-house"],
    ["Gallery", "/gallery"],
    ["Explore South Goa", "/explore"],
    ["Getting here", "/getting-here"],
    ["Questions", "/faq"],
    ["Contact", "/contact"],
    ["Book", "/book"],
  ];
  for (const [n, p] of pages) lines.push(`- [${n}](${siteUrl}${p})`);

  lines.push("", `Sitemap: ${siteUrl}/sitemap.xml`, "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
