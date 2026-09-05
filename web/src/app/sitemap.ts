import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { getRoomTypes } from "@/lib/data/rooms";
import { places } from "@/content/explore";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rooms = await getRoomTypes();
  const now = new Date();
  const abs = (p: string) => `${siteUrl}${p}`;

  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: abs("/rooms"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...rooms.map((r) => ({
      url: abs(`/rooms/${r.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: abs("/book"), lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: abs("/the-house"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/explore"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...places.map((p) => ({
      url: abs(`/explore/${p.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: abs("/getting-here"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: abs("/faq"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: abs("/gallery"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: abs("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: abs("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: abs("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
