import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { getRoomTypes } from "@/lib/data/rooms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rooms = await getRoomTypes();
  const now = new Date();

  return [
    { url: siteUrl, lastModified: now, priority: 1 },
    { url: `${siteUrl}/rooms`, lastModified: now, priority: 0.9 },
    ...rooms.map((r) => ({
      url: `${siteUrl}/rooms/${r.slug}`,
      lastModified: now,
      priority: 0.9,
    })),
    { url: `${siteUrl}/book`, lastModified: now, priority: 0.8 },
    { url: `${siteUrl}/experiences`, lastModified: now, priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: now, priority: 0.6 },
    { url: `${siteUrl}/terms`, lastModified: now, priority: 0.2 },
    { url: `${siteUrl}/privacy`, lastModified: now, priority: 0.2 },
  ];
}
