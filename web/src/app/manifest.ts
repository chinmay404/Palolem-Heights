import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Palolem Heights",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#f3efe7",
    theme_color: "#1d2a22",
    icons: [{ src: "/images/logo-icon.png", sizes: "512x512", type: "image/png" }],
  };
}
