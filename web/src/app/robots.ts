import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

const PRIVATE = ["/admin", "/booking/", "/api/"];

// Search engines and AI assistants are both welcome on the marketing pages.
// Naming the AI crawlers explicitly is a deliberate signal: a small hotel
// wants to be the answer when someone asks "where should I stay in Palolem".
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "Amazonbot",
  "CCBot",
  "meta-externalagent",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/llms.txt"],
        disallow: PRIVATE,
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
