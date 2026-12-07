import type { Metadata, Viewport } from "next";
import { Cardo, Hanken_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl, googleSiteVerification, bingSiteVerification } from "@/lib/env";
import "./globals.css";

const cardo = Cardo({
  variable: "--font-cardo",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle = `${site.name} — Boutique hotel above Palolem Beach, Canacona, South Goa`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Palolem hotel",
    "Palolem Beach stay",
    "Canacona hotel",
    "South Goa boutique hotel",
    "Palolem rooms with kitchenette",
    "hotel with private pool Palolem",
    "Palolem Heights",
    "best places to stay in South Goa near the beach",
    "best stay in South Goa",
    "resort in Canacona",
    "South Goa hotels with swimming pool",
    "balcony suites Palolem",
    "studio suites Goa",
    "family rooms in Goa",
    "hotels near Patnem Beach",
    "hotels near Agonda Beach",
    "Palolem Heights prices",
    "Palolem Heights reviews",
    "direct hotel booking Goa",
    "South Goa room booking",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: siteUrl },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: defaultTitle,
    description: site.description,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Palolem Beach from above — the view below Palolem Heights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(bingSiteVerification ? { other: { "msvalidate.01": bingSiteVerification } } : {}),
  },
};

// Site-level entities for search engines and AI assistants: who publishes
// this site, and that the WebSite belongs to the Hotel described on the home
// page (same @id, so the graph joins).
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      url: siteUrl,
      logo: `${siteUrl}/images/logo-icon.png`,
      email: site.email,
      telephone: site.phonePrimary.display.replace(/\s/g, ""),
      sameAs: [site.ota.bookingCom, site.ota.makeMyTrip],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: site.phonePrimary.display.replace(/\s/g, ""),
        email: site.email,
        availableLanguage: ["en", "hi", "kok"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#organization` },
      about: { "@id": `${siteUrl}/#hotel` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe7" },
    { media: "(prefers-color-scheme: dark)", color: "#1d2a22" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cardo.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
